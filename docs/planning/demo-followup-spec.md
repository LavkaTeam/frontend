# Demo mode: follow-up spec (fixes and finishing)

For the backend agent (part A) and the frontend agent (part B). Based on the two reports of 2026-11-26 (backend `docs/9-demo-mode.md`, frontend `demo-mode.md`). Where this spec and the code disagree, the code wins, but report the difference.

## Verdict

The architecture is sound: a build-time switch on the frontend, `APP_ENV=demo` plus a database-name guard on the backend, isolated sandboxes, a clean API contract (no mismatch found), production left untouched. Both sides are about 85% done. The demo is **not ready to show** because of 2 backend defects and 1 real frontend bug. Nothing needs a redesign.

Merge order: backend B1+B3 fixed -> backend PR#18 merged -> frontend F1+F2 fixed -> frontend PR#68 merged -> deploy.

---

## Part A: Backend

### A1 (High) Sandbox products have no photos (report B1)
- Cause: the image map is built with lower-case keys (`whiskey`), the lookup uses `t.subcategory()` (`WHISKEY`).
- Fix: normalize the key in ONE helper used on both sides (for example `key.toLowerCase(Locale.ROOT)`), not two separate fixes.
- Done when: a new sandbox has `mainImage` set on 30 of 30 seller products, and the same for shared-world products. Add a JUnit/IT test for this.
- Add a check to `scripts/demo-smoke.sh`: create a session, fetch the seller's products, fail if any has no `mainImage` or if the first image URL returns non-200. The current 50/50 smoke run could not catch this; it must.

### A2 (Medium) Seller has nothing to pay out (B3)
- `availableForPayout` is 0, so the "Request payout" step of "Things to try" cannot be done.
- Fix: adjust the seeded finances so a new seller sandbox has a clearly positive available balance (for example 300 to 1500 in the sandbox currency) after the 3 approved payouts and the 1 pending one, and still matches the real formulas (revenue minus 5% fee minus payouts). Add a test asserting `availableForPayout > 0`.

### A3 (Low) Company logos return 404 (B2)
- `DemoSeedKit` builds `/logos/demo-supplier-xxxx.svg` from a random slug. Use one of the existing logo files (choose by hash of the slug) or serve a generated placeholder. Test: every sandbox company logo URL returns 200.

### A4 (Low, check) Licence "View" returns 500 locally (B4)
- Cause is `DEMO_ASSET_BASE_URL=http://localhost:8081/...` while the container listens on 8080. Fix for local: in `docker-compose` set `DEMO_ASSET_BASE_URL` for the container to an address that works inside it (or serve the sample licence directly from the classpath without an HTTP round trip, which is better and also removes the dependency on the public URL in production). Prefer the classpath option.

### A5 (Medium) Phone numbers (part of P2)
- Seed buyer phones as `+380XXXXXXXXX` in valid format so that checkout works until the frontend accepts international numbers. Decide with part B (B4) which side fixes it; doing the backend side is cheap and safe.

### A6 (Low) Doc and safety notes
- Update `docs/9-demo-mode.md`: record B1 to B4 as fixed, and list that `DEMO_ADMIN_ENABLED` must stay `false` on the public demo (admin stats are not tenant-aware).
- Confirm in a test that `POST /api/demo/session` rate limit counts per real client IP behind the proxy (`X-Forwarded-For` trust is configured for the hosting provider). If it cannot be verified without the host, list it in the deployment checklist.

### Backend acceptance
Smoke script extended and green; all existing tests green; fresh sandbox: photos on all products, positive payout balance, logos load, licence "View" opens.

---

## Part B: Frontend

