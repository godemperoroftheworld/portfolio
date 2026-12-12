Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
// src/error.ts
var WalineError = class extends Error {
	code;
	status;
	messageKey;
	details;
	constructor(code, status, messageKey, details) {
		super(messageKey ?? code);
		this.code = code;
		this.status = status;
		this.messageKey = messageKey;
		this.details = details;
		this.name = "WalineError";
	}
};
const badRequest = (details) => {
	throw new WalineError("VALIDATION_ERROR", 400, void 0, details);
};
const unauthorized = () => {
	throw new WalineError("UNAUTHORIZED", 401);
};
const forbidden = () => {
	throw new WalineError("FORBIDDEN", 403);
};
const capability = (name) => {
	throw new WalineError("CAPABILITY_UNAVAILABLE", 501, void 0, { capability: name });
};
// src/utils/auth.ts
const empty = (value) => value === void 0 || value === null || value === "" || Array.isArray(value) && value.length === 0 || typeof value === "object" && !Array.isArray(value) && Object.keys(value).length === 0;
const currentUser = (ctx) => empty(ctx.state.userInfo) ? void 0 : ctx.state.userInfo;
const isAdmin = (ctx) => currentUser(ctx)?.type === "administrator";
const requireUser = (ctx) => currentUser(ctx) ?? unauthorized();
const requireAdmin = (ctx) => {
	const user = requireUser(ctx);
	if (user.type !== "administrator") forbidden();
	return user;
};
// src/utils/avatar.ts
const createAvatarFormatter = ({ config, services }) => async (value) => {
	const url = "avatar" in value && typeof value.avatar === "string" ? value.avatar : services.avatar ? await services.avatar.stringify(value) : "";
	return config.avatarProxy && url && !url.includes(config.avatarProxy) ? `${config.avatarProxy}?url=${encodeURIComponent(url)}` : url;
};
// src/utils/validation.ts
const requiredString = (value, field) => {
	if (typeof value !== "string" || value.length === 0) badRequest({
		field,
		rule: "required"
	});
	return value;
};
const positiveInt = (value, fallback, max = Number.MAX_SAFE_INTEGER) => {
	if (value === void 0) return fallback;
	if (typeof value !== "number" && typeof value !== "string" || typeof value === "string" && !/^\d+$/u.test(value)) badRequest({
		rule: "int",
		max
	});
	const result = Number(value);
	if (!Number.isSafeInteger(result) || result < 1 || result > max) badRequest({
		rule: "int",
		max
	});
	return result;
};
const requiredCapability = (value, name) => value ?? capability(name);
const levelFor = (levels, count) => {
	let result = 0;
	if (!count) return result;
	for (let index = 0; index < levels.length; index += 1) if (levels[index] <= count) result = index;
	return result;
};
const optionalString = (value, field) => {
	if (value === void 0) return void 0;
	if (typeof value !== "string") badRequest({
		field,
		rule: "string"
	});
	return value;
};
const stringList = (value, field) => {
	if (value === void 0 || value === "") return [];
	const items = typeof value === "string" ? value.split(",") : value;
	if (!Array.isArray(items) || !items.every((item) => typeof item === "string")) badRequest({
		field,
		rule: "stringArray"
	});
	return items;
};
const requiredRecord = (value, field) => {
	if (!value || typeof value !== "object" || Array.isArray(value)) badRequest({
		field,
		rule: "object"
	});
};
const emailString = (value) => {
	const email = requiredString(value, "email");
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(email)) badRequest({
		field: "email",
		rule: "email"
	});
	return email;
};
// src/handlers/auth.ts
const createAuthHandler = (runtime) => {
	const { config, logger, models, services } = runtime;
	const avatar = createAvatarFormatter(runtime);
	return {
		async resolveSession(input, ctx) {
			if (!input.token) return;
			requiredString(input.token, "token");
			const tokenService = requiredCapability(services.token, "token");
			let id;
			try {
				id = requiredString(await tokenService.verify(input.token), "tokenSubject");
			} catch {
				return;
			}
			const [account] = await models.Users.select({
				objectId: id,
				type: ["!=", "banned"]
			}, { field: [
				"id",
				"email",
				"url",
				"display_name",
				"type",
				"avatar",
				"2fa",
				"label",
				...ctx.state.oauthServices?.map(({ name }) => name) ?? []
			] });
			if (!account) return;
			return {
				...account,
				avatar: await avatar(account),
				token: input.token
			};
		},
		async login(input, _ctx) {
			const email = emailString(input.email);
			requiredString(input.password, "password");
			optionalString(input.code, "code");
			const passwordService = requiredCapability(services.password, "password");
			const tokenService = requiredCapability(services.token, "token");
			const [account] = await models.Users.select({ email });
			if (!account || account.type.startsWith("verify:") || account.type === "banned" || !account.password || !await passwordService.verify(input.password, account.password)) throw new WalineError("LOGIN_FAILED", 400);
			if (account["2fa"]) {
				const twoFactor = requiredCapability(services.twoFactor, "twoFactor");
				if (!input.code || !await twoFactor.verify(account["2fa"], input.code)) throw new WalineError("TWO_FACTOR_AUTH_ERROR", 400);
			}
			if (passwordService.upgrade) try {
				const password = await passwordService.upgrade(input.password, account.password);
				if (password) await models.Users.update({ password }, {
					objectId: account.objectId,
					password: account.password
				});
			} catch {
				logger.warn("Unable to upgrade password hash after login");
			}
			return {
				...account,
				password: void 0,
				avatar: await avatar(account),
				token: await tokenService.sign(account.objectId)
			};
		},
		async getTwoFactorStatus(input, ctx) {
			if (!currentUser(ctx) && !input.email) unauthorized();
			const email = requiredString(input.email ?? currentUser(ctx)?.email, "email");
			const [account] = await models.Users.select({ email });
			return { enable: Boolean(account?.["2fa"]) };
		},
		async createTwoFactorSecret(_input, ctx) {
			const user = requireUser(ctx);
			const twoFactor = requiredCapability(services.twoFactor, "twoFactor");
			if (user["2fa"] && user["2fa"].length === 32) return {
				otpauth_url: `otpauth://totp/waline_${user.objectId}?secret=${user["2fa"]}`,
				secret: user["2fa"]
			};
			return twoFactor.create(user.objectId);
		},
		async enableTwoFactor(input, ctx) {
			const user = requireUser(ctx);
			requiredString(input.secret, "secret");
			requiredString(input.code, "code");
			if (!/^\d{6}$/u.test(input.code)) badRequest({
				field: "code",
				rule: "sixDigits"
			});
			if (!await requiredCapability(services.twoFactor, "twoFactor").verify(input.secret, input.code)) throw new WalineError("TWO_FACTOR_AUTH_ERROR", 400, "TWO_FACTOR_AUTH_ERROR_DETAIL");
			await models.Users.update({ "2fa": input.secret }, { objectId: user.objectId });
		},
		async requestPasswordReset(input, _ctx) {
			let baseUrl;
			try {
				baseUrl = new URL(config.serverUrl ?? "");
				if (!["http:", "https:"].includes(baseUrl.protocol) || baseUrl.username || baseUrl.password) throw new Error("Invalid canonical URL");
			} catch {
				throw new WalineError("SERVER_URL_REQUIRED", 400);
			}
			baseUrl.search = "";
			baseUrl.hash = "";
			const [account] = await models.Users.select({ email: requiredString(input.email, "email") });
			if (!account) throw new WalineError("USER_NOT_EXIST", 400);
			const notification = requiredCapability(services.notification, "notification");
			const reset = requiredCapability(notification.passwordReset?.bind(notification), "notification.passwordReset");
			const tokenService = requiredCapability(services.token, "token");
			await reset(account, `${baseUrl.href.replace(/\/$/u, "")}/ui/profile?token=${encodeURIComponent(await tokenService.sign(account.objectId))}`);
		}
	};
};
// src/utils/comment.ts
const createCommentFormatter = (runtime) => {
	const { config, services } = runtime;
	const avatar = createAvatarFormatter(runtime);
	return async (source, ctx, users = []) => {
		const { ua: uaText, ip, ...rest } = source;
		const result = {
			...rest,
			ua: uaText,
			ip
		};
		const author = users.find((item) => item.objectId === source.user_id);
		if (author) {
			result.nick = author.display_name;
			result.mail = author.email;
			result.link = author.url;
			result.type = author.type;
			result.label = author.label;
		}
		const parsed = services.userAgent?.parse(uaText);
		if (!config.disableUserAgent && parsed) {
			result.browser = `${parsed.browser?.name ?? ""}${(parsed.browser?.version ?? "").split(".").slice(0, 2).join(".")}`;
			result.os = [parsed.os?.name, parsed.os?.version].filter(Boolean).join(" ");
		}
		result.avatar = await avatar(author ?? source);
		if (currentUser(ctx)) result.orig = result.comment;
		if (!isAdmin(ctx)) delete result.mail;
		if ((isAdmin(ctx) || !config.disableRegion) && ip && services.region) result.addr = await services.region.lookup(ip, isAdmin(ctx) ? 3 : 1);
		if (services.markdown) result.comment = await services.markdown.render(result.comment);
		result.like = Number(result.like) || 0;
		if (typeof result.sticky === "string") result.sticky = Boolean(Number(result.sticky));
		result.time = new Date(result.insertedAt).getTime();
		if (!ctx.state.deprecated) delete result.insertedAt;
		delete result.createdAt;
		delete result.updatedAt;
		if (!isAdmin(ctx)) delete result.ip;
		return result;
	};
};
// src/handlers/comment.ts
const optionalReplyId = (value, field) => {
	if (value === void 0 || typeof value === "string") return value;
	if (typeof value === "number" && Number.isSafeInteger(value) && value > 0) return value;
	return badRequest({
		field,
		rule: "stringOrPositiveInteger"
	});
};
const createCommentHandler = (runtime) => {
	const { config, hook, logger, models, now, random, services } = runtime;
	const formatComment = createCommentFormatter(runtime);
	return {
		async list(input, ctx) {
			const path = requiredString(input.path, "path");
			const page = positiveInt(input.page, 1);
			const pageSize = positiveInt(input.pageSize, 10, 100);
			const sortBy = input.sortBy ?? "insertedAt_desc";
			if (![
				"insertedAt_desc",
				"insertedAt_asc",
				"like_desc"
			].includes(sortBy)) badRequest({ field: "sortBy" });
			const [sortField, direction] = sortBy.split("_");
			const where = { url: path };
			const current = currentUser(ctx);
			if (!current) where.status = ["NOT IN", ["waiting", "spam"]];
			else if (!isAdmin(ctx)) where._complex = {
				_logic: "or",
				status: ["NOT IN", ["waiting", "spam"]],
				user_id: current.objectId
			};
			const rootWhere = {
				...where,
				rid: void 0
			};
			const [total, roots, rootCount] = await Promise.all([
				models.Comment.count(where),
				models.Comment.select(rootWhere, {
					limit: pageSize,
					offset: Math.max((page - 1) * pageSize, 0),
					order: [
						{
							field: "sticky",
							direction: "desc",
							nulls: "last"
						},
						{
							field: sortField === "like" ? "popularity" : sortField,
							direction,
							nulls: "last"
						},
						{
							field: "objectId",
							direction
						}
					]
				}),
				models.Comment.count(rootWhere)
			]);
			const rootIds = roots.map(({ objectId }) => objectId);
			const children = rootIds.length ? await models.Comment.select({
				...where,
				rid: ["IN", rootIds]
			}) : [];
			const ids = [...new Set([...roots, ...children].map(({ user_id }) => user_id).filter((id) => Boolean(id)))];
			const users = ids.length ? await models.Users.select({ objectId: ["IN", ids] }) : [];
			const comments = [...roots, ...children];
			if (Array.isArray(config.levels)) {
				const mails = [...new Set(comments.map(({ mail }) => mail).filter(Boolean))];
				const countWhere = { status: ["NOT IN", ["waiting", "spam"]] };
				if (ids.length || mails.length) {
					countWhere._complex = { _logic: "or" };
					if (ids.length) countWhere._complex.user_id = ["IN", ids];
					if (mails.length) countWhere._complex.mail = ["IN", mails];
				}
				const counts = await models.Comment.count(countWhere, { group: ["user_id", "mail"] });
				for (const comment of comments) {
					const count = counts.find((item) => comment.user_id ? item.user_id === comment.user_id : item.mail === comment.mail)?.count;
					comment.level = levelFor(config.levels, count ?? 0);
				}
			}
			const data = await Promise.all(roots.map(async (root) => {
				const item = await formatComment(root, ctx, users);
				const formattedChildren = await Promise.all(children.filter(({ rid }) => rid === root.objectId).map((child) => formatComment(child, ctx, users)));
				item.children = formattedChildren;
				const map = new Map([[item.objectId, item], ...formattedChildren.map((child) => [child.objectId, child])]);
				for (const child of formattedChildren) {
					const parent = child.pid === void 0 ? void 0 : map.get(child.pid);
					if (parent) child.reply_user = {
						nick: parent.nick,
						link: parent.link,
						avatar: parent.avatar
					};
				}
				return item;
			}));
			return {
				page,
				totalPages: Math.ceil(rootCount / pageSize),
				pageSize,
				count: total,
				data
			};
		},
		async listRecent(input, ctx) {
			const count = positiveInt(input.count, 10, 50);
			const current = currentUser(ctx);
			const where = current ? { _complex: {
				_logic: "or",
				status: ["NOT IN", ["waiting", "spam"]],
				user_id: current.objectId
			} } : { status: ["NOT IN", ["waiting", "spam"]] };
			const rows = await models.Comment.select(where, {
				desc: "insertedAt",
				limit: count
			});
			const ids = [...new Set(rows.map(({ user_id }) => user_id).filter((id) => Boolean(id)))];
			const users = ids.length ? await models.Users.select({ objectId: ["IN", ids] }) : [];
			return Promise.all(rows.map((item) => formatComment(item, ctx, users)));
		},
		async listForAdmin(input, ctx) {
			const current = requireAdmin(ctx);
			const page = positiveInt(input.page, 1);
			const pageSize = positiveInt(input.pageSize, 10, 100);
			const where = {};
			optionalString(input.owner, "owner");
			optionalString(input.status, "status");
			optionalString(input.keyword, "keyword");
			if (input.owner === "mine") where.mail = current.email;
			if (input.status) where.status = input.status === "approved" ? ["NOT IN", ["waiting", "spam"]] : input.status;
			if (input.keyword) where.comment = ["LIKE", `%${input.keyword}%`];
			const [count, spamCount, waitingCount, rows] = await Promise.all([
				models.Comment.count(where),
				models.Comment.count({ status: "spam" }),
				models.Comment.count({ status: "waiting" }),
				models.Comment.select(where, {
					desc: "insertedAt",
					limit: pageSize,
					offset: Math.max((page - 1) * pageSize, 0)
				})
			]);
			return {
				page,
				totalPages: Math.ceil(count / pageSize),
				pageSize,
				spamCount,
				waitingCount,
				data: await Promise.all(rows.map((item) => formatComment(item, ctx)))
			};
		},
		async count(input, ctx) {
			const urls = stringList(input.url, "url");
			const where = urls.length ? { url: ["IN", urls] } : {};
			const current = currentUser(ctx);
			if (current) where._complex = {
				_logic: "or",
				status: ["NOT IN", ["waiting", "spam"]],
				user_id: current.objectId
			};
			else where.status = ["NOT IN", ["waiting", "spam"]];
			if (urls.length === 1) {
				const count = await models.Comment.count(where);
				return ctx.state.deprecated ? count : [count];
			}
			if (urls.length > 1) {
				const counts = await models.Comment.count(where, { group: ["url"] });
				const map = new Map(counts.map((item) => [item.url, item.count]));
				return urls.map((url) => map.get(url) ?? 0);
			}
			return models.Comment.count(where);
		},
		async create(input, ctx) {
			const rawComment = requiredString(input.comment, "comment");
			const url = requiredString(input.url, "url");
			for (const field of [
				"link",
				"mail",
				"nick",
				"ua",
				"at"
			]) if (input[field] !== void 0 && typeof input[field] !== "string") badRequest({
				field,
				rule: "string"
			});
			const pid = optionalReplyId(input.pid, "pid");
			const rid = optionalReplyId(input.rid, "rid");
			const current = currentUser(ctx);
			if (!current && config.forceLogin) unauthorized();
			if (!current && services.captcha && !await services.captcha.verify(input.captcha, ctx)) forbidden();
			const data = {
				comment: rawComment,
				link: input.link,
				mail: input.mail,
				nick: input.nick,
				pid,
				rid,
				ua: input.ua,
				url,
				ip: ctx.ip,
				insertedAt: now(),
				user_id: current?.objectId
			};
			if (data.pid && ctx.state.deprecated) data.comment = `[@${input.at ?? ""}](#${data.pid}): ${data.comment}`;
			if (isAdmin(ctx)) data.status = "approved";
			else {
				if (ctx.ip && config.disallowIPList?.includes(ctx.ip)) forbidden();
				if ((await models.Comment.select({
					url,
					mail: data.mail,
					nick: data.nick,
					link: data.link,
					comment: data.comment
				})).length) throw new WalineError("DUPLICATE_CONTENT", 400, "Duplicate Content");
				if (ctx.ip) {
					if ((await models.Comment.select({
						ip: ctx.ip,
						insertedAt: [">", /* @__PURE__ */ new Date(now().getTime() - (config.ipQps ?? 60) * 1e3)]
					})).length) throw new WalineError("COMMENT_TOO_FAST", 400, "Comment too fast!");
				}
				data.status = config.audit ? "waiting" : "approved";
				if (data.status === "approved" && services.spam && await services.spam.check(data, ctx)) data.status = "spam";
				if (data.status !== "spam" && config.forbiddenWords?.length && new RegExp(`(${config.forbiddenWords.join("|")})`, "iu").test(rawComment)) data.status = "spam";
			}
			const rejected = await hook("preSave", data, void 0, ctx);
			if (rejected) throw new WalineError("HOOK_REJECTED", 400, void 0, rejected);
			const saved = await models.Comment.add(data);
			let parent, parentUser;
			if (data.pid) {
				[parent] = await models.Comment.select({ objectId: data.pid });
				if (parent?.user_id) [parentUser] = await models.Users.select({ objectId: parent.user_id });
			}
			await services.webhook?.emit("new_comment", {
				comment: {
					...saved,
					rawComment
				},
				reply: parent
			});
			const cmtReturn = await formatComment(saved, ctx, current ? [current] : []);
			const parentReturn = parent ? await formatComment(parent, ctx, parentUser ? [parentUser] : []) : void 0;
			if (data.status !== "spam" && services.notification) await services.notification.send({
				...cmtReturn,
				mail: saved.mail,
				rawComment
			}, parentReturn && parent ? {
				...parentReturn,
				mail: parent.mail
			} : void 0);
			await hook("postSave", saved, parent, ctx);
			logger.debug("Comment added", saved.objectId);
			return formatComment(saved, ctx, current ? [current] : []);
		},
		async update(input, ctx) {
			const id = requiredString(input.objectId, "objectId");
			requiredRecord(input.data, "data");
			if (input.data.comment !== void 0) requiredString(input.data.comment, "comment");
			if (input.data.like !== void 0 && typeof input.data.like !== "boolean" && !(typeof input.data.like === "number" && Number.isFinite(input.data.like))) badRequest({ field: "like" });
			const [old] = await models.Comment.select({ objectId: id });
			if (!old) return;
			const isLikeOnly = typeof input.data.like === "boolean" && Object.keys(input.data).length === 1;
			const current = currentUser(ctx);
			if (isLikeOnly && ["waiting", "spam"].includes(old.status ?? "") && !isAdmin(ctx) && (!current || old.user_id !== current.objectId)) forbidden();
			if (!isLikeOnly) {
				const user = current ?? requireUser(ctx);
				if (!isAdmin(ctx) && old.user_id !== user.objectId) forbidden();
			}
			const data = isAdmin(ctx) ? { ...input.data } : Object.fromEntries(["comment", "like"].filter((key) => input.data[key] !== void 0).map((key) => [key, input.data[key]]));
			let likeDelta;
			if (typeof input.data.like === "boolean") {
				likeDelta = input.data.like ? Math.ceil(random() * (config.likeIncMax ?? 1)) : -1;
				data.like = Math.max((Number(old.like) || 0) + likeDelta, 0);
			}
			const rejected = await hook("preUpdate", {
				...data,
				objectId: id
			}, void 0, ctx);
			if (rejected) throw new WalineError("HOOK_REJECTED", 400, void 0, rejected);
			const atomicDelta = isLikeOnly && models.Comment.adjustLike ? likeDelta : void 0;
			const [updated] = atomicDelta === void 0 ? await models.Comment.update(data, { objectId: id }) : [await models.Comment.adjustLike?.(id, atomicDelta)];
			if (!updated) return;
			if (old.status === "waiting" && data.status === "approved" && old.pid && services.notification) {
				const [parent] = await models.Comment.select({ objectId: old.pid });
				if (parent) await services.notification.send(updated, parent, true);
			}
			if (atomicDelta !== void 0) data.like = updated.like;
			await hook("postUpdate", data, void 0, ctx);
			return formatComment(updated, ctx);
		},
		async remove(input, ctx) {
			const id = requiredString(input.objectId, "objectId");
			const current = requireUser(ctx);
			if (!isAdmin(ctx)) {
				if (!(await models.Comment.select({
					objectId: id,
					user_id: current.objectId
				})).length) forbidden();
			}
			const rejected = await hook("preDelete", id, void 0, ctx);
			if (rejected) throw new WalineError("HOOK_REJECTED", 400, void 0, rejected);
			await models.Comment.delete({ _complex: {
				_logic: "or",
				objectId: id,
				pid: id,
				rid: id
			} });
			await hook("postDelete", id, void 0, ctx);
		}
	};
};
// src/handlers/counter.ts
const validateCounterType = (value) => {
	const type = requiredString(value, "type");
	if (!/^[a-z][a-z0-9_]*$/iu.test(type) || [
		"url",
		"objectid",
		"id",
		"createdat",
		"updatedat",
		"site_id",
		"__proto__",
		"constructor",
		"prototype"
	].includes(type.toLowerCase())) badRequest({ field: "type" });
};
const createCounterHandler = ({ models, now }) => ({
	async get(input, ctx) {
		const paths = stringList(input.path, "path");
		const types = input.type === void 0 ? ["time"] : stringList(input.type, "type");
		if (!types.length) types.push("time");
		types.forEach(validateCounterType);
		if (!paths.length) return 0;
		const rows = await models.Counter.select({ url: ["IN", paths] });
		const byUrl = new Map(rows.map((item) => [item.url, item]));
		const data = paths.map((path) => {
			const values = {};
			for (const type of types) values[type] = Number(byUrl.get(path)?.[type]) || 0;
			return types.length === 1 && ctx.state.deprecated ? values[types[0]] : values;
		});
		return paths.length === 1 && ctx.state.deprecated ? data[0] : data;
	},
	async update(input, ctx) {
		const path = requiredString(input.path, "path");
		const type = input.type ?? "time";
		const action = input.action ?? "inc";
		validateCounterType(type);
		if (!["inc", "desc"].includes(action)) badRequest({ field: "action" });
		if (models.Counter.change) {
			const value = await models.Counter.change({
				path,
				type,
				action,
				updatedAt: now()
			});
			if (value === void 0) return ctx.state.deprecated ? 0 : [0];
			return ctx.state.deprecated ? value : [{ [type]: value }];
		}
		const rows = await models.Counter.select({ url: path });
		if (!rows.length) {
			if (action === "desc") return ctx.state.deprecated ? 0 : [0];
			await models.Counter.add({
				url: path,
				[type]: 1
			}, { access: {
				read: true,
				write: true
			} });
			return ctx.state.deprecated ? 1 : [{ [type]: 1 }];
		}
		const updated = await models.Counter.update((item) => ({
			[type]: action === "desc" ? (Number(item[type]) || 1) - 1 : (Number(item[type]) || 0) + 1,
			updatedAt: now()
		}), { objectId: ["IN", rows.map(({ objectId }) => objectId)] });
		const value = Number(updated[0]?.[type]) || 0;
		return ctx.state.deprecated ? value : [{ [type]: value }];
	}
});
// src/handlers/database.ts
const createDatabaseHandler = ({ models, now }) => ({
	async export(_input, ctx) {
		requireAdmin(ctx);
		const [Comment, Counter, Users] = await Promise.all([
			models.Comment.select({}),
			models.Counter.select({}),
			models.Users.select({})
		]);
		return {
			type: "waline",
			version: 1,
			time: now().getTime(),
			tables: [
				"Comment",
				"Counter",
				"Users"
			],
			data: {
				Comment,
				Counter,
				Users
			}
		};
	},
	async import(input, ctx) {
		requireAdmin(ctx);
		requiredString(input.table, "table");
		const model = requiredCapability(models.get?.(input.table), `model:${input.table}`);
		requiredRecord(input.data, "data");
		const { objectId: _objectId, ...data } = input.data;
		return model.add(data);
	},
	async update(input, ctx) {
		requireAdmin(ctx);
		requiredString(input.table, "table");
		const model = requiredCapability(models.get?.(input.table), `model:${input.table}`);
		requiredString(input.objectId, "objectId");
		requiredRecord(input.data, "data");
		const { objectId: _objectId, createdAt: _createdAt, updatedAt: _updatedAt, ...data } = input.data;
		return model.update(data, { objectId: input.objectId });
	},
	async clear(input, ctx) {
		requireAdmin(ctx);
		requiredString(input.table, "table");
		return requiredCapability(models.get?.(input.table), `model:${input.table}`).delete({});
	}
});
// src/handlers/oauth.ts
const createOAuthHandler = ({ models, random, services }) => ({ async authorize(input, ctx) {
	requiredString(input.code, "code");
	optionalString(input.state, "state");
	if (typeof input.type !== "string" || !/^[a-z][a-z0-9-]*$/u.test(input.type) || !ctx.state.oauthServices?.some(({ name }) => name === input.type)) throw new WalineError("OAUTH_FAILED", 400);
	const oauthService = requiredCapability(services.oauth, "oauth");
	const tokenService = requiredCapability(services.token, "token");
	const profile = await oauthService.authorize(input, ctx);
	const profileId = profile?.id;
	if (!profile || !(typeof profileId === "string" && profileId.length > 0 || typeof profileId === "number" && Number.isSafeInteger(profileId)) || [
		"email",
		"name",
		"url",
		"avatar"
	].some((key) => profile[key] !== void 0 && typeof profile[key] !== "string")) throw new WalineError("OAUTH_FAILED", 400, void 0, profile);
	const [linked] = await models.Users.select({ [input.type]: String(profileId) });
	if (linked) return {
		token: await tokenService.sign(linked.objectId),
		user: linked
	};
	const user = currentUser(ctx);
	if (user) {
		const update = {
			[input.type]: String(profileId),
			...!user.avatar && profile.avatar ? { avatar: profile.avatar } : {}
		};
		const [updated] = await models.Users.update(update, { objectId: user.objectId });
		return { user: updated };
	}
	const count = models.Users.createAccount ? void 0 : await models.Users.count();
	const passwordService = services.password;
	const data = {
		email: profile.email,
		display_name: profile.name,
		url: profile.url,
		avatar: profile.avatar,
		[input.type]: String(profileId),
		password: passwordService ? await passwordService.hash(String(random())) : void 0,
		type: count === 0 ? "administrator" : "guest"
	};
	const created = models.Users.createAccount ? await models.Users.createAccount(data) : await models.Users.add(data);
	if (!created) throw new WalineError("OAUTH_FAILED", 400);
	return {
		token: await tokenService.sign(created.objectId),
		user: created
	};
} });
// src/handlers/user.ts
const createUserHandler = (runtime) => {
	const { config, models, services } = runtime;
	const avatar = createAvatarFormatter(runtime);
	return {
		async get(input, ctx) {
			requireAdmin(ctx);
			return (await models.Users.select({ email: requiredString(input.email, "email") }))[0];
		},
		async list(input, ctx) {
			if (!isAdmin(ctx)) {
				const pageSize = positiveInt(input.pageSize, 20, 50);
				const counts = await models.Comment.count({ status: ["NOT IN", ["waiting", "spam"]] }, { group: ["user_id", "mail"] });
				counts.sort((a, b) => b.count - a.count);
				const top = counts.slice(0, pageSize);
				const ids = top.map((item) => item.user_id).filter((id) => typeof id === "string");
				const accounts = ids.length ? await models.Users.select({ objectId: ["IN", ids] }) : [];
				const result = [];
				for (const item of top) {
					const account = accounts.find(({ objectId }) => objectId === item.user_id);
					const entry = { count: item.count };
					if (config.levels) entry.level = levelFor(config.levels, item.count);
					if (account) Object.assign(entry, {
						nick: account.display_name,
						link: account.url,
						avatar: await avatar(account),
						label: account.label
					});
					else if (typeof item.mail === "string") {
						const [lastComment] = await models.Comment.select({ mail: item.mail }, { limit: 1 });
						if (!lastComment) continue;
						Object.assign(entry, {
							nick: lastComment.nick,
							link: lastComment.link,
							avatar: await avatar(lastComment)
						});
					}
					result.push(entry);
				}
				return result;
			}
			const page = positiveInt(input.page, 1);
			const pageSize = positiveInt(input.pageSize, 10, 100);
			const count = await models.Users.count();
			const data = await models.Users.select({}, {
				desc: "createdAt",
				limit: pageSize,
				offset: (page - 1) * pageSize
			});
			return {
				page,
				totalPages: Math.ceil(count / pageSize),
				pageSize,
				data: await Promise.all(data.map(async (item) => ({
					...item,
					avatar: await avatar(item)
				})))
			};
		},
		async register(input, ctx) {
			const email = emailString(input.email);
			requiredString(input.password, "password");
			const passwordService = requiredCapability(services.password, "password");
			const existing = await models.Users.select({ email });
			if (existing.some(({ type }) => !type.startsWith("verify:"))) throw new WalineError("USER_EXIST", 400, "USER_EXIST");
			const count = models.Users.createAccount ? void 0 : await models.Users.count();
			const data = {
				...Object.fromEntries([
					"display_name",
					"url",
					"avatar"
				].filter((key) => typeof input[key] === "string").map((key) => [key, input[key]])),
				email,
				password: await passwordService.hash(input.password),
				type: count === 0 ? "administrator" : config.normalUserType ?? "guest"
			};
			const saved = models.Users.createAccount ? await models.Users.createAccount(data, true) : existing.length ? (await models.Users.update(data, { email }))[0] : await models.Users.add(data);
			if (!saved) throw new WalineError("USER_EXIST", 400, "USER_EXIST");
			if (saved.type.startsWith("verify:") && services.notification?.verification && ctx.serverUrl) await services.notification.verification(saved, ctx.serverUrl);
			return { verify: saved.type.startsWith("verify:") };
		},
		async update(input, ctx) {
			const user = requireUser(ctx);
			const objectId = input.objectId === void 0 ? user.objectId : requiredString(input.objectId, "objectId");
			requiredRecord(input.data, "data");
			if (objectId !== user.objectId && !isAdmin(ctx)) forbidden();
			const allowed = [
				"display_name",
				"url",
				"avatar",
				"password",
				"label",
				"email",
				"2fa"
			];
			if (isAdmin(ctx) && input.objectId) allowed.push("type");
			const oauthFields = new Set((ctx.state.oauthServices ?? []).map(({ name }) => name));
			const data = Object.fromEntries(Object.entries(input.data).filter(([key, value]) => allowed.includes(key) && typeof value === "string" || oauthFields.has(key) && value === ""));
			if (data.email !== void 0) {
				emailString(data.email);
				if ((await models.Users.select({
					email: data.email,
					objectId: ["!=", objectId]
				})).length) throw new WalineError("USER_EXIST", 400);
			}
			if (data.password) data.password = await requiredCapability(services.password, "password").hash(data.password);
			if (!Object.keys(data).length) return;
			return (await models.Users.update(data, { objectId }))[0];
		},
		async remove(input, ctx) {
			const user = requireAdmin(ctx);
			requiredString(input.objectId, "objectId");
			if (user.objectId === input.objectId) forbidden();
			const [target] = await models.Users.select({ objectId: input.objectId });
			if (!target) throw new WalineError("USER_NOT_EXIST", 400);
			if (target.type.startsWith("verify:")) await models.Users.delete({ objectId: input.objectId });
			else await models.Users.update({ type: "banned" }, { objectId: input.objectId });
		}
	};
};
// src/handlers/verification.ts
const createVerificationHandler = ({ models, now }) => ({ async verifyEmail(input, _ctx) {
	requiredString(input.token, "token");
	const [account] = await models.Users.select({ email: requiredString(input.email, "email") });
	if (!account) throw new WalineError("USER_NOT_EXIST", 400, "USER_NOT_EXIST");
	const match = /^verify:(?<code>\d{4}|[0-9a-f]{32}):(?<timestamp>\d+)$/iu.exec(account.type);
	if (!match) throw new WalineError("USER_REGISTERED", 400, "USER_REGISTERED");
	if (input.token === match.groups?.code && now().getTime() < Number(match.groups.timestamp)) {
		await models.Users.update({ type: "guest" }, { email: account.email });
		return;
	}
	throw new WalineError("TOKEN_EXPIRED", 400, "TOKEN_EXPIRED");
} });
// src/core.ts
const noop = () => void 0;
const createWalineCore = (options) => {
	const services = Object.freeze({ ...options.services });
	const logger = {
		debug: options.logger?.debug ?? noop,
		info: options.logger?.info ?? noop,
		warn: options.logger?.warn ?? noop,
		error: options.logger?.error ?? noop
	};
	const hook = async (name, payload, extra, ctx) => {
		/* v8 ignore next -- Core handlers always provide a context; this protects custom handler integrations. */
		if (!ctx) return void 0;
		const configured = options.hooks?.[name];
		const hooks = configured ? Array.isArray(configured) ? configured : [configured] : [];
		for (const callback of hooks) {
			const result = await callback(payload, extra, ctx);
			if (result) return result;
		}
	};
	const runtime = {
		models: options.models,
		config: Object.freeze({ ...options.config }),
		services,
		logger,
		now: () => services.clock?.now() ?? /* @__PURE__ */ new Date(),
		random: () => services.random?.value() ?? Math.random(),
		hook
	};
	return Object.freeze({
		comment: Object.freeze(createCommentHandler(runtime)),
		counter: Object.freeze(createCounterHandler(runtime)),
		user: Object.freeze(createUserHandler(runtime)),
		auth: Object.freeze(createAuthHandler(runtime)),
		oauth: Object.freeze(createOAuthHandler(runtime)),
		verification: Object.freeze(createVerificationHandler(runtime)),
		database: Object.freeze(createDatabaseHandler(runtime))
	});
};
// src/utils/oauth-redirect.ts
const validateOAuthRedirect = (value, { serverUrl, secureDomains } = {}) => {
	if (typeof value !== "string" || /[\\\s]/u.test(value)) return null;
	if (value.startsWith("/") && !value.startsWith("//")) return value;
	try {
		const target = new URL(value);
		if (!["http:", "https:"].includes(target.protocol) || target.username || target.password) return null;
		return [serverUrl, ...typeof secureDomains === "string" ? [secureDomains] : secureDomains ?? []].filter((entry) => typeof entry === "string").some((entry) => {
			try {
				if (entry.includes("://")) return new URL(entry).origin === target.origin;
				return !target.port && entry === target.hostname;
			} catch {
				return false;
			}
		}) ? target.href : null;
	} catch {
		return null;
	}
};
exports.WalineError = WalineError;
exports.createWalineCore = createWalineCore;
exports.validateOAuthRedirect = validateOAuthRedirect;
