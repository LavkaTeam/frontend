# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

The git repository is this `frontend/` folder (`LavkaTeam/frontend`). The parent folder `LAVKA_FRONTEND/` is not a repo; it only holds an `AGENTS.md` that duplicates `.cursorrules`.

## Commands

The project uses **pnpm only** (version pinned in `packageManager` of `package.json`; `corepack enable` provides it). `npm install` is refused through `engines`, and there is no `package-lock.json`.

```bash
pnpm install
pnpm run dev          # Vite dev server on :3000 (opens the browser)
pnpm run build        # tsc -b && vite build
pnpm run lint         # eslint .
pnpm run test:unit    # vitest run
pnpm exec vitest run src/utils/error.test.ts     # a single test file
pnpm exec vitest run -t "part of a test name"    # a single test by name
```

CI (`.github/workflows/quality.yml`) runs `pnpm install --frozen-lockfile`, lint, test:unit and build on Node 22, so all four must pass. Commit `pnpm-lock.yaml` together with any dependency change.

Vitest runs in a `node` environment; page tests render with `renderToStaticMarkup` inside `MemoryRouter` (see `src/pages/__tests__/info.test.tsx`).

## Environment

Vite only exposes `VITE_*` variables, and they are baked into the bundle at build time (changing one needs a rebuild/redeploy; never put secrets in them). Shell variables override `.env`. See `.env.example`.

- `VITE_API_URL`: backend base URL, including `/api` (falls back to the Render URL in `src/shared/api/client.ts`).
- `VITE_SITE_DOMAIN`: the domain the support email and the platform, demo and landing addresses are derived from; `src/config/site.ts` is the only place that knows it (README, "Changing the domain"). Never hardcode the domain elsewhere.
- `VITE_DEMO_MODE=true`: builds the demo deployment (see below).
- `VITE_PLATFORM_URL` (old name `VITE_PROD_URL`), `VITE_DEMO_URL`: cross-links between the two deployments; they override the derived addresses.
- `VITE_DEMO_MOCK`, `VITE_DEMO_MOCK_DELAY`: fake demo backend, dev server only.

The local `.env` may enable demo mode; override it on the command line to run the normal site. The backend CORS allow-list is per origin and does not include `localhost`, so a local dev server talking to a deployed backend needs a proxy or an added origin.

## Architecture

**Stack:** React 19, Vite, React Router 7 (`react-router-dom`), Redux Toolkit, TanStack Query, React Hook Form + Zod. Path aliases are in `vite.config.ts` (`@` → `src`, plus `@components`, `@ui`, `@hooks`, `@utils`, `@types`, `@data`, `@images`, `@icons`).

**Styling:** the repo rules (`.cursorrules`, `AGENTS.md`) say to use Tailwind, but Tailwind is **not installed**. The code uses CSS Modules (`*.module.css`) with a global `src/index.css`. Follow the existing CSS Modules pattern. The other rules in `.cursorrules` do apply: Conventional Commits, PR template (What / Why / How to test), no `any`, arrow-function components, named exports at the end of the file, no inline styles.

**Layout of `src/`:**
- `pages/`: route-level components, each lazy-loaded in `router/router.tsx`.
- `features/<name>/`: larger domains with their own model, components and tests: `account` (buyer / seller / profile / orders), `admin`, `cart`, `catalog`, `checkout`, `demo`, `discover` (articles), `info` (FAQ, seller guide and rules, privacy, terms), `support` (the Support Center form at `/support`; messages are read in `features/admin/feedback`, contract in the backend `docs/10-support-feedback.md`). The texts of `discover` and `info` live in their `content/*.ts` files.
- `api/`: one file per backend area. All of them call `fetchData` from `api/fetchData.ts`, which re-exports the single HTTP client in `shared/api/client.ts`. No raw `fetch` in components.
- `store/`: Redux slices for cart, favorites, search history and viewing history, saved to `localStorage`. Server data goes through TanStack Query, not Redux.
- `components/` (feature-level) and `components/ui/` (atomic).

**API client (`shared/api/client.ts`):** attaches the access token, refreshes it once on 401, and emits `auth:change` / `auth:logout` window events that the UI listens to. Two extension points are empty in production and filled by the demo: `setUnauthorizedInterceptor` (judge a 401 before refresh) and `setErrorMessageResolver` in `utils/error.ts` (the single place for user-facing error texts).

**Demo mode (`src/features/demo/`, details in `docs/demo-mode.md`):** a separate deployment of the same codebase where a visitor enters a ready-made buyer or seller sandbox in one click. `isDemoMode` (`features/demo/config.ts`) is a build-time constant. Shared files reach demo code only through `isDemoMode ? lazy(() => import(...)) : null` or an `await import` behind the same check, so the production bundle contains no demo code. Keep it that way: never import from `features/demo` unconditionally in shared code. `main.tsx` awaits `initDemo()` before the first render. `localStorage.clear()` must not be called in demo code, because the tour flags live there.

Two Vercel projects deploy this repo: the platform (`b2bar`) and the demo (`b2bar-demo`, `VITE_DEMO_MODE=true`), with identical build settings; the README has the per-project variable table.

## Other docs

`docs/demo-mode.md` (demo design and status), `docs/swagger.json` (backend OpenAPI; read it, together with `.vscode/settings.json`, before writing API calls or response types), `docs/planning/`.
