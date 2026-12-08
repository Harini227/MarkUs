# MARKUS V27 — Website

A responsive React + Vite + TypeScript + Tailwind CSS frontend for MARKUS V27.

## Requirements
- Node.js 18+ (recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Included
- Welcome / intro screen with official MARKUS V27 logo and Enter Website transition
- Responsive homepage and shared mobile navigation
- Dedicated Events listing page at `/events`
- Exactly seven participant event cards, sourced from `src/data/events.ts`
- Seven individual event routes:
  - `/events/paper-presentation`
  - `/events/project-presentation`
  - `/events/ui-ux`
  - `/events/tech-riddle`
  - `/events/treasure-hunt`
  - `/events/bgm-puzzle`
  - `/events/fables-to-facts`
- Seven individual event detail pages with event-specific visual identities, breadcrumbs, verified coordinator assignments, and clearly marked unconfirmed event information
- Central per-event registration settings in `src/config/registration.ts` (all official form destinations remain blank)
- Coordinator and organisational responsibility sections on the homepage
- Official Kongu Engineering College and MARKUS V27 logo assets
- White-only page and section backgrounds with the approved six-colour accent palette

## Project structure
- `public/assets/` — supplied official logos
- `src/components/` — shared header and footer
- `src/data/events.ts` — participant event and coordinator data
- `src/config/registration.ts` — central registration URLs, availability, closing dates and official instructions
- `src/pages/` — welcome, homepage, events listing and existing event placeholders
- `src/styles/` — global design system and responsive styles

## Event content
The listing page uses neutral placeholder copy only: detailed event rules, prizes, fees, team sizes, timings and eligibility are not assumed. Add such information only after official confirmation.

## Branding
The website uses the supplied logo files as-is. Backgrounds remain pure white (`#FFFFFF`). Accent colours:
- Coral Red `#C74646`
- Midnight Navy `#172033`
- Deep Teal `#087E8B`
- Digital Purple `#9B5DE5`
- Warm Amber `#E9A23B`
- Slate `#536273`

No backend, admin dashboard or external form integration is included.

## Phase 4 event information
The official coordinator sheet is used for staff and student assignments. Rules, rounds, eligibility, team sizes, judging criteria and event-specific descriptions are not present in the supplied source and are marked as information to be confirmed. The event date displayed follows the current approved project brief: 11 January 2027 (Monday).

Registration destinations are managed per event in `src/config/registration.ts`. No official Google Form URL has been supplied or connected.

## Phase 3 verification status
Static source checks confirmed the seven participant event records, listing route, dynamic detail links, homepage return link, active navigation styling, white listing-page backgrounds and responsive grid rules. The changed TSX files passed TypeScript transpilation syntax checks.

A full `npm run build` and browser-based interaction/responsive test could not be completed in this environment because `npm install` did not finish within the available execution window. Run `npm install` followed by `npm run build` locally before deployment.


## Phase 4 verification status
Phase 4 adds a reusable individual event detail layout for all seven event routes. Build and runtime checks are recorded in the delivery message; coordinator assignments are transcribed from the supplied one-page official coordinator sheet. No Google Forms integration, backend or admin dashboard is included.


## Phase 5 — registration design
- Dedicated registration page at `/register`, linked from the shared header and homepage call-to-action.
- Seven participant event registration rows are generated from the shared `src/data/events.ts` data.
- Each event has its own registration settings in `src/config/registration.ts`: `formUrl`, `available`, `closingDate`, and `paymentInstructions`.
- All form URLs are intentionally blank and all events are unavailable until official destinations and availability are confirmed. No Google Forms, payments, payment gateway or backend are connected.
- To activate an event after receiving its official Google Form URL, update only that event's entry in `src/config/registration.ts`, set `formUrl` to the supplied URL, and set `available: true`. Add a closing date or payment instruction only when officially provided.
- MARKUS V27 logo is displayed using `public/assets/markus-v27-logo-transparent.png`. The original `markus-v27-logo.webp` is retained as the untouched source asset. The Kongu Engineering College logo remains unchanged.

## Phase 5 verification
- Static checks: registration route, shared navigation, homepage CTA, seven event registration records, seven disabled placeholder actions, blank form URLs, configuration fields and transparent logo references.
- `npm run build` could not be completed in this environment because dependencies are not installed and `npm install --no-audit --no-fund` timed out. Run `npm install` and `npm run build` locally before deployment. Browser-based interaction and responsive testing remain pending.

## Phase 6 — About page (review checkpoint)
- Added the dedicated About MARKUS V27 route at `/about` and highlighted About in the shared navigation when active.
- The page identifies MARKUS V27 as a one-day inter-department technical symposium organised by the Department of Computer Technology – PG at Kongu Engineering College, scheduled for 11 January 2027 (Monday).
- Added a department introduction area with an explicit editable confirmation note because no official department profile text was supplied.
- Added links to exactly seven participant event detail routes and a verified event-information summary.
- Preserved the transparent MARKUS V27 logo asset and the existing Kongu Engineering College logo asset without modifying either file.
- Coordinators and Contact pages are intentionally not included at this review checkpoint; they will be developed after the About page is approved, following the requested staged workflow.

### Phase 6 About-page checks
- Source-level route and navigation checks: performed.
- TSX syntax transpilation: see delivery notes.
- Production build and browser/responsive interaction tests: pending because dependency installation did not complete in this environment.

## Reference-inspired header and identity refinement
- Updated the shared header to follow the supplied reference composition: MARKUS V27 wordmark on the left, centered navigation, and a separate Register Now call-to-action on the right.
- Main navigation is limited to Home, About, Events and Contact. Registration remains a separate button.
- Added a slim event-information strip using only confirmed event details: MARKUS V27, 11 January 2027 (Monday), and Department of Computer Technology – PG.
- Added a three-part institutional identity row: Kongu Engineering College logo on the left, department identity centered, and the original MARKUS V27 logo on the right.
- Reused the original MARKUS V27 transparent PNG without altering its artwork. The original KEC WebP is retained; a separate 3× resampled and lightly sharpened PNG derivative is used for clearer display. This processing improves display scaling but does not recreate missing source detail.
- Applied the same three-part identity arrangement to the welcome screen. Removed the `ONE DAY TECHNICAL SYMPOSIUM` eyebrow from the homepage hero as previously requested.
- Preserved the existing white background and approved accent palette. No emoji characters were added.

### Header refinement verification
- Changed TSX files (`Header.tsx`, `Welcome.tsx`, `Home.tsx`) passed TypeScript `transpileModule` syntax checks.
- Source inspection confirms four main navigation items and a separate Register Now action.
- Full TypeScript project check, Vite production build, development-server run and browser-based desktop/mobile interaction tests were not completed: dependencies were absent, and `npm install --prefer-offline --no-audit --no-fund` timed out in this environment. Run `npm install` and `npm run build` locally before deployment.
