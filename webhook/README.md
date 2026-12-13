# Publish webhook Worker

Optional Cloudflare Worker that triggers a static-frontend redeploy, either on a schedule or when called as an endpoint.

```bash
cp .dev.vars.example .dev.vars   # set CLOUDFLARE_HOOK; optional WEBHOOK_SECRET
yarn deploy
```

Point `APOS_WEBHOOK_URL` in `backend/.env` at the deployed Worker URL.

If `WEBHOOK_SECRET` is set, use the same value as `APOS_WEBHOOK_SECRET` in the backend.
