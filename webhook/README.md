# Publish webhook worker

An optional Cloudflare Worker to re-publish the static frontend.

Called on schedule OR hit as endpoint

## Deploy

From the repository root, run `yarn install` once to install all workspaces. Then:

```bash
cd webhook
cp .dev.vars.example .dev.vars
# Must set CLOUDFLARE_HOOK, can set WEBHOOK_SECRET if you want to require a bearer token
yarn deploy
```

Set secrets in production with Wrangler rather than committing `.dev.vars`:

```bash
yarn wrangler secret put CLOUDFLARE_HOOK
yarn wrangler secret put WEBHOOK_SECRET
```

## Connect the CMS

Point `APOS_WEBHOOK_URL` in `backend/.env` at the deployed Worker URL. If you set `WEBHOOK_SECRET` on the Worker, set the same value as `APOS_WEBHOOK_SECRET` in the backend so requests include the bearer token.

The Worker responds with `202 Accepted` after the deploy hook returns successfully.
n