### B1 (Medium) Late request after token refresh fails (report F1)
- Cause: `judgeDemoUnauthorized` treats every replaced token as a dead sandbox.
- Fix: keep a sandbox generation counter, increased ONLY by `runDemoTransition` (create, switch, reset, exit) and when the expiry event fires. A 401 whose request was sent under an older generation is ignored. A 401 where the generation is unchanged but the token was replaced by an ordinary refresh is retried once with the new token (same as production).
- Add tests: (1) ordinary refresh while 2 requests are in flight, the late one is repeated and succeeds; (2) the same during a switch is ignored; (3) `DEMO_SESSION_EXPIRED` still opens the dialog without refresh.

### B2 (Low) Expired demo ends on `/login` (F2)
- In demo mode `ProtectedRoute` must redirect to `/demo` (not `/login`) when tokens are gone, and the "demo ended" dialog must still open. Also covers invalid tokens (spec 6.9 point 2). Test with unit logic where possible; verify live.

### B3 (Cosmetic) Skeletons stay behind the expired dialog (F3)
- After the dialog action, invalidate or refetch active queries (`queryClient.resetQueries` instead of `clear` where a page stays mounted). Low priority.

### B4 (Medium) Checkout rejects international phones (P2)
- `checkoutUtils.normalizePhone` and `checkoutSchema` rewrite non-`+380` numbers into garbage. Make them accept any valid E.164-looking number and not alter it. This is also a production bug, so mention it in the PR description as a general fix. Add tests.

### B5 (Low) Missing placeholder image (P1)
- Add `public/placeholder-bottle.png` (or change the path to an existing asset). Needed even after backend A1, for products without photos created by visitors.

### B6 (Medium for a portfolio demo) Mobile overflow at 360 px (P3)
- Page is 579 px wide on `/demo` and the account page; Wishlist, Cart and Exit are off screen. Acceptable "no worse than before" for the PR, but a demo shown on a phone will look broken. Fix the header at <=768 px (collapse icons or a burger menu) as a SEPARATE small PR, not inside #68. Acceptance: no horizontal scroll on `/`, `/demo`, `/products`, `/cart`, `/account` at 360 px.

### B7 (Low) Smaller items
- Share one lock and countdown across `useDemoSession` instances (module-level store) so a 429 countdown shows on every role button.
- Timed end uses the visitor's clock: store the offset between server time (response `Date` header on the `/demo/session` call) and the client clock and apply it, so a wrong clock does not end the demo early.
- Delete the unused `useIsDemoUser` (or use it) and add the upload-size note next to the logo upload.
- Remove the unused `.brand` CSS class if it is truly unused.

### Frontend acceptance
Lint, tests (73 plus new), both builds green; production `dist` grep still finds no demo text; live run against the fixed backend of the whole "Things to try" list for both roles with no step blocked; expired demo from `/account` ends on `/demo`.

---

## Part C: After both are merged (deployment checklist, not code)
1. Deploy the backend demo (one instance only). Create the Atlas Search index `product_search_index` on the demo database. This is the biggest untested area: locally the search used the regex fallback, never Atlas.
2. On a free Atlas M0 (512 MB) lower `DEMO_MAX_UPLOADS` to about 5 and `DEMO_TENANT_TTL_HOURS` to about 6.
3. Set secrets: different `JWT_SECRET_KEY`, `DEMO_IP_HASH_SALT`; no Brevo or Cloudinary keys; `DEMO_ADMIN_ENABLED=false`.
4. Create the second Vercel project (`VITE_DEMO_MODE=true`, `VITE_API_URL`, `VITE_PROD_URL`), add the domain to `DEMO_ALLOWED_ORIGINS`.
5. Test by hand on the real URLs: both roles, photos, search and suggestions, payout request, checkout, licence View, first click after idle (cold start 30 to 60 s, the "waking up" text must show), Safari and a real phone.
6. Not yet verified at all and worth one manual pass: order accept/ship flow, documents, fee payment, 429 and 503 screens, `DEMO_READ_ONLY` from the UI, the logo upload limit.

## Out of scope
The inbox/bell addendum (`demo-inbox-addendum.md`) stays for a later round; do not start it before the demo is deployed and checked.
