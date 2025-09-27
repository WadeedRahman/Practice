# Dashboard Responsive Refactor

## What Changed
- Added `AppLayoutProvider` context to manage the shared sidebar state across dashboard routes.
- Sidebar now supports an accessible mobile drawer with focus trapping, ESC support, and env-aware branding links.
- Dashboard header exposes a mobile menu trigger; card grids and content areas adopt mobile-first breakpoints (1->2->3->4).
- Learning modules screens consume the same layout state so the drawer behaves consistently across the suite.
- Charts, cards, and callouts now rely on fluid heights, responsive padding, and focus-visible styles; no fixed widths remain on the main route.

## How To Extend
1. Wrap any new authenticated dashboard route in the existing layout and call `const { openSidebar } = useAppLayout();` to attach the menu button.
2. Use Tailwind's mobile-first utilities (`sm:`, `md:`, `lg:`, `xl:`) with incremental column counts to keep grids in sync with the dashboard pattern.
3. Source outbound URLs from `src/lib/env.ts` helpers (`DASHBOARD_URL`, `LOGIN_URL`, etc.). Add new helpers there if additional domains are introduced.
4. When adding drawer content, ensure interactive targets remain >=44px tall and invoke `onNavigate` so the overlay closes on selection.

## Verification Checklist
- `npm run build` (requires local `VITE_*` Supabase env vars, plus `VITE_LOGIN_URL`/`VITE_DASHBOARD_URL`).
- Manual smoke test at <=375px and >=1440px: no horizontal scroll; drawer opens via menu button, ESC, and overlay click.
- Lighthouse mobile audit on `/dashboard`: target Perf >=85, Accessibility >=95. Save the HTML report or screenshot alongside the PR.
- Axe (browser extension or CLI) passes with no serious findings on the dashboard route.
- Keyboard-only navigation: menu button, drawer links, and primary actions capture focus with visible outlines and close as expected.
