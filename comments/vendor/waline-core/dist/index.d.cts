type Scalar = string | number | boolean | Date | null | undefined;
type Operator = 'IN' | 'NOT IN' | '>' | '>=' | '<' | '<=' | '!=' | 'LIKE';
type Condition<T = Scalar> = T | readonly [Operator, T | readonly T[]];
type Where<T> = Partial<{ [K in keyof T]: Condition<T[K]>; }> & {
  _complex?: Where<T> & {
    _logic?: 'and' | 'or';
  };
};
interface SelectOptions<T> {
  desc?: keyof T & string;
  field?: readonly (keyof T & string)[];
  limit?: number;
  offset?: number;
  /**
   * Comment adapters support the virtual `popularity` order field: root likes plus the count and
   * likes of public replies with the same URL and root ID. Compute it before offset/limit; it is
   * not a persisted or returned field.
   */
  order?: readonly {
    field: keyof T & string;
    direction: 'asc' | 'desc';
    nulls?: 'first' | 'last';
  }[];
}
interface CountOptions<T> {
  group?: readonly (keyof T & string)[];
}
interface GroupedCount {
  count: number;
  [key: string]: unknown;
}
interface AddOptions {
  access?: {
    read?: boolean;
    write?: boolean;
  };
}
interface WalineModel<T extends object> {
  select(where: Where<T>, options?: SelectOptions<T>): Promise<T[]>;
  count(where?: Where<T>, options?: CountOptions<T>): Promise<number | GroupedCount[]>;
  add(data: Partial<T>, options?: AddOptions): Promise<T>;
  update(data: Partial<T> | ((current: T) => Partial<T>), where: Where<T>): Promise<T[]>;
  delete(where: Where<T>): Promise<void>;
}
interface BaseEntity<ID extends string | number = string> {
  objectId: ID;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}
