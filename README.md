# Astro CMS Quickstart

A production-minded starter for content-driven websites.

- **Frontend:** Astro, Tailwind CSS, daisyUI
- **Backend:** ApostropheCMS with the official Astro bridge
- **Language:** TypeScript on the backend, typed Astro components on the frontend
- **Deploy targets:** Node SSR, static output, or Cloudflare Workers

## Requirements

- Node.js `>=22.12.0` (the included `.nvmrc` pins `22.23.4`)
- Yarn 4 through Corepack: `corepack enable`

## Quick start

```bash
yarn install
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Generate the two secrets and put the **same** front key in both env files:

```bash
openssl rand -base64 32   # APOS_EXTERNAL_FRONT_KEY
openssl rand -hex 32      # APOS_SESSION_SECRET
```

Create the first user

```bash
cd backend && node app @apostrophecms/user:add yourusername admin
```

Start both apps:

```bash
yarn dev
```

- Frontend: <http://localhost:4321>
- CMS admin: <http://localhost:3000/login>

## Environment variables

### `frontend/.env`

| Variable | Description |
| --- | --- |
| `APOS_HOST` | URL of the ApostropheCMS backend. Defaults to `http://localhost:3000`. |
| `APOS_EXTERNAL_FRONT_KEY` | Shared secret that authenticates the Astro frontend to ApostropheCMS. Must match the backend value. |

### `backend/.env`

| Variable | Description |
| --- | --- |
| `APOS_EXTERNAL_FRONT_KEY` | Shared secret that authenticates the Astro frontend to ApostropheCMS. Must match the frontend value. |
| `APOS_SESSION_SECRET` | Secret used to sign admin sessions. |
| `APOS_DEV` | Set to `1` for local development. |
| `APOS_DEFAULT_DB_ADAPTER` | Database adapter. Defaults to `sqlite`. |
| `APOS_BASE_URL` | Public URL of the Astro frontend. Defaults to `http://localhost:4321`. |
| `APOS_STATIC_BASE_URL` | Public URL used for static builds. Defaults to `http://localhost:4321`. |

### Optional: S3-compatible uploads

Uploads use the local filesystem by default. Set all four required S3 variables to switch to S3-compatible storage.

| Variable | Description |
| --- | --- |
| `APOS_S3_ENDPOINT` | S3-compatible endpoint. |
| `APOS_S3_REGION` | Region. Defaults to `auto`. |
| `APOS_S3_BUCKET` | Bucket name. |
| `APOS_S3_KEY` | Access key. |
| `APOS_S3_SECRET` | Secret key. |
| `APOS_S3_CDN_URL` | Optional CDN URL. |

### Optional: publish webhook

| Variable | Description |
| --- | --- |
| `APOS_WEBHOOK_URL` | URL that receives a `POST` after a document is published. |
| `APOS_WEBHOOK_SECRET` | Optional bearer token sent with the webhook request. |
| `APOS_WEBHOOK_THROTTLE_MS` | Minimum time between deliveries. Defaults to one hour. |

## Scripts

| Command             | What it does                                                                                           |
|---------------------|--------------------------------------------------------------------------------------------------------|
| `yarn check`        | Checks widget, page-type, and theme-token contracts, and that the generated safelist is current.       |
| `yarn safelist`     | Regenerates `frontend/src/styles/safelist.generated.txt` from the backend style definitions.            |
| `yarn typecheck`    | Type-checks the backend and Astro frontend.                                                            |
| `yarn dev`          | Runs the backend and Astro dev server together.                                                        |
| `yarn build`        | Builds the frontend for Node SSR and the backend assets.                                               |
| `yarn build:static` | Builds the static frontend. Requires a backend running at `APOS_HOST`.                                 |
| `yarn build:worker` | Builds the frontend for Cloudflare Workers (frontend only). Requires a backend running at `APOS_HOST`. |
| `yarn serve`        | Serves the Node builds locally.                                                                        |
| `yarn serve:static` | Previews the static frontend build.                                                                    |
| `yarn migrate`      | Runs ApostropheCMS database migrations.                                                                |
| `yarn upgrade`      | Upgrades dependencies in all workspaces.                                                               |

## Git hooks

Commits run:

