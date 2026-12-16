# Users App 🛒 B2Bar Marketplace

A modern and responsive React application

## 🚀 Features

✅ List and view product details

✅ Create, edit, and browse listings

✅ Efficient data fetching with TanStack React Query

✅ State management with Redux Toolkit

✅ Modular, reusable component architecture

## 🧱 Technologies Used

⚛️ React + TypeScript

⚡️ Vite — for a fast and optimized development experience

🔥 TanStack React Query — for seamless async data fetching

🗄️ Redux Toolkit — for global state management

💻 HTML5, CSS3

🌐 Fetch API for REST requests

## 📦 Getting Started

```bash
git clone https://github.com/Lavka-Team/frontend.git
cd frontend
corepack enable   # once: provides the pnpm version of this project
pnpm install
pnpm run dev
```


## 🎭 Demo deployment

The same code runs as a **demo**: a visitor gets a ready-made buyer or seller
account in one click, with private fictional data that is deleted after a few
hours. The demo is a second deployment that talks to a demo backend
(`APP_ENV=demo`, see `docs/9-demo-mode.md` of the backend). A build without
`VITE_DEMO_MODE` is the normal site and contains no demo code.

**Stage 1 (test environment)** uses two Vercel projects built from the same
repository, branch `master`, with identical build settings (Vite preset, Node
22.x, default install and build commands, `vercel.json` unchanged). Only the
environment variables differ. They are baked into the bundle at build time, so
change them and redeploy. They are public: never put secrets in `VITE_*`.

| Variable | Project `b2bar` (platform) | Project `b2bar-demo` (demo) |
|---|---|---|
| `VITE_API_URL` | platform API, `<platform API host>/api` | demo API, `<demo API host>/api` |
| `VITE_DEMO_MODE` | not set | `true` |
| `VITE_SITE_DOMAIN` | optional, see "Changing the domain" | optional |
| `VITE_PLATFORM_URL` | not set | address of the platform site (links "Main platform" and "Open the real platform") |
| `VITE_DEMO_URL` | address of the demo site (footer link "Try the demo") | address of the demo site (host shown in the sketch on `/demo`) |

`VITE_PROD_URL` is the old name of `VITE_PLATFORM_URL` and still works. The
links are hidden when neither their variable nor `VITE_SITE_DOMAIN` is set. The demo build adds `noindex`
to the page and a `robots.txt` that disallows everything. Each backend must
allow its own site origin in its CORS settings (the demo backend:
`DEMO_ALLOWED_ORIGINS`), otherwise the browser blocks every request.

### Changing the domain

`src/config/site.ts` is the only place in the frontend that knows the domain.

| Address | Comes from `VITE_SITE_DOMAIN` | Override |
|---|---|---|
| support email (footer, texts, account screens) | `support@<domain>` | none |
| platform | `https://app.<domain>` | `VITE_PLATFORM_URL` |
| demo | `https://demo.<domain>` | `VITE_DEMO_URL` |
| landing ("About us") | `https://<domain>` | `VITE_LANDING_URL` |

Without `VITE_SITE_DOMAIN` the email and the legal texts use `b2bar.tech` and
no address is derived. Copy in `features/info/content` uses the tokens
`{{SUPPORT_EMAIL}}`, `{{SITE_DOMAIN}}`, `{{SITE_URL}}`, `{{PLATFORM_URL}}` and
`{{DEMO_URL}}`.

To move to another domain:

1. Frontend: set `VITE_SITE_DOMAIN` on both Vercel projects, remove or update
   the explicit `VITE_*_URL` variables, redeploy.
2. Backend: its site domain, CORS origins and sender addresses; check SPF, DKIM
   and DMARC for mail from the new domain.
3. DNS: `@` (landing), `app`, `demo`, the API hosts and the `support@` mailbox.
4. Check: verification email, support email links, footer, Privacy and Terms,
   links between the demo and the platform.

Where the demo code lives: `src/features/demo/**`. Shared files only reach it
through `isDemoMode` checks and lazy imports, so a production build drops it
(check: `grep -r "DEMO ENVIRONMENT" dist` is empty without `VITE_DEMO_MODE`).

Working on the demo UI without a demo backend: set `VITE_DEMO_MODE=true` and
`VITE_DEMO_MOCK=true` in `.env` and run `pnpm run dev`. A fake backend answers
the demo endpoints (dev server only; it is not part of any build). In the
browser console: `__demoMock.delay(15000)` (slow first response),
`__demoMock.fail('DEMO_CAPACITY_REACHED')` (next create fails),
`__demoMock.expire()` (the sandbox ends), `__demoMock.expiresIn(240000)`.

Checks of both builds: `pnpm run build` and `VITE_DEMO_MODE=true pnpm run build`.
