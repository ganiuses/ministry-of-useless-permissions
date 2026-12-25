# Designer Status — Done

- **Date:** 2026-12-23
- **Role:** Designer
- **Owned Files Edited:** `style.css`, `status/designer.md`
- **HTML / Contract Changes Requested:** None. All existing IDs, classes, and attributes from `CONTRACT.md` and `index.html` were used as-is.

## Design Direction
- **Aesthetic:** *Classified War-Room Dossier* — severe national security operations room paired with stark off-white classified paper files. Zero visual acknowledgment that the premise is absurd.
- **Colour Palette (strictly locked to brief):**
  - Black: `#050505`
  - Deep Navy: `#0B1526`
  - Alarm Red: `#A61B1B`
  - Gold: `#D4AF37`
  - Off-White: `#F2F2EE`
- **Typography:** `Rajdhani` from Google Fonts (weights 400, 500, 600, 700) loaded via `@import` in `style.css`, with `sans-serif` fallback. Tabular numerals (`font-variant-numeric: tabular-nums`) on case numbers, countdown, reference ID, and dates.

## What Changed in `style.css`
1. **Screen Visibility & Contract Rules**
   - `.screen { display: none; }` and `.screen.active { display: flex; flex-direction: column; }` so only the active screen renders.
   - `.hidden { display: none !important; }` keeps `#question-section` hidden until a request is selected.
2. **Dark Room Background & Ambient Red Sweep (No Photos)**
   - Layered pure-CSS radial/linear gradients (`#0B1526` fading into `#050505`) with faint architectural grid lines and edge vignette.
   - Slow fixed alarm-red light cone (`body::before`) sweeping across from the right on a calm `13s` cycle (no rapid flashing).
3. **Home Screen (`#screen-home`)**
   - Thin full-width top `#parody-strip` with `#A61B1B` top hairline.
   - Centred `#crest-wrap` / `#ministry-crest` inside a fine gold seal halo, with `#home-menu` plain-text department labels separated by thin vertical dividers beneath it.
   - Asymmetric two-column `#home-layout`: large left `#site-title` headline with `#A61B1B` bar accent, `#site-subtitle` paragraph, and solid gold `#btn-start` CTA.
   - Narrow right `#priority-cases` column styled as urgent classified case files with thin dividers, CSS-counter index tags (`01`–`04`), right-aligned chevrons, urgent red left bars by default, and a crisp gold edge + subtle wash on both `:hover` and `:focus-visible`.
4. **Home Entrance Choreography (≤ 1.5s)**
   - Crest arrives first (`0ms`–`420ms`), menu/headline/copy/CTA next (`200ms`–`880ms`), and Priority Cases panel + rows slide in last (`620ms`–`1420ms`), all completing inside 1.5 seconds.
5. **Form Screen (`#screen-form`)**
   - Off-white (`#F2F2EE`) classified paper file with ruled lines, alarm-red top border, and dark ink typography.
   - 2×2 `#request-grid` on desktop, stacked `.options-list`, high-contrast `.selected` state (deep navy fill, gold left edge, checkmark).
   - Readable disabled `#btn-submit` state until both selections are made.
6. **Queue Screen (`#screen-queue`)**
   - Tactical surveillance viewport (`#pigeon-stage`) with gold corner reticles, grid lines, and a slow vertical scanning line (`queue-scan`, `3.4s` infinite).
   - Gold tabular `#queue-countdown`, `#A61B1B` → `#D4AF37` `#queue-progress-bar`, and crisp `#queue-line` readout.
7. **Verdict Screen (`#screen-verdict`) & Stamps**
   - Off-white classified file with outcome-coded top edge (`#D4AF37` for `.approved`, `#A61B1B` for `.rejected`).
   - `.stamp` styled with rough worn rubber-stamp edges using a pure-CSS SVG speckle mask (`#0B1526` navy + gold frame for `.approved`; `#A61B1B` red ink for `.rejected`).
   - Fast `stamp-slam` drop animation (`0.38s`) paired with a single damped `screen-shake` on `#screen-verdict.active` synced to impact (`0.31s` delay, `0.26s`, 1 iteration).
8. **Certificate Screen (`#screen-certificate`)**
   - Off-white classified file framed with a solid `#D4AF37` gold border, inner engraved navy rule, and corner gold ticks.
   - Secondary `#btn-apply-again` button styled as a dignified dark-navy/gold outline button.
9. **Mobile (360px+) & Accessibility**
   - Single-column stacking below `820px` / `600px` (`#home-layout`, `#home-menu`, `#request-grid`, `.detail-row`).
   - `min-height: 48px–58px` tap targets across interactive buttons, clear `:focus-visible` outlines on both dark and light surfaces, `background-attachment: scroll` on mobile.
   - Full `@media (prefers-reduced-motion: reduce)` support freezing the sweeping light, entrance animations, queue scan line, pigeon motion, stamp slam, screen shake, and transitions.

## QA Follow-Up Fixes (from `status/tester.md`)
- **Styled `.cert-disclaimer` (`#cert-disclaimer`):** Added centered uppercase muted footnote styling (`rgba(11, 21, 38, 0.78)` on `#F2F2EE`, `border-top: 1px solid var(--ink-line)`, plus compact mobile sizing at `<= 600px`) to match the certificate card.
- **Tightened certificate height on desktop (`1280×800`):** Reduced vertical padding/margins on `#screen-certificate`, `.certificate`, `.cert-title`, `.certificate .detail-row`, `#cert-stamp`, `.certificate .cert-message`, and `#screen-certificate .screen-actions` so both `#certificate-card` and `#btn-apply-again` fit comfortably above the fold.
- **Strengthened `.stamp` distress mask:** Upgraded the inline SVG mask (`120×60` tile) with higher-opacity edge chips and varied speckles so the rough rubber-stamp edge reads clearly in Chromium while keeping stamp text sharp.
- **External font `@import`:** Kept Google Fonts `Rajdhani` with `sans-serif` fallback as noted in `status/tester.md`.

## How to Check It
1. **Desktop preview:** Open `index.html` in a browser (note: interactive navigation and verdict states require `messages.js` and `script.js` from Comedian/Engineer).
   - Confirm the home screen shows the thin parody strip, centred crest, plain-text menu row, large left headline + gold button, right Priority Cases column, and slow red light sweep from the right.
   - Hover and Tab through all four Priority Cases buttons and verify the gold left edge and chevron shift appear clearly.
   - Reload the page to watch the staggered crest → headline → Priority Cases entrance finish within 1.5 seconds.
2. **All 5 screens (DevTools preview before `script.js` is wired):**
   - Temporarily move class `active` onto `#screen-form` (and remove `hidden` from `#question-section`), `#screen-queue`, `#screen-verdict` (with `approved` or `rejected` on screen + stamp, and temporary text like `APPROVED` / `REJECTED`), and `#screen-certificate` (with `approved` or `rejected`).
   - On `#screen-verdict`, confirm the stamp slams down fast with a single screen shake and shows rough ink edges.
   - On `#screen-certificate`, confirm the off-white file displays the gold double border and corner ticks.
3. **360px phone check:** In browser DevTools device toolbar, set width to `360px` and confirm every screen stacks cleanly in one column with no horizontal scrolling, readable text, and comfortable tap targets.
4. **Reduced motion check:** Enable "Reduce motion" in OS settings or DevTools Rendering → `prefers-reduced-motion: reduce` and confirm the red light sweep, entrance sequence, queue scanner, stamp slam, and screen shake are all stopped.