- `lint-staged` in `frontend`, `backend`, and `webhook` (Prettier and ESLint)
- `yarn safelist` regenerates and stages `frontend/src/styles/safelist.generated.txt`
- `yarn check` for cross-project contracts
- `yarn typecheck`

Commit messages must follow [Conventional Commits](https://www.conventionalcommits.org/), for example `feat: add hero widget` or `fix(backend): correct webhook throttle`.

## Project structure

```
astro-cms-quickstart/
├── backend/
│   ├── app.ts                  # ApostropheCMS module configuration
│   ├── lib/                    # Shared field and style helpers
│   ├── modules/                # Project modules and core overrides
│   │   ├── @apostrophecms/     # Configuration for core modules
│   │   ├── default-page/       # Default page type
│   │   ├── hero-widget/        # Hero widget
│   │   └── ...
│   └── views/                  # Backend-only fallback templates
├── frontend/
│   ├── astro.config.mjs        # Astro, Tailwind, and Apostrophe integration
│   ├── src/
│   │   ├── components/         # Shared Astro components
│   │   ├── layouts/            # AposLayout wrapper
│   │   ├── pages/              # Catch-all CMS route
│   │   ├── styles/             # Tailwind entry point and global styles
│   │   ├── templates/          # Page type registry
│   │   ├── utils/              # Link and social helpers
│   │   └── widgets/            # Widget registry and components
│   └── public/                 # Static assets
└── webhook/                    # Optional Cloudflare Worker for deploy hooks
```

## Content flow

ApostropheCMS defines every schema, widget, page type, and piece. The Astro frontend never defines data shapes; it receives content over REST and maps it to components.

The integration provides:

- `aposPageFetch` for loading a page
- `AposLayout`, `AposArea`, and `AposTemplate` components
- In-context editing when the frontend is visited by a logged-in editor

## Adding a page type

1. Create `backend/modules/my-page/index.ts` with `extend: '@apostrophecms/page-type'` and the fields you need.
2. Register it in `backend/app.ts` under `modules` using `'my-page': {}`.
3. Add it to the `types` array in `backend/modules/@apostrophecms/page/index.ts`.
4. Create `frontend/src/templates/MyPage.astro`.
5. Map the page type in `frontend/src/templates/index.ts`:

```ts
import MyPage from "./MyPage.astro";

export default {
  "default-page": DefaultPage,
  "@apostrophecms/home-page": HomePage,
  "my-page": MyPage,
};
```

## Adding a widget

1. Create `backend/modules/my-widget/index.ts` with `extend: '@apostrophecms/widget-type'`, `options.label`, and `fields.add`.
2. Register it in `backend/app.ts` as `'my-widget': {}`.
3. Create `frontend/src/widgets/MyWidget.astro`. Widget data arrives as `Astro.props.widget`.
4. Add it to `frontend/src/widgets/index.ts`.
5. Enable it in an area by adding the module name **without** `-widget` to the area's `widgets` config.

The same widget has different names depending on where you use it.

| Location | Value | Example for `feature-card-widget` |
| --- | --- | --- |
| `backend/app.ts` `modules` | Full module name | `'feature-card-widget': {}` |
| Area `widgets` config | Module name without `-widget` | `'feature-card': {}` |
| `frontend/src/widgets/index.ts` | Area key, without `-widget` | `'feature-card': FeatureCardWidget` |

A saved widget stores the area key as `widget.type`. A registry key written with the suffix renders nothing.

## Styling

- Global styles and the Tailwind entry point live in `frontend/src/styles/main.css`.
- Backend-generated utility classes are written to `frontend/src/styles/safelist.generated.txt` and scanned from `main.css`. Do not edit the generated file; run `yarn safelist` after changing backend style choices.
- Prefer daisyUI component classes, then Tailwind utilities, then a component-scoped `<style>` block. 
- Do not add component-level styles to `main.css`.
- Tailwind scans source files for literal class names. Avoid constructing class names dynamically.

The default theme uses daisyUI's built-in `light` and `dark` themes. Use Global → Appearance → Theme to customise them, or add a `@plugin "daisyui/theme"` block in `main.css` for a build-time theme.

Tailwind and Reka UI are also available to admin UI extensions under `backend/modules/*/ui/apos`.

### Theme editor

Global → Appearance → Theme is based on the daisyUI theme generator. It edits the `light` and `dark` palettes in tabs with a live preview covering semantic colours, radius, border width, and effects. It supports some daisyUI presets

The editor stores overriden values on the Global document as JSON. At render time `frontend/src/components/ThemeStyles.astro` turns them into CSS variable overrides for daisyUI's built-in themes, so changing the theme does not require a Tailwind rebuild. Blank fields inherit defaults.

Because the overrides are emitted with the page, static builds bake in the theme at build time. Republish after changing it.

### Fonts

Global → Appearance also controls the heading, body, optional accent, and optional monospace fonts. The fields use a searchable combobox backed by Google Fonts' metadata.

Only the selected families are requested through a Google Fonts `<link>` at render time; no font files are bundled into the frontend. Leaving a font blank falls back to the system stack, and the accent font falls back to the body font.

Static builds bake the selected font links into the generated pages, so republish after changing them. If you add a Content Security Policy, allow `https://fonts.googleapis.com` in `style-src` and `https://fonts.gstatic.com` in `font-src`.

## Icons

The Icon widget uses a shared icon picker backed by [Iconify](https://icon-sets.iconify.design/) sets. Lucide and Simple Icons are installed out of the box.

To add another Iconify set, install `@iconify-json/<set>` in both `backend` and `frontend`, then register it in `ICON_SETS` in `backend/lib/util/icons.ts`. Astro Icon detects installed sets automatically.

## Media

- Local uploads work out of the box.
- Set the `APOS_S3_*` variables to use S3-compatible storage.
- Image widgets use the attachment helpers from `@apostrophecms/apostrophe-astro`.
- The Embed widget accepts iframe-based embed code from providers such as YouTube, Vimeo, Google Maps, Spotify, and Calendly. Scripts, event handlers, inline styles, and non-HTTPS URLs are stripped before the widget is saved. Script-based embeds such as X and Instagram are not supported.
- If you add a Content Security Policy, allow the iframe hosts you use in `frame-src`.

## Internationalisation

This starter ships with English only, but has locale wiring in place

To add a locale:

1. Add it to `locales` in `backend/app.ts`.
2. Add translation keys under `backend/modules/@apostrophecms/i18n/i18n/`.
3. Restart the backend and publish the translated versions of each page.

The language picker in the navbar appears automatically when more than one locale is available.

## Deployment

### Node SSR

```bash
yarn build
yarn serve
```

The backend listens on port `3000`; the frontend on `4321`. Put a reverse proxy in front of them and point `APOS_HOST` and `APOS_BASE_URL` at the public URLs.

### Static frontend

The static frontend should be your user facing & indexed site. It has the best core web vitals, since it's just static HTML

A static build fetches every page and asset from Apostrophe at build time, so the backend must be running and reachable at `APOS_HOST` first. Build and start it in one terminal:

```bash
yarn build-backend
yarn serve-backend
```

Then build the frontend in another terminal:

```bash
yarn build:static
```

If your content lives on a deployed backend, set `APOS_HOST` in `frontend/.env` (or the shell) to that URL instead of starting one locally. Deploy `frontend/dist/` to any static host.

### Cloudflare Workers

The worker frontend should be your admin editor.

`yarn build:worker` builds only the frontend, since Workers is a frontend deployment target. Deploy the Apostrophe backend separately and point `APOS_HOST` at its public URL.

```bash
yarn build:worker
cd frontend
yarn deploy
```

The `frontend/wrangler-static.jsonc` file is used for the static deploy path. Update its `name` before deploying.

### Publish webhook

The webhook workspace is also deployed as a worker. It's used as a manual or cron-based trigger to update the static frontend.

Set `APOS_WEBHOOK_URL` to a URL that should be notified after each publish. This is commonly a deploy hook that rebuilds the static frontend.

The optional `webhook/` Worker is a small proxy for a Cloudflare deploy hook:

```bash
cd webhook
cp .dev.vars.example .dev.vars
# set CLOUDFLARE_HOOK
yarn deploy
```

Then point `APOS_WEBHOOK_URL` at the deployed Worker URL.

## License

MIT
