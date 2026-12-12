# Tenzin Pelletier — Portfolio

My personal, D&D character sheet portfolio!

## Stack

- **Frontend:** Astro 7, TypeScript, Tailwind CSS 4, daisyUI, Vue, MapLibre, and `@3d-dice/dice-box`
- **Backend:** ApostropheCMS 4 with the official Astro bridge

## Requirements

- Node.js `>=22.12.0`
- Yarn 4 via Corepack: `corepack enable`

## Local development

```bash
corepack enable
yarn install
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Generate the secrets and use the same `APOS_EXTERNAL_FRONT_KEY` in both env files:

```bash
openssl rand -base64 32   # APOS_EXTERNAL_FRONT_KEY
openssl rand -hex 32      # APOS_SESSION_SECRET
```

Optionally set `PUBLIC_MAPTILER_STYLE_URL` in `frontend/.env` for the timeline map.

Create the first admin user:

```bash
cd backend && node app @apostrophecms/user:add yourusername admin
```

Start both apps:

```bash
yarn dev
```

- Site: <http://localhost:4321>
- CMS admin: <http://localhost:4321/login>
- Apostrophe API: <http://localhost:3000>

## Environment

### `frontend/.env`

| Variable | Purpose |
| --- | --- |
| `APOS_HOST` | Apostrophe backend URL. Defaults to `http://localhost:3000`. |
| `APOS_EXTERNAL_FRONT_KEY` | Shared Astro ↔ Apostrophe secret. Must match the backend. |
| `PUBLIC_MAPTILER_STYLE_URL` | Optional MapLibre style URL for the timeline map. |
| `PUBLIC_WALINE_SERVER_URL` | Optional Waline comment server URL. |
| `PUBLIC_TURNSTILE_SITE_KEY` | Optional Turnstile site key for the comment form. |

### `backend/.env`

| Variable | Purpose |
| --- | --- |
| `APOS_EXTERNAL_FRONT_KEY` | Shared Astro ↔ Apostrophe secret. Must match the frontend. |
| `APOS_SESSION_SECRET` | Signs admin sessions. |
| `APOS_DEV` | `1` for local development. |
| `APOS_DEFAULT_DB_ADAPTER` | Database adapter. Defaults to `sqlite`; ignored when `APOS_DB_URI` is set. |
| `APOS_DB_URI` | Optional database URI, such as `mongodb://`, `sqlite://`, or `postgres://`. |
| `APOS_BASE_URL` | Public URL of the Astro frontend. |
| `APOS_STATIC_BASE_URL` | Public URL used for static builds. |

Uploads use the local filesystem by default. Set the `APOS_S3_*` variables to use S3-compatible storage.

## Scripts

| Command | What it does |
| --- | --- |
| `yarn dev` | Runs the backend and Astro dev server together. |
| `yarn build` | Builds the Cloudflare Worker frontend and backend assets. |
| `yarn build-frontend` | Builds the Cloudflare Worker frontend. |
| `yarn build-frontend:static` | Builds a static frontend. Requires a running backend at `APOS_HOST`. |
| `yarn build-backend` | Builds the Apostrophe backend. |
| `yarn serve` | Serves the Node builds locally. |
| `yarn serve-backend` | Serves only the backend. |
| `yarn typecheck` | Type-checks the backend and frontend. |
| `yarn check` | Checks widget/page/theme contracts and the generated safelist. |
| `yarn safelist` | Regenerates `frontend/src/styles/safelist.generated.txt`. |
| `yarn migrate` | Runs Apostrophe database migrations. |
| `yarn dev-comments` | Runs the Waline comments Worker locally. |
| `yarn deploy-comments` | Migrates the remote D1 database and deploys the comments Worker. |

## Project layout

```text
portfolio/
├── backend/     ApostropheCMS app, modules, widgets, and migrations
├── comments/    Waline comment server on Cloudflare Workers (D1)
├── frontend/    Astro site
├── webhook/     Optional Cloudflare Worker for publish-triggered rebuilds
└── scripts/     Contract and safelist generation
```

## Deployment

### Node SSR

```bash
yarn build-backend
APOS_BUILD= yarn workspace frontend astro build
yarn serve
```

The backend runs on port `3000` and the frontend on `4321` by default.

### Static frontend

The static build is the public, indexable site. Start the backend first:

```bash
yarn build-backend
yarn serve-backend
```

Then build the frontend:

```bash
yarn build-frontend:static
```

Deploy `frontend/dist/` to any static host, such as Cloudflare Pages.

### Cloudflare Workers

Worker builds are for the admin/editor frontend.

```bash
yarn build-frontend
cd frontend
yarn deploy
```

`yarn deploy` uses `frontend/wrangler-worker.jsonc`.

### Publish webhook

After a publish, Apostrophe can call `APOS_WEBHOOK_URL`, usually a deploy hook that rebuilds the static frontend. The optional `webhook/` Worker proxies a Cloudflare deploy hook:

```bash
cd webhook
cp .dev.vars.example .dev.vars
# set CLOUDFLARE_HOOK
yarn deploy
```

### Comments

The `comments/` Worker serves Waline on `comments.tenzin.me` with a Cloudflare D1 database:

```bash
cp comments/.env.example comments/.env
# set JWT_TOKEN
yarn workspace comments db:migrate:local
yarn dev-comments
```

Deploy with `yarn deploy-comments` (runs remote D1 migrations first). See `comments/README.md` for details.

## License

GNU Affero General Public License v3.0 (AGPLv3)
