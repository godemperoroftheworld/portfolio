# Tenzin Pelletier — Portfolio

My personal, D&D character sheet portfolio!

## Stack

- **Frontend:** Astro 7, TypeScript, Tailwind CSS 4, daisyUI.
- **Backend:** ApostropheCMS 4 with the official Astro bridge

Some FE stuff also uses Vue, MapLibre, and @3d-dice/dice-box

## Requirements

- Node.js `>=22.12.0` 
- Yarn 4 through Corepack: `corepack enable`

## Local development

```bash
corepack enable
yarn install
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Generate the secrets and put the **same** front key in both env files:

```bash
openssl rand -base64 32   # APOS_EXTERNAL_FRONT_KEY
openssl rand -hex 32      # APOS_SESSION_SECRET
```

The timeline map needs a MapLibre style URL. Get a MapTiler key (or use another style) and set `PUBLIC_MAPTILER_STYLE_URL` in `frontend/.env`. Without it, the map is skipped and the rest of the timeline still works.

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
| `APOS_EXTERNAL_FRONT_KEY` | Shared secret for the Astro ↔ Apostrophe connection. Must match the backend. |
| `PUBLIC_MAPTILER_STYLE_URL` | MapLibre style URL for the timeline map. Optional. |

### `backend/.env`

| Variable | Purpose |
| --- | --- |
| `APOS_EXTERNAL_FRONT_KEY` | Shared secret for the Astro ↔ Apostrophe connection. Must match the frontend. |
| `APOS_SESSION_SECRET` | Signs admin sessions. |
| `APOS_DEV` | `1` for local development. |
| `APOS_DEFAULT_DB_ADAPTER` | Database adapter. Defaults to `sqlite`. Ignored when `APOS_DB_URI` is set. |
| `APOS_DB_URI` | Optional full database URI. Overrides the adapter, e.g. `mongodb://user:password@localhost:27017/portfolio`. Also supports `sqlite://` and `postgres://`. |
| `APOS_BASE_URL` | Public URL of the Astro frontend. |
| `APOS_STATIC_BASE_URL` | Public URL used for static builds. |

Uploads use the local filesystem by default. Set `APOS_S3_ENDPOINT`, `APOS_S3_REGION`, `APOS_S3_BUCKET`, `APOS_S3_KEY`, and `APOS_S3_SECRET` to use S3-compatible storage; `APOS_S3_CDN_URL` is optional.

Publishing can notify a deploy hook. Set `APOS_WEBHOOK_URL` and optionally `APOS_WEBHOOK_SECRET` and `APOS_WEBHOOK_THROTTLE_MS`.

## Scripts

| Command | What it does |
| --- | --- |
| `yarn dev` | Runs the backend and Astro dev server together. |
| `yarn build` | Builds the SSR frontend and backend assets. |
| `yarn build-frontend` | Builds only the Astro frontend. |
| `yarn build-frontend:static` | Builds a static frontend. Requires a running backend at `APOS_HOST`. |
| `yarn build-frontend:worker` | Builds the Cloudflare Worker frontend. |
| `yarn build-backend` | Builds the Apostrophe backend. |
| `yarn serve` | Serves the Node builds locally. |
| `yarn serve-backend` | Serves only the backend. |
| `yarn typecheck` | Type-checks the backend and frontend. |
| `yarn check` | Checks widget/page/theme contracts and the generated safelist. |
| `yarn safelist` | Regenerates `frontend/src/styles/safelist.generated.txt`. |
| `yarn migrate` | Runs Apostrophe database migrations. |

## Project layout

```
portfolio/
├── backend/          ApostropheCMS app, modules, widgets, and migrations
│   ├── app.ts        Module and locale configuration
│   ├── lib/          Shared field, style, and stats helpers
│   └── modules/      Project widgets plus core module overrides
├── frontend/         Astro site
│   ├── src/
│   │   ├── components/   Shared UI, theme, fonts, dice box, timeline map
│   │   ├── layouts/      Apostrophe layout wrapper
│   │   ├── pages/        Catch-all CMS route
│   │   ├── templates/    Page type registry
│   │   ├── widgets/      Widget registry and components
│   │   └── styles/       Tailwind entry point and generated safelist
│   └── public/           Static assets
├── webhook/          Optional Cloudflare Worker for publish-triggered rebuilds
└── scripts/          Contract and safelist generation
```

## Content and localization

Pages and content are edited through the Apostrophe CMS admin interface.
Theme and font are also configured there!


To add a new widget, create the module in `backend/modules/`, register it in `backend/app.ts`, add the Astro component in `frontend/src/widgets/`, and register it in `frontend/src/widgets/index.ts`.

Run `yarn safelist` after changing backend style choices, so tailwind can pick up those classes.

## Deployment

### Node SSR

```bash
yarn build
yarn serve
```

BE listens on `3000` and FE on `4321` by default

### Static frontend

The static build is the public, indexable site. Build and run the backend first:

```bash
yarn build-backend
yarn serve-backend
```

Then build the frontend:

```bash
yarn build-frontend:static
```

Deploy `frontend/dist/` to any static host (like CloudFlare pages).

### Cloudflare Workers

Worker builds are meant for the admin/editor frontend.

```bash
yarn build-frontend:worker
cd frontend
yarn deploy
```

### Publish webhook

After a publish, Apostrophe can call `APOS_WEBHOOK_URL`, which is usually a deploy hook that rebuilds the static frontend. The optional `webhook/` Worker is a small proxy for a Cloudflare deploy hook:

```bash
cd webhook
cp .dev.vars.example .dev.vars
# set CLOUDFLARE_HOOK
yarn deploy
```

## Commits

Commits run lint-staged, regenerate the safelist, run contract checks, and type-check both workspaces. Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/).

## License

GNU Affero General Public License v3.0 (AGPLv3)