interface WalineUser extends BaseEntity {
  email: string;
  display_name?: string;
  url?: string;
  avatar?: string;
  password?: string;
  type: string;
  label?: string;
  '2fa'?: string;
  [provider: string]: unknown;
}
interface WalineComment extends BaseEntity<string | number> {
  comment: string;
  url: string;
  mail?: string;
  nick?: string;
  link?: string;
  pid?: string | number;
  rid?: string | number;
  ua?: string;
  ip?: string;
  user_id?: string;
  status?: string;
  sticky?: boolean | string | number;
  like?: number;
  insertedAt: Date | string;
  [key: string]: unknown;
}
interface WalineCounter extends BaseEntity {
  url: string;
  time?: number;
  reaction0?: number;
  reaction1?: number;
  reaction2?: number;
  reaction3?: number;
  reaction4?: number;
  reaction5?: number;
  [key: string]: unknown;
}
interface OAuthServiceInfo {
  name: string;
  origin?: string;
}
interface WalineContext {
  headers: Record<string, string | undefined>;
  state: {
    userInfo?: WalineUser;
    token?: string;
    deprecated?: boolean;
    oauthServices?: OAuthServiceInfo[];
  };
  ip?: string;
  origin?: string;
  referrer?: string;
  requestUrl?: string;
  serverUrl?: string;
  signal?: AbortSignal;
}
interface WalineModels {
  Comment: WalineModel<WalineComment> & {
    adjustLike?(id: string, delta: number): Promise<WalineComment | undefined>;
  };
  Counter: WalineModel<WalineCounter> & {
    change?(input: {
      path: string;
      type: string;
      action: 'inc' | 'desc';
      updatedAt: Date | string;
    }): Promise<number | undefined>;
  };
  Users: WalineModel<WalineUser> & {
    createAccount?(data: Partial<WalineUser>, replacePending?: boolean): Promise<WalineUser | undefined>;
  };
  get?(name: string): WalineModel<Record<string, unknown>>;
}
interface WalineConfig {
  serverUrl?: string;
  audit?: boolean;
  avatarProxy?: string;
  disableRegion?: boolean;
  disableUserAgent?: boolean;
  disallowIPList?: string[];
  forbiddenWords?: string[];
  forceLogin?: boolean;
  ipQps?: number;
  levels?: number[] | false;
  likeIncMax?: number;
  normalUserType?: string;
  storage?: string;
}
interface WalineServices {
  token?: {
    sign(subject: string): Promise<string> | string;
    verify(token: string): Promise<string> | string;
  };
  password?: {
    hash(value: string): Promise<string>;
    verify(value: string, hash: string): Promise<boolean>;
    upgrade?(value: string, hash: string): Promise<string | undefined>;
  };
  twoFactor?: {
    create(email?: string): Promise<{
      secret: string;
      otpauth_url: string;
    }>;
    verify(secret: string, code: string): Promise<boolean>;
  };
  captcha?: {
    verify(input: unknown, ctx: WalineContext): Promise<boolean>;
  };
  spam?: {
    check(comment: Partial<WalineComment>, ctx: WalineContext): Promise<boolean>;
  };
  markdown?: {
    render(value: string): Promise<string> | string;
  };
  avatar?: {
    stringify(value: Partial<WalineComment> | WalineUser): Promise<string> | string;
  };
  region?: {
    lookup(ip: string, depth: number): Promise<string> | string;
  };
  userAgent?: {
    parse(value?: string): {
      browser?: {
        name?: string;
        version?: string;
      };
      os?: {
        name?: string;
        version?: string;
      };
    };
  };
  notification?: {
    send(comment: Partial<WalineComment>, parent?: Partial<WalineComment>, approved?: boolean): Promise<void>;
    passwordReset?(user: WalineUser, url: string): Promise<void>;
    verification?(user: WalineUser, url: string): Promise<void>;
  };
  webhook?: {
    emit(type: string, data: unknown): Promise<void>;
  };
  oauth?: {
    authorize(input: OAuthAuthorizeInput, ctx: WalineContext): Promise<OAuthProfile>;
  };
  fetch?: typeof globalThis.fetch;
  clock?: {
    now(): Date;
  };
  random?: {
    value(): number;
  };
}
interface OAuthAuthorizeInput {
  code: string;
  type: string;
  redirect?: string;
  state?: string;
}
interface OAuthProfile {
  id: string;
  email: string;
  name?: string;
  url?: string;
  avatar?: string;
}
type HookName = 'preSave' | 'postSave' | 'preUpdate' | 'postUpdate' | 'preDelete' | 'postDelete';
type WalineHook = (payload: unknown, extra?: unknown, ctx?: WalineContext) => unknown;
type WalineHooks = Partial<Record<HookName, WalineHook | WalineHook[]>>;
interface WalineLogger {
  debug(...args: unknown[]): void;
  info(...args: unknown[]): void;
  warn(...args: unknown[]): void;
  error(...args: unknown[]): void;
}
interface CreateWalineCoreOptions {
  models: WalineModels;
  config?: WalineConfig;
  services?: WalineServices;
  hooks?: WalineHooks;
  logger?: Partial<WalineLogger>;
}
export declare const createWalineCore: (options: CreateWalineCoreOptions) => Readonly<{
  comment: Readonly<{
    list(input: {
      path: string;
      page?: number;
      pageSize?: number;
      sortBy?: 'insertedAt_desc' | 'insertedAt_asc' | 'like_desc';
    }, ctx: WalineContext): Promise<{
      page: number;
      totalPages: number;
      pageSize: number;
      count: number;
      data: (Partial<WalineComment> & Record<string, unknown>)[];
    }>;
    listRecent(input: {
      count?: number;
    }, ctx: WalineContext): Promise<(Partial<WalineComment> & Record<string, unknown>)[]>;
    listForAdmin(input: {
      page?: number;
      pageSize?: number;
      owner?: string;
      status?: string;
      keyword?: string;
    }, ctx: WalineContext): Promise<{
      page: number;
      totalPages: number;
      pageSize: number;
      spamCount: number;
      waitingCount: number;
      data: (Partial<WalineComment> & Record<string, unknown>)[];
    }>;
    count(input: {
      url?: string | string[];
    }, ctx: WalineContext): Promise<number | number[] | GroupedCount[]>;
    create(input: Partial<WalineComment> & {
      comment: string;
      url: string;
      at?: string;
      captcha?: unknown;
    }, ctx: WalineContext): Promise<Partial<WalineComment> & Record<string, unknown>>;
    update(input: {
      objectId: string;
      data: Omit<Partial<WalineComment>, 'like'> & {
        like?: boolean | number;
      };
    }, ctx: WalineContext): Promise<(Partial<WalineComment> & Record<string, unknown>) | undefined>;
    remove(input: {
      objectId: string;
    }, ctx: WalineContext): Promise<void>;
  }>;
  counter: Readonly<{
    get(input: {
      path?: string | string[];
      type?: string | string[];
    }, ctx: WalineContext): Promise<number | (number | Record<string, number>)[] | Record<string, number>>;
    update(input: {
      path: string;
      type?: string;
      action?: 'inc' | 'desc';
    }, ctx: WalineContext): Promise<number | number[] | {
      [x: string]: number;
    }[]>;
  }>;
  user: Readonly<{
    get(input: {
      email: string;
    }, ctx: WalineContext): Promise<WalineUser>;
    list(input: {
      page?: number;
      pageSize?: number;
    }, ctx: WalineContext): Promise<Record<string, unknown>[] | {
      page: number;
      totalPages: number;
      pageSize: number;
      data: {
        objectId: string;
        createdAt?: Date | string;
        updatedAt?: Date | string;
        email: string;
        display_name?: string;
        url?: string;
        password?: string;
        type: string;
        label?: string;
        '2fa'?: string;
        avatar: string;
      }[];
    }>;
    register(input: Partial<WalineUser> & {
      email: string;
      password: string;
    }, ctx: WalineContext): Promise<{
      verify: boolean;
    }>;
    update(input: {
      objectId?: string;
      data: Partial<WalineUser>;
    }, ctx: WalineContext): Promise<WalineUser | undefined>;
    remove(input: {
      objectId: string;
    }, ctx: WalineContext): Promise<void>;
  }>;
  auth: Readonly<{
    resolveSession(input: {
      token?: string;
    }, ctx: WalineContext): Promise<{
      objectId: string;
      createdAt?: Date | string;
      updatedAt?: Date | string;
      email: string;
      display_name?: string;
      url?: string;
      password?: string;
      type: string;
      label?: string;
      '2fa'?: string;
      avatar: string;
      token: string;
    } | undefined>;
    login(input: {
      email: string;
      password: string;
      code?: string;
    }, _ctx: WalineContext): Promise<{
      objectId: string;
      createdAt?: Date | string;
      updatedAt?: Date | string;
      email: string;
      display_name?: string;
      url?: string;
      type: string;
      label?: string;
      '2fa'?: string;
      password: undefined;
      avatar: string;
      token: string;
    }>;
    getTwoFactorStatus(input: {
      email?: string;
    }, ctx: WalineContext): Promise<{
      enable: boolean;
    }>;
    createTwoFactorSecret(_input: object, ctx: WalineContext): Promise<{
      secret: string;
      otpauth_url: string;
    }>;
    enableTwoFactor(input: {
      secret: string;
      code: string;
    }, ctx: WalineContext): Promise<void>;
    requestPasswordReset(input: {
      email: string;
    }, _ctx: WalineContext): Promise<void>;
  }>;
  oauth: Readonly<{
    authorize(input: OAuthAuthorizeInput, ctx: WalineContext): Promise<{
      token: string;
      user: WalineUser;
    } | {
      token?: undefined;
      user: WalineUser;
    }>;
  }>;
  verification: Readonly<{
    verifyEmail(input: {
      email: string;
      token: string;
    }, _ctx: WalineContext): Promise<void>;
  }>;
  database: Readonly<{
    export(_input: object, ctx: WalineContext): Promise<{
      type: string;
      version: number;
      time: number;
      tables: string[];
      data: {
        Comment: WalineComment[];
        Counter: WalineCounter[];
        Users: WalineUser[];
      };
    }>;
    import(input: {
      table: string;
      data: Record<string, unknown>;
    }, ctx: WalineContext): Promise<Record<string, unknown>>;
    update(input: {
      table: string;
      objectId: string;
      data: Record<string, unknown>;
    }, ctx: WalineContext): Promise<Record<string, unknown>[]>;
    clear(input: {
      table: string;
    }, ctx: WalineContext): Promise<void>;
  }>;
}>;
type WalineCore = ReturnType<typeof createWalineCore>;
export declare class WalineError extends Error {
  readonly code: string;
  readonly status: number;
  readonly messageKey?: string | undefined;
  readonly details?: unknown;
  constructor(code: string, status: number, messageKey?: string | undefined, details?: unknown);
}
interface OAuthRedirectOptions {
  serverUrl?: string;
  secureDomains?: string | readonly string[] | null;
}
export declare const validateOAuthRedirect: (value: unknown, { serverUrl, secureDomains }?: OAuthRedirectOptions) => string | null;
export type { AddOptions, BaseEntity, Condition, CountOptions, CreateWalineCoreOptions, GroupedCount, HookName, OAuthAuthorizeInput, OAuthProfile, OAuthServiceInfo, Operator, Scalar, SelectOptions, WalineComment, WalineConfig, WalineContext, WalineCore, WalineCounter, WalineHook, WalineHooks, WalineLogger, WalineModel, WalineModels, WalineServices, WalineUser, Where };