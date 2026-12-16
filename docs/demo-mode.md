# Demo mode (frontend)

A **demo deployment** of the frontend (`VITE_DEMO_MODE=true`) where a visitor enters a ready-made buyer or seller
account in one click, with private fictional data. It talks to the demo deployment of the backend
(`APP_ENV=demo`, backend `docs/9-demo-mode.md`). A build without `VITE_DEMO_MODE` is the normal site and contains no
demo screens or demo texts.

| | |
|---|---|
| Branch / PR | `feat/demo-mode` (from `master` `e60eca2`), [PR #68](https://github.com/LavkaTeam/frontend/pull/68): open, mergeable, CI green, **not merged** |
| Size | 12 commits: the 7 of the first round and 5 fixes of the follow-up round (2026-12-02, part B of the follow-up spec) |
| Mobile header | branch `fix/mobile-header`, **on hold: no PR, not to be merged** (responsive layout will be a separate task with a design); contents: `a86e624` plus a second commit for the cart, the brand strip and the categories button; see [Follow-up round](#follow-up-round-2026-12-02). The second commit was checked for overflow only on pages without live data (the cart rows and the checkout were not re-measured with a filled cart), and a header problem found on a screenshot is still open: at 360 px the logo wraps onto a row of its own above the icons |
| Specs | the frontend spec v1.0 and v1.1 (v1.1 has priority); kept outside the repository |
| Checked against | backend `feat/demo-mode` `9454e89` (smoke 79 of 79), running locally in Docker, on 2026-12-03 (first round: `37f86ad`, 2026-11-26) |

## Status in short

- **The core works against the real demo backend:** entering as either role, role switch, reset, exit, the end of a
  sandbox, catalog and text search, cart and checkout, PDF and XLSX downloads, product moderation, the upload limit.
- **The API contract matches.** No difference was found between the frontend types and what the backend returns.
- **The frontend defects of the first round are fixed** (F1, F2, F3, the checkout phone, the missing placeholder, the
  small items): see [Follow-up round](#follow-up-round-2026-12-02). They are pushed to `feat/demo-mode` (PR #68).
- **The backend defects of the first round are fixed** in `9454e89` (photos, payout balance, logos, licence, phones,
  faster simulator); see [Walkthrough of 2026-12-03](#walkthrough-of-2026-12-03). The whole "Things to try" list was
  run again in the browser for both roles.
- **Platform fees:** there is no fee step in the demo on purpose (the seller has no debt; the real payment exists only in
  the admin API). The seller's "Pay fees" button only shows a "contact support" toast.
- **Not done on purpose:** the inbox/bell addendum (spec: only after the demo is deployed and checked).

## Step 0 findings

What the repository already had, and what it meant for the demo.

| # | Area | Finding | Consequence |
|---|---|---|---|
| 1 | API client | `shared/api/client.ts` refreshes on 401 and emits `auth:logout` when that fails | A demo 401 has to be judged **before** the refresh |
| 2 | Session end | `useAuthSessionWatcher` sends the visitor to `/login` with a "session expired" toast | The demo needs its own branch |
| 3 | Logout | `useLogOutHandler` calls `localStorage.clear()` | Not reused: the tour flags live in `localStorage` |
| 4 | Local state | Cart, wishlist and viewing history are Redux slices saved to `localStorage` | All three must be cleared when the sandbox changes |
| 5 | Error texts | `utils/error.ts` is the single place for them | Demo texts plug in there through a resolver |
| 6 | Onboarding tour | Starts only for `NOT_VERIFIED`; demo accounts are always `VERIFIED` | `useAccountTour` also starts it for demo users |
| 7 | Account tabs | `ROLE_TABS` is read only by `AccountShell`; "Messages" is a placeholder | Filtered out in that one place |
| 8 | Confirm dialog | `ConfirmModal` closes on a backdrop click and has two buttons | Used for reset only; the "demo ended" dialog is separate |
| 9 | Tests | vitest in a `node` environment, no jsdom or testing-library | Logic tests with `vi.stubGlobal`; no new dependencies |
| 10 | Mobile layout | The header and several pages already overflow at 360 px | The criterion is "no worse than without the demo" |

## Approach

- **A build-time switch.** `isDemoMode` is a constant. Shared files reach demo code only through
  `isDemoMode ? lazy(() => import(...)) : null` or an `await import` behind the same check, so the bundler drops it.
- **One folder.** All demo code is in `src/features/demo/**`.
- **Two neutral extension points in shared code** that are empty in production:
  `setUnauthorizedInterceptor` (API client) and `setErrorMessageResolver` (error texts). `initDemo()` fills them before
  the first render.

## Configuration

| Variable | Demo | Production | Meaning |
|---|---|---|---|
| `VITE_API_URL` | `https://api.demo.b2bar.tech/api` | the production API | |
| `VITE_DEMO_MODE` | `true` | not set | switches demo mode on |
| `VITE_SITE_DOMAIN` | optional | optional | the domain the addresses below are derived from, see "Changing the domain" in the README |
| `VITE_PLATFORM_URL` | not set | not set | address of the real platform for the links in the demo (banner, menu, landing, footer); `https://app.<domain>` if unset, hidden without a domain. `VITE_PROD_URL` is the old name and still works |
| `VITE_DEMO_URL` | optional | optional | `https://demo.<domain>` if unset; in production: the "Try the demo" link in the footer; in the demo: the host shown in the browser sketch on `/demo` (the current host if unset) |
| `VITE_DEMO_MOCK` | dev server only | not set | fake backend for UI work |
| `VITE_DEMO_MOCK_DELAY` | dev server only | not set | delay of the fake backend, ms |

The demo build also gets `<meta name="robots" content="noindex, nofollow">` and a `robots.txt` that disallows
everything (Vite plugin `demoNoIndex`). At runtime the tab title is kept prefixed with `[DEMO] `.

## What the visitor sees

| Place | Demo behaviour |
|---|---|
| Every page | Banner above the header, sticky together with it (the header and the other sticky blocks take its height from the `--demo-banner-height` CSS variable). Signed in: role, time left (highlighted under 10 minutes), **Menu**. Anonymous: "Try the demo". At 768 px and below it is one line: `DEMO · time · Menu` |
| Header | `DEMO` badge next to the logo (hidden at 768 px and below). "Account" as in production (it leads to `/demo` without a sandbox). Logout becomes **Exit** and ends the sandbox |
| Home | A white banner for visitors without a sandbox: Buyer and Seller buttons, a link to `/demo` and a sketch of the seller analytics |
| `/demo` | A Buyer / Seller switch with a sketch of the matching account screen (the host comes from `VITE_DEMO_URL`), six tiles of what to try, the path of one order, three notes on the sandbox (private, reset, lifetime from `/demo/info`). With a sandbox: "Continue to my account" and "Start fresh" (a reset) |
| `/login` | Redirects to `/demo` (the state is kept, so the visitor returns to the page that asked for a login) |
| `/register`, `/forgot-password`, `/reset-password`, `/verify-email` | Redirect to `/demo` |
| Menu | Switch view, Reset (with confirmation), Things to try, Exit, current view |
| Things to try | A side panel with steps for the current role; the buyer is told the name of the paired supplier |
| Account | "Messages" tab hidden; the onboarding tour starts once per sandbox user |
| Profile | "Edit password" replaced by a note; upload size note on the licence card |
| `/admin` (signed in) | "The admin panel is not part of the demo." |
| Footer | "This is a demo version of the B2Bar platform with fictional data." and a link to the real platform, the last line of the footer |
| Sandbox ended | A dialog that does not close on Escape or a backdrop click: Explore as Buyer, Explore as Seller, Back to catalog |
| 5 minutes left | One warning toast per sandbox |

All demo texts are in `model/demoCopy.ts`.

## API usage

| Call | Used by | Notes |
|---|---|---|
| `GET /demo/info` | lifetime and upload limit texts | no token (`skipAuth`), cached for the page lifetime; falls back to 24 h |
| `POST /demo/session` | role cards, expired dialog | no token (`skipAuth`) |
| `GET /demo/me` | buyer's "Things to try" | only when the panel is open |
| `POST /demo/switch-role` | menu | |
| `POST /demo/reset` | menu, "Start fresh" | sends the role |
| `DELETE /demo/session` | exit | best effort, before the tokens are dropped |

`UserResponse` gained `demo?` and `demoExpiresAt?`. The whole contract is typed in `features/demo/types.ts`.

| Code | Text shown | Extra behaviour |
|---|---|---|
| `DEMO_SESSION_EXPIRED` (401) | "Your demo has ended. Start a new one to keep exploring." | opens the dialog, no refresh |
| `DEMO_READ_ONLY` (403) | "This action is disabled in the demo." | |
| `DEMO_LIMIT_REACHED` (409) | "Demo limit reached: {limit} (max {max})."; upload bytes are shown in MB | |
| `DEMO_CAPACITY_REACHED` (503) | up to 60 s: "starting up"; longer: "busy" | countdown on the button |
| `TOO_MANY_REQUESTS` (429) | the existing text | countdown from `Retry-After` |

Create and reset are never retried automatically (`retry: false`): they share a per-IP limit. A `ref` lock stops a
double click, because the busy state renders too late for the second click. After 8 s a "Waking up the demo server"
text appears.

## Session lifecycle

`finishDemoSession(response, mode)`, in this order:

1. save the new tokens;
2. save the expiry in `sessionStorage` (so the banner renders before the user loads) and close the expired dialog;
3. clear the query cache; for **switch** and **reset** also the cart, wishlist and viewing history;
4. reload the user;
5. for **create** only, merge the guest cart, as after a login.

Then the app opens `/account`, on its first tab (create from `/login` returns to the page that asked for a login).

**Exit:** `DELETE /demo/session` (errors ignored) → drop tokens and expiry → clear client state → `/demo`.
`localStorage.clear()` is never called.

### What a 401 means

Old tokens die the moment a sandbox is switched, reset or ended, so requests still in flight get 401 during a normal
action. The interceptor decides:

| Case | Decision |
|---|---|
| A switch, reset, exit or create is running (`runDemoTransition`) | ignore: no refresh, no dialog, no logout |
| The request was sent with the token of a sandbox that already ended (the set of retired tokens) | ignore |
| `code: DEMO_SESSION_EXPIRED`, also from `/auth/refresh` | announce `demo:expired`, no refresh |
| Anything else | the normal flow: refresh, then `auth:logout` → the demo entrance |

`DemoRuntime` (mounted once in the layout) handles `demo:expired`: it drops the tokens **first**, clears client state
and opens the dialog. It also checks the client clock once a minute for the end and the 5-minute warning.

### Isolation in the browser

The backend isolates the data. The frontend only has to forget the previous user: query cache, cart, wishlist, viewing
history and the saved expiry. Kept on purpose: tour flags (keyed by user id, and every sandbox has new ids) and the
last used payment method.

## Changes in shared code

| File | Change | Effect in production |
|---|---|---|
| `shared/api/client.ts` | `skipAuth` option; `setUnauthorizedInterceptor`; refresh now also requires that the failed request carried a token | No interceptor, so the old flow (unit-tested). One narrow difference: a request sent **without** a token is no longer refreshed and repeated, even if a token appeared while it was in flight |
| `utils/error.ts` | `setErrorMessageResolver` | none |
| `main.tsx` | async `bootstrap`; `initDemo()` before render | renders as before |
| `pages/Login.tsx` | split into `Login` and `PasswordLogin` | none |
| `router/router.tsx` | `/demo` route; four auth routes redirect in the demo | none |
| `Layout.tsx`, `Header.tsx`, `Footer.tsx`, `Home.tsx` | lazy demo parts | none (an unused `.brand` CSS class; the optional `VITE_DEMO_URL` link) |
| `hooks/useAuthSessionWatcher.ts` | demo goes to `/demo` without the toast | none |
| `router/ProtectedRoute.tsx` | redirects to `/demo` instead of `/login` in the demo build | none (the constant folds away) |
| `AccountProfileForm.tsx` | lazy upload note next to the logo upload | none |
| `checkoutUtils.ts`, `checkoutSchema.ts`, `CheckoutDeliveryCard.tsx` | international phone numbers (a general fix, **also changes production**) | a number outside Ukraine is kept instead of being rewritten |
| `SellerProductItem.tsx`, `public/images/placeholder-bottle.svg` | the placeholder path (a general fix, **also changes production**) | the image now exists |
| `AccountShell.tsx`, `useAccountTour.ts`, `PersonalDetailsSection.tsx`, `CompanyDetailsSection.tsx`, `AccessDenied.tsx` | restrictions and hints | none |
| `types/apiError.d.ts`, `types/user.d.ts`, `vite-env.d.ts` | types | none |
| `vite.config.ts` | `demoNoIndex` plugin, added only to demo builds | none |
| `.env.example`, `README.md` | documented variables and deployment | none |

## File map (`src/features/demo`)

| Path | Contents |
|---|---|
| `config.ts`, `types.ts`, `api.ts`, `init.ts` | switch, contract, calls, start-up (interceptor, error texts, title) |
| `mock.ts` | fake backend, dev server only |
| `model/` | `demoAuthInterceptor`, `demoTransition`, `demoEvents`, `finishDemoSession`, `demoClientState`, `demoErrors`, `demoCopy`, `demoSchemas` (used by tests only), `demoExpiryStorage`, `demoExpiryStore`, `formatTimeLeft`, `demoSessionLock`, `demoCooldown`, `demoClock` |
| `hooks/` | `useDemoSession`, `useDemoStatus`, `useDemoInfo`, `usePresence` |
| `components/` | `DemoBanner`, `DemoBadge`, `DemoMenu`, `DemoGuide`, `DemoHomeCta`, `DemoRolePicker` (with `DemoPreview`), `DemoExplore`, `DemoOrderFlow`, `DemoReveal`, `DemoIcon`, `DemoExpiredModal`, `DemoRuntime`, `DemoLogout`, `DemoFooterNote`, `DemoHint` (password, upload, admin) |
| `pages/` | `DemoLanding` |

## Spec compliance

### Acceptance criteria (spec v1.1, section 11)

| # | Criterion | Result |
|---|---|---|
| 1 | Without `VITE_DEMO_MODE` the site is unchanged and has no demo code | **Met** for demo screens and texts (build grep). See the narrow client difference above |
| 2 | Banner everywhere, `/demo` works, role buttons open the account | **Met** (live) |
| 3 | Switch, reset with confirmation, exit; nothing leaks between sessions | **Met** (live: switch four times in a row, reset, exit; client clearing is unit-tested) |
| 4 | Timer, warning, expired dialog; no redirect to `/login` | **Met** after the follow-up fix (F2): dialog and `/demo` redirect verified live; the timer end and the warning only with the fake backend |
| 5 | Registration, password login, recovery and change unavailable | **Met** (live) |
| 6 | New error codes have clear messages | **Met** in unit tests; live only for expired and upload limit |
| 7 | "Messages" tabs hidden | **Met** |
| 8 | At 360 px the banner adds no overflow | **Met**: the page is 579 px wide on `/demo` and the account page; the overflowing parts are the existing header and layout |
| 9 | `noindex`, `[DEMO]` title, `robots.txt` | **Met** |
| 10 | lint, tests and both builds green; README covers deployment | **Met** |

### Other requirements not fully followed

| Spec | Gap |
|---|---|
| 6.1 | No `features/demo/index.ts`; `useDemoExpiry` was built as the `DemoRuntime` component |
| 6.5 | "Things to try" is only in the menu; there is no separate link in the banner (6.8 allows the menu) |

The other gaps of the first round (unused `useIsDemoUser`, the upload note only on the licence, invalid tokens ending at
`/login`) were closed in the follow-up round.

## Deviations from the specification (deliberate)

- Instead of clearing the tokens before `POST /demo/session`, the call is sent with `skipAuth`. A failed attempt then
  does not sign the visitor out.
- The client has a generic interceptor and error resolver, not demo conditions inside it.
- Besides the transition flag, the token of a sandbox that ended is remembered, so a 401 that arrives after the
  transition is ignored too (a set of retired tokens instead of the generation counter of the follow-up spec).
- Narrow screens: "Try demo" replaces "Account", the badge is hidden and the button label is "Exit", so the header does
  not grow.
- The viewing history is cleared too, not only cart and wishlist.
- "Back to catalog" in the dialog opens `/products`.
- The fake backend wraps `fetch` instead of replacing `api.ts`, so the real client, its 401 handling and the error
  parsing run during UI work. It keeps its state in `sessionStorage`.
- Tests cover logic, not rendering (no jsdom).
- PR #64 (static pages) is not in this branch; whichever merges second may need a footer merge.

## Verification

### Automated (run on 2026-11-26)

| Check | Result |
|---|---|
| `pnpm run lint` | pass |
| `pnpm run test:unit` | first round: 73 of 73 (`master` has 48, so 25 were new; an earlier report said 20). After the follow-up round: **94 of 94, 15 files** |
| production build | pass; 0 files in `dist` contain "DEMO ENVIRONMENT", "Explore as", "Things to try", "DEMO_SESSION_EXPIRED", "sandbox", "/demo/session" or the fake backend markers; no demo-named assets, no `robots.txt`, no `noindex` |
| demo build | pass; the demo texts, `robots.txt` and `noindex` are there; the fake backend is not |
| CI on PR #68 | `verify` and Vercel pass |
| backend `scripts/demo-smoke.sh http://localhost:8081` | PASS 50, FAIL 0 (checks the backend, not this UI) |

New tests: `demoAuthInterceptor` 8 (including the production path without an interceptor, and `skipAuth`),
`demoErrors` 6, `finishDemoSession` 4, `formatTimeLeft` 4, `demoSchemas` 3. When the transition and replaced-token
checks were removed during development, two tests failed. The follow-up round added tests for F1 (checked by mutation: the old rule fails the
"repeats a late request" test, and a transition that does not retire the token fails the "late 401 before a switch" test), the
checkout phone and the server clock.

### Live, against the local demo backend

Headless Chromium, dev server on port 3100, no fake backend.

| Scenario | Result |
|---|---|
| Anonymous home and catalog, `[DEMO]` title | pass, no API errors |
| Double click on "Explore as Seller" | one `POST /demo/session` |
| Create from the home cards | opens the buyer account |
| Seller tabs: orders, products, finances, analytics, profile | load without API errors; images: see B1, B2, P1 |
| Buyer orders, profile, cart, wishlist | pass |
| Suggestions and text search | requests succeed (regex fallback, **not** Atlas Search) |
| "Things to try" for the buyer | shows the paired supplier |
| Switch four times, reset, exit | no false "demo ended"; new data after switch and reset; exit sends `DELETE` (204) |
| Switch from `/products`, `/`, `/cart` | lands in the account with the other role |
| Sandbox ended on the server: next click, reload, slow `DemoRuntime` chunk (5 s and 25 s), home | dialog opens, tokens removed (F2, F3) |
| "Back to catalog" while on page 2 of the catalog | catalog reloads normally |
| Broken access token, valid refresh token | refreshed silently |
| Both tokens invalid | signed out; after the follow-up fix it ends at `/demo` (before: `/login`) |
| Auth routes | redirect to `/demo`; no password fields |
| Checkout | `POST /orders` 201, two supplier orders |
| Order PDF and XLSX report | downloaded |
| Edit a product (after uploading a photo) | under review, then active (checked after 85 s) |
| 3.6 MB product photo | accepted: the image editor re-encodes it before upload |
| 3.6 MB licence file | 409, "Demo limit reached: upload size (max 2 MB)." |
| Licence "View" | 500 (B4) |
| 360 px | banner fits in one line (42 px high) |

### Not verified

- **With the real backend:** accepting and shipping an order, generating further documents, paying fees or the unpaid
  batch, the payout (blocked by B3), the limits for products, orders and cart items, `429`, `503`, a UI path to
  `DEMO_READ_ONLY`, the logo upload limit.
- **Only with the fake backend:** the 5-minute warning, the end by the client timer, the "Waking up" text.
- **Not at all:** a real deployment (HTTPS, CORS, cold start), Atlas Search, Safari, Firefox, a physical phone.

## Defects found

### Frontend defects

All fixed in the follow-up round, committed on `feat/demo-mode`.

| ID | Problem | Fix |
|---|---|---|
| **F1** | After the hourly token refresh a late request failed instead of being repeated | Only tokens of sandboxes that ended (switch, reset, exit, expiry) are ignored. A token replaced by an ordinary refresh follows the normal flow. Tests added |
| **F2** | An ended demo or invalid tokens left the URL at `/login` | `ProtectedRoute` sends to `/demo` in the demo build; `/demo` returns to the page that asked after a sandbox is started. Checked live |
| **F3** | Loaders behind the "demo ended" dialog never finished | The queries are reset instead of cleared (leaving the demo still clears them). Checked live |

Notes from the work:

- A first version of the F1 fix retired the token inside the 401 handler. That broke the dialog on a page load: its
  listener is a lazy chunk and can miss the first event, and every later 401 was then ignored. The token is now
  retired by the listener once it has shown the dialog (a unit test keeps the handler announcing until then).
- The spec asked for a generation counter; a set of retired tokens is used instead, because the client can only tell which
  token a request carried, not when it was sent.

### Backend defects

For the backend repository; the frontend cannot fix them. **State on 2026-12-03 (backend `9454e89`): B1 to B4 are fixed** (every sandbox product has a photo, `availableForPayout` is positive, logos return 200, the licence "View" returns 200). The table is the record of what was found.

| ID | Severity | Problem | Cause / evidence |
|---|---|---|---|
| **B1** | **High** | Sandbox products have no photos (240 of 240 in the local database). The edit form requires a photo, so a seeded product cannot be saved until the visitor uploads one | `DemoSharedWorld.load` builds the image map with lower-case keys from `publicId` (`whiskey`); `DemoTenantFactory` looks up `t.subcategory()` (`WHISKEY`). Use one case on both sides and test that sandbox products have a `mainImage` |
| **B2** | Low | The logos of sandbox companies return 404 | `DemoSeedKit` builds `/logos/demo-supplier-xxxx.svg` from a random slug; only shared-world logos exist as files |
| **B3** | Medium | `availableForPayout` is 0 in new sandboxes (3 of 3 checked through the API), so "Request payout" is disabled and that demo step cannot be done | Seeded finances leave no positive balance |
| **B4** | Low, seen locally | `GET /user/me/documents/license` returns 500 | The server downloads the file from `DEMO_ASSET_BASE_URL` (`http://localhost:8081/...`), but inside the container it listens on 8080: connection refused. Probably fine on a public domain; check after deployment |

### Existing frontend problems that the demo makes visible

These come from code that is also on `master`.

| ID | Problem | State |
|---|---|---|
| P1 | `SellerProductItem` pointed at `/placeholder-bottle.png`, which did not exist | **Fixed** here: `public/images/placeholder-bottle.svg`. This is a general fix, mention it in the PR |
| P2 | Checkout rewrote any number that is not `+380…` into a made-up one | **Fixed** here (`normalizePhone`, `checkoutSchema`): the number is kept as typed and validated with the backend's rule (`+`, 10 to 15 digits). General fix, mention it in the PR. The backend now also seeds `+380` numbers in the sandbox I tested |
| P3 | Pages wider than a 360 px screen; Wishlist, Cart and Exit off screen | **Fixed in a separate branch** (`fix/mobile-header`), see below |

## Walkthrough of 2026-12-03

Backend `9454e89` in Docker, frontend `feat/demo-mode` in a headless browser. Every step through the interface unless noted.

| Role | Step | Result |
|---|---|---|
| Seller | Accept and ship an order with a tracking number | pass |
| Seller | Generate Invoice and Delivery Note, download the PDF | pass (the delivery note is also created when the order ships) |
| Seller | Finances: balance, request a payout | pass; approved after 63 s (guide: 60 to 70 s) |
| Seller | Analytics | pass |
| Seller | Edit a product | pass without uploading a photo; approved after 18 s (guide: 10 to 20 s) |
| Seller | Switch to Buyer | pass |
| Buyer | Add products of two suppliers to the cart | pass |
| Buyer | Checkout with invoice and with online card payment | pass |
| Buyer | Pay the unpaid card batch with the demo payment | pass |
| Buyer | Orders in all statuses, order document, XLSX report | pass |
| Buyer | Order from the paired supplier, switch to Seller, see it there | pass |
| Buyer | Orders to shared suppliers move by themselves | measured on the previous build (about 2, 5 and 10 minutes); the backend document keeps those values, not re-measured |

Changes made after it: the guide now says "60 to 70 seconds" for the payout and "10 to 20 seconds" for the product review.

Found, then **fixed on 2026-12-03** (separate commits in PR #68):

- The product editor showed the main photo twice and logged React's "two children with the same key": the list was built as
  `[product.mainImage, ...product.images]` and the demo data lists the main photo in `images` too. Photos are now
  de-duplicated by id in `useSellerProductEditor.ts` (code that is also on `master`, so this is a general fix; mention it in the PR).
- After "Switch to Buyer" from the seller's products page one `GET /products/seller/me` was answered `403`: the reset of the
  queries refetched the old page with the buyer's token. Switch and reset clear the queries again; a new sandbox and the end
  of a sandbox still reset them (the page behind the dialog has to load again). Checked live: no 403 after a switch or a reset
  from the products page, and a switch on the orders page still shows the buyer's data.

Not a defect:

- A delivered invoice or cash-on-delivery order stays "Awaiting payment" until the seller presses "Complete": this is how
  the backend works (confirmed in its document), not a defect.

## Follow-up round (2026-12-02)

Part B of the follow-up spec.

| Spec item | Result |
|---|---|
| B1 late request after refresh | Fixed, tests added |
| B2 `/login` after the end | Fixed, live |
| B3 skeletons behind the dialog | Fixed, live |
| B4 international phones | Fixed, tests added, live (a UK number is kept and the order is created) |
| B5 missing placeholder | Fixed (SVG instead of a PNG) |
| B6 mobile header | Done on `fix/mobile-header`, not in #68 as the spec says |
| B7 shared lock and wait | Done: one lock and one countdown for every instance of `useDemoSession`; live with a faked 429: the dialog and the page cards show the same "Try again in Ns" and only one request is sent |
| B7 server clock | Done: the offset is taken from `demo.createdAt` of a created or reset sandbox and kept in `localStorage`. The `Date` header from the spec cannot be read across origins unless the backend exposes it. Live with a clock 3 hours ahead: the banner shows 23h 59m instead of 21h. A new browser profile without a stored offset still uses its own clock until the next sandbox is created |
| B7 `useIsDemoUser`, logo note | Hook deleted; the upload size note is also shown next to the logo upload |
| B7 `.brand` class | Kept: it is used by the header in the demo build |

Live checks after the fixes (real demo backend): switch three times in a row, reset and exit with no API errors; the
ended sandbox on `/`, `/products`, `/cart` and the account ends with the dialog; a slow lazy chunk (12 s) still shows the dialog;
invalid tokens end at `/demo` and return to the page that asked after a new sandbox. Lint, 94 tests and both builds
are green; the production build still contains none of the demo texts.

### Mobile header (`fix/mobile-header`, one commit from `master`)

CSS only, inside `max-width: 768px` media rules, except `min-width: 0; max-width: 100%` on the page content (without it the
page stretched to its widest child). Header: logo and icons on one row, search below, icon labels kept for screen readers.
Also fixed because they widened the page: the brand strip (scrolls in its own row, no longer sticky), footer, catalog
header and filters (the filters go above the products), product and discover cards, pagination, account sidebar.

Measured with a headless browser, as a visitor and as a signed-in seller:

| Width | `/`, `/products`, `/cart`, `/favorites`, `/login`, `/account` (5 tabs) |
|---|---|
| 360 | page width 360 on every one (before: 579 to 1136 depending on the page) |
| 414, 768, 1440 | no horizontal overflow |
| 320, 1024, 1280 | **still overflow** on some pages (354 at 320 px; 1136 on `/` at 1024; 1331 on the seller products table at 1024 and 1280). Not compared with `master` because git was too slow here, so I cannot say which of these existed before. Outside the 360 px target of the spec |

Not checked: the pages with the header on a real phone, and the order details, checkout, product and admin pages. The brand
strip scrolls but shows no hint that it does. Full mobile filters (a drawer) were not attempted.

If #68 and this branch are both merged, `Header.module.css` is touched by both (a new `.brand` rule against a media block at the
end); a conflict, if any, is trivial.

## Running locally

Backend (in the backend repository; needs Docker only):

```bash
docker compose --profile demo up --build lavka-demo
```

Frontend (in this repository):

```bash
VITE_DEMO_MODE=true VITE_API_URL=http://localhost:8081/api pnpm exec vite --port 3100 --strictPort
```

Open `http://localhost:3100`. The backend allows origins on ports 3000 and 3100. The normal site runs beside it with
`pnpm exec vite --port 3000` and the `.env` value `VITE_API_URL=http://localhost:8080/api`.

Without a backend, add `VITE_DEMO_MOCK=true`. In the browser console: `__demoMock.delay(15000)`,
`__demoMock.fail('DEMO_CAPACITY_REACHED')`, `__demoMock.expire()`, `__demoMock.expiresIn(240000)`.
The fake backend answers only the demo and session calls; other signed-in calls get 404.

## Deployment (demo)

Stage 1 runs two Vercel projects from the same repository (`LavkaTeam/frontend`, branch `master`) with identical build
settings: Vite preset, Node 22.x, default install and build commands, `vercel.json` unchanged. Only the variables differ
(they are built into the bundle, so a change needs a redeploy; never put secrets in `VITE_*`):

| Variable | Project `b2bar` (platform) | Project `b2bar-demo` (demo) |
|---|---|---|
| `VITE_API_URL` | platform API + `/api` | demo API + `/api` |
| `VITE_DEMO_MODE` | not set | `true` |
| `VITE_SITE_DOMAIN` | optional | optional |
| `VITE_PLATFORM_URL` | not set | the platform site |
| `VITE_DEMO_URL` | the demo site | the demo site |

Order:

1. Deploy the demo backend first (its document, section "Deployment (demo)"), including the Atlas Search index.
2. Create the second Vercel project, connect the same repository and `master`, copy the build settings of the platform
   project, set the variables above, deploy.
3. Put the demo site origin in the demo backend's `DEMO_ALLOWED_ORIGINS` (and the platform site origin in the platform
   backend's CORS settings).
4. Check on the live addresses: banner and `[DEMO]` title; `/robots.txt` and the `noindex` tag; both roles; product
   photos; text search; licence "View"; the first click after the server has been idle ("waking up" text); no CORS errors
   in the console of either site. On the platform: no demo text in the JS, the footer link "Try the demo", sign-in,
   catalogue, search.

## Adding a new demo restriction

1. Put the component or logic in `features/demo`, and its text in `model/demoCopy.ts`.
2. In the shared file, load it with `isDemoMode ? lazy(() => import(...)) : null` inside `Suspense`. Do not import a
   demo module statically, except `config.ts`.
3. For a new error code, add it to `types/apiError.d.ts` and `model/demoErrors.ts`, with a test.
4. If a new piece of client state belongs to a user, clear it in `model/demoClientState.ts`.
5. Run both builds and search the production `dist` for the new text.

## Recommended order of next steps

1. **Backend: B1**, then B3, B2, B4 (the follow-up spec, part A). They block the demo's own walkthrough.
2. Review and push `feat/demo-mode` (5 new commits) and decide whether to open the mobile-header PR from `fix/mobile-header`.
3. Run the whole "Things to try" list for both roles against the fixed backend, as the follow-up spec requires.
4. Deploy (part C of the follow-up spec), check Atlas Search, then go through "Not verified".

## Known limitations

- The demo needs its own deployment; one build cannot serve both modes.
- No component or end-to-end tests are committed; the live checks above were run with temporary scripts.
- The sandbox lifetime shown before `/demo/info` answers, or if it fails, is the default of 24 hours.
- Lists do not refresh by themselves: the backend simulator's changes appear after a reload, as "Things to try" says.
