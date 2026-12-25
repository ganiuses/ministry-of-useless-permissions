# CONTRACT.md — The Ministry of Useless Permissions

This is the single source of truth for all agents working on **The Ministry of Useless Permissions**.
Project rules: pure HTML, CSS, and JavaScript only. No libraries, no database, no login, and no typed input.

---

## 1. File Ownership

Each agent edits **only** their own file(s). Do not rename IDs, classes, or data variable names without updating this contract.

| Agent | Owns | Notes |
| :--- | :--- | :--- |
| **Architect** | `index.html` *(plus `CONTRACT.md` and `status/architect.md`)* | Structure of all 5 screens and script/style load order (`style.css` → `messages.js` → `script.js`). |
| **Designer** | `style.css` | Layout, colors, typography, pigeon queue animation, verdict stamps, and certificate styling. |
| **Comedian** | `messages.js` | All parody text, request labels, multiple-choice questions, verdict messages, queue lines, and nicknames. |
| **Engineer** | `script.js` | Click handlers, screen switching, 10-second timer, verdict selection, DOM text updates, and reset logic. |

---

## 2. How Screens Are Shown

All 5 screens exist inside `index.html` at the same time as `<section class="screen" id="screen-...">`.

- **Only the single `.screen` that also has class `active` is visible.**
- All other `.screen` elements must be hidden by `style.css` (for example: `.screen { display: none; }` and `.screen.active { display: block; }`).
- In the initial HTML, only `#screen-home` has the `active` class.
- Flow order: `#screen-home` → `#screen-form` → `#screen-queue` (10 seconds) → `#screen-verdict` → `#screen-certificate` → back to `#screen-home`.

---

## 3. Verdict Classes

There are exactly two verdict classes:

- **`approved`** — Applied when the Ministry approves the request.
- **`rejected`** — Applied when the Ministry rejects the request.

`script.js` must remove the opposite class (and both classes on reset) before adding the new one. Both classes are toggled on:

- `#screen-verdict`
- `#verdict-stamp`
- `#screen-certificate`
- `#cert-stamp`

---

## 4. `messages.js` Data Format

`messages.js` loads **before** `script.js` and must define these exact five top-level `const` bindings.
Valid request IDs are: `biscuit`, `nap`, `alarm`, `socks`.

```js
// 1. Short display label for each of the four request buttons.
const REQUESTS = {
  biscuit: "string label",
  nap: "string label",
  alarm: "string label",
  socks: "string label"
};

// 2. One multiple-choice question per request (no typed answers).
const QUESTIONS = {
  biscuit: { text: "Question text?", options: ["Choice A", "Choice B", "Choice C"] },
  nap:     { text: "Question text?", options: ["Choice A", "Choice B", "Choice C"] },
  alarm:   { text: "Question text?", options: ["Choice A", "Choice B", "Choice C"] },
  socks:   { text: "Question text?", options: ["Choice A", "Choice B", "Choice C"] }
};

// 3. Pools of funny verdict messages per request and outcome.
const MESSAGES = {
  biscuit: { approved: ["..."], rejected: ["..."] },
  nap:     { approved: ["..."], rejected: ["..."] },
  alarm:   { approved: ["..."], rejected: ["..."] },
  socks:   { approved: ["..."], rejected: ["..."] }
};

// 4. Funny status lines cycled during the 10-second pigeon queue.
const QUEUE_LINES = ["..."];

// 5. Silly official nicknames assigned to the applicant.
const NICKNAMES = ["..."];
```

---

## 5. Complete Element ID & Class Registry

### 5.1 Dynamic Classes & Attributes Controlled by `script.js`

| Name | Type | Purpose | Added / Removed By |
| :--- | :--- | :--- | :--- |
| `active` | class | Marks the single visible `.screen`. | `script.js` adds it to the target screen and removes it from all other `.screen` elements on every transition. |
| `selected` | class | Highlights the chosen `.request-btn` and chosen `.option-btn`. | `script.js` adds it on click and removes it from sibling buttons (and on Apply Again reset). |
| `hidden` | class | Hides an element (used on `#question-section` until a request is chosen). | `script.js` removes it when a request button is clicked; adds it back on Apply Again reset. |
| `option-btn` | class | Multiple-choice answer buttons created inside `#options-list`. | `script.js` creates/inserts them from `QUESTIONS[id].options` when a request is chosen, and clears `#options-list` on switch/reset. |
| `approved` | class | Styles a granted verdict and stamp. | `script.js` adds it to `#screen-verdict`, `#verdict-stamp`, `#screen-certificate`, `#cert-stamp` on approval; removes it on rejection or reset. |
| `rejected` | class | Styles a denied verdict and stamp. | `script.js` adds it to `#screen-verdict`, `#verdict-stamp`, `#screen-certificate`, `#cert-stamp` on rejection; removes it on approval or reset. |
| `data-request` | attr | Stores the request ID (`biscuit`, `nap`, `alarm`, `socks`) on each `.request-btn` and `.priority-btn`. | Static in `index.html`; read by `script.js` on click to select that request (and jump to `#screen-form` from `#screen-home`). Never added or removed. |

> **Designer tip:** Define `.hidden { display: none; }` in `style.css` so `#question-section` stays hidden until a request is selected.

### 5.2 Element IDs (`index.html`)

| ID | Element | Screen | Purpose | JavaScript Interaction (`script.js`) |
| :--- | :--- | :--- | :--- | :--- |
| `#app` | `<main>` | All | Root container holding all 5 screens. | Static (no class toggled). |
| `#screen-home` | `<section>` | Home | Welcome screen (starts with `active`). | `script.js` adds/removes `active`. |
| `#parody-strip` | `<div>` | Home | Top disclaimer strip reading `"Parody website. Not a real government."` | Static. |
| `#crest-wrap` | `<div>` | Home | Centres the inline SVG Ministry crest inside `.site-header`. | Static. |
| `#ministry-crest` | `<svg>` | Home | Inline SVG crest showing a stern pigeon holding a rubber stamp (uses locked 5-color palette). | Static. |
| `#crest-seal-arc` | `<path>` | Home | Hidden `<defs>` arc inside `#ministry-crest` guiding the curved `"OFFICIAL SEAL"` `<textPath>`. | Static. |
| `#home-menu` | `<nav>` | Home | Row of plain-text menu words (`Most Wanted Biscuits`, `Nap Intelligence`, `Sock Crimes`). | Static. |
| `#home-layout` | `<div>` | Home | Two-column container pairing `#home-intro` (left) with `#priority-cases` (right). | Static. |
| `#home-intro` | `<div>` | Home | Left column holding the headline, short paragraph, and start button. | Static. |
| `#site-title` | `<h1>` | Home | Large main parody ministry headline (left column). | Static. |
| `#site-subtitle` | `<p>` | Home | Short paragraph under the headline (left column). | Static. |
| `#btn-start` | `<button>` | Home | `"Apply for Permission"` button (left column); starts the application flow. | Click listener switches `active` to `#screen-form`. |
| `#priority-cases` | `<aside>` | Home | Right column panel listing the four priority requests. | Static. |
| `#priority-title` | `<h2>` | Home | Heading reading `"Priority Cases"`. | Static. |
| `#priority-list` | `<ul>` | Home | List holding the four priority case items. | Static. |
| `#priority-biscuit` | `<button>` | Home | Shortcut button `"One More Biscuit"` (`type="button"`, `data-request="biscuit"`). | Click listener switches `active` to `#screen-form` and pre-selects `biscuit` (text may optionally be synced from `REQUESTS.biscuit`). |
| `#priority-nap` | `<button>` | Home | Shortcut button `"Emergency Nap"` (`type="button"`, `data-request="nap"`). | Click listener switches `active` to `#screen-form` and pre-selects `nap` (text may optionally be synced from `REQUESTS.nap`). |
| `#priority-alarm` | `<button>` | Home | Shortcut button `"Ignoring the Alarm"` (`type="button"`, `data-request="alarm"`). | Click listener switches `active` to `#screen-form` and pre-selects `alarm` (text may optionally be synced from `REQUESTS.alarm`). |
| `#priority-socks` | `<button>` | Home | Shortcut button `"Socks to Bed"` (`type="button"`, `data-request="socks"`). | Click listener switches `active` to `#screen-form` and pre-selects `socks` (text may optionally be synced from `REQUESTS.socks`). |
| `#screen-form` | `<section>` | Form | Request & question screen. | `script.js` adds/removes `active`. |
| `#permission-form` | `<form>` | Form | Wraps the click-only form controls. | Submit listener prevents reload and starts `#screen-queue`. |
| `#request-grid` | `<div>` | Form | Container holding the 4 request buttons. | Static wrapper; buttons inside are handled by `script.js`. |
| `#req-biscuit` | `<button>` | Form | Selects request ID `biscuit`. | Label populated from `REQUESTS.biscuit`; `script.js` toggles `selected`. |
| `#req-nap` | `<button>` | Form | Selects request ID `nap`. | Label populated from `REQUESTS.nap`; `script.js` toggles `selected`. |
| `#req-alarm` | `<button>` | Form | Selects request ID `alarm`. | Label populated from `REQUESTS.alarm`; `script.js` toggles `selected`. |
| `#req-socks` | `<button>` | Form | Selects request ID `socks`. | Label populated from `REQUESTS.socks`; `script.js` toggles `selected`. |
| `#question-section` | `<div>` | Form | Wrapper for the selected request's question (starts with `hidden`). | `script.js` removes `hidden` on request pick; adds `hidden` on reset. |
| `#question-text` | `<p>` | Form | Shows the question prompt for the chosen request. | Text set to `QUESTIONS[id].text`; cleared on reset. |
| `#options-list` | `<div>` | Form | Holds dynamically created `.option-btn` buttons. | `script.js` populates `.option-btn` elements from `QUESTIONS[id].options` and clears them on change/reset. |
| `#btn-submit` | `<button>` | Form | Submits form to the pigeon queue (starts `disabled`). | `script.js` sets `disabled = false` once both request and option are chosen; resets to `disabled = true`. |
| `#screen-queue` | `<section>` | Queue | 10-second waiting screen. | `script.js` adds/removes `active`. |
| `#pigeon-stage` | `<div>` | Queue | Stage box for Designer's pigeon animation. | Static (optional animation hook via `#screen-queue.active`). |
| `#pigeon-icon` | `<span>` | Queue | Visual pigeon element inside `#pigeon-stage`. | Static. |
| `#queue-countdown` | `<span>` | Queue | Displays seconds remaining (`10` down to `0`). | Updated every second by `script.js` during the 10-second timer. |
| `#queue-progress-wrap` | `<div>` | Queue | Outer track for the progress bar. | Static. |
| `#queue-progress-bar` | `<div>` | Queue | Inner bar showing elapsed queue time. | `script.js` updates `style.width` from `0%` to `100%` over 10 seconds (reset to `0%`). |
| `#queue-line` | `<p>` | Queue | Displays rotating silly status messages. | Updated by `script.js` from `QUEUE_LINES` during the queue. |
| `#screen-verdict` | `<section>` | Verdict | Stamp & verdict announcement screen. | `script.js` adds/removes `active`, `approved`, and `rejected`. |
| `#verdict-card` | `<div>` | Verdict | Card grouping the stamp and verdict details. | Static wrapper. |
| `#verdict-stamp` | `<div>` | Verdict | Displays `APPROVED` or `REJECTED` stamp. | `script.js` sets text and adds/removes `approved` and `rejected`. |
| `#verdict-nickname` | `<span>` | Verdict | Shows assigned applicant nickname. | Text set from `NICKNAMES`; cleared on reset. |
| `#verdict-request` | `<span>` | Verdict | Shows selected request label. | Text set from `REQUESTS[id]`; cleared on reset. |
| `#verdict-message` | `<p>` | Verdict | Shows random verdict joke message. | Text set from `MESSAGES[id][verdict]`; cleared on reset. |
| `#btn-certificate` | `<button>` | Verdict | Opens the official certificate screen. | Click listener switches `active` to `#screen-certificate`. |
| `#screen-certificate` | `<section>` | Certificate | Final official certificate screen. | `script.js` adds/removes `active`, `approved`, and `rejected`. |
| `#certificate-card` | `<article>` | Certificate | Printable/framed certificate container. | Static wrapper. |
| `#cert-title` | `<h2>` | Certificate | Certificate heading text. | Static. |
| `#cert-id` | `<span>` | Certificate | Generated fake reference ID. | Text set by `script.js` when generating verdict/certificate; cleared on reset. |
| `#cert-stamp` | `<div>` | Certificate | Displays `APPROVED` or `REJECTED` stamp on certificate. | `script.js` sets text and adds/removes `approved` and `rejected`. |
| `#cert-nickname` | `<span>` | Certificate | Applicant nickname on certificate. | Text set from `NICKNAMES`; cleared on reset. |
| `#cert-request` | `<span>` | Certificate | Chosen request label on certificate. | Text set from `REQUESTS[id]`; cleared on reset. |
| `#cert-answer` | `<span>` | Certificate | Chosen multiple-choice answer on certificate. | Text set from selected `.option-btn`; cleared on reset. |
| `#cert-message` | `<p>` | Certificate | Verdict message on certificate. | Text set from chosen message in `MESSAGES[id][verdict]`; cleared on reset. |
| `#cert-date` | `<span>` | Certificate | Issue date on certificate. | Text set by `script.js` (current formatted date); cleared on reset. |
| `#btn-apply-again` | `<button>` | Certificate | Restarts the flow from the beginning. | Click listener resets selections, classes, timers, and text, then sets `active` on `#screen-home`. |

### 5.3 Static Layout & Typography Classes (`index.html`)

These classes are always present in `index.html` and are **not** added or removed by `script.js`. They exist for `style.css`.

| Class | Used On | Purpose |
| :--- | :--- | :--- |
| `.app` | `#app` | Main app wrapper / page column. |
| `.screen` | All 5 `<section>` screens | Base style for every screen (hidden unless `.active` is also present). |
| `.site-header` | `<header>` on Home | Groups the centred SVG crest and plain-text menu row. |
| `.parody-strip` | `#parody-strip` | Top strip displaying `"Parody website. Not a real government."` |
| `.crest-wrap` | `#crest-wrap` | Centres the Ministry crest above the menu row. |
| `.ministry-crest` | `#ministry-crest` | Sizes and styles the inline SVG stern pigeon seal. |
| `.home-menu` | `#home-menu` | Horizontal row styling for the plain-text menu words. |
| `.menu-item` | `<span>` items inside `#home-menu` | Individual plain-text menu label (`Most Wanted Biscuits`, `Nap Intelligence`, `Sock Crimes`). |
| `.home-layout` | `#home-layout` | Two-column layout wrapper (intro left, priority cases right). |
| `.home-intro` | `#home-intro` | Left column grouping headline, short paragraph, and start button. |
| `.site-title` | `#site-title` | Styles the large main headline. |
| `.site-subtitle` | `#site-subtitle` | Styles the short intro paragraph. |
| `.home-actions` | `<div>` on Home | Positions `#btn-start`. |
| `.priority-cases` | `#priority-cases` | Right column container for the Priority Cases panel. |
| `.priority-title` | `#priority-title` | Styles the `"Priority Cases"` heading. |
| `.priority-list` | `#priority-list` | List styling for the four priority requests. |
| `.priority-item` | `<li>` inside `#priority-list` | Individual list row wrapping each Priority Case button. |
| `.priority-btn` | `#priority-biscuit`, `#priority-nap`, `#priority-alarm`, `#priority-socks` | Shortcut `<button>` linking directly to a permission request on `#screen-form`. |
| `.screen-title` | `<h2>` on Form, Queue, Verdict | Consistent heading style across inner screens. |
| `.screen-actions` | `<div>` on Verdict, Certificate | Positions bottom action button. |
| `.btn` | All primary/secondary action buttons | Shared button base styling. |
| `.btn-primary` | `#btn-start`, `#btn-submit`, `#btn-certificate` | Main call-to-action button styling. |
| `.btn-secondary` | `#btn-apply-again` | Secondary / restart button styling. |
| `.permission-form` | `#permission-form` | Styles the form container. |
| `.form-step` | Step wrappers in Form | Spacing for Step 1 (request) and Step 2 (question). |
| `.step-label` | `<p>` step headings in Form | Labels for steps 1 and 2. |
| `.request-grid` | `#request-grid` | Layout grid for the 4 request buttons. |
| `.request-btn` | `#req-biscuit`, `#req-nap`, `#req-alarm`, `#req-socks` | Styles each request choice button (`script.js` toggles `.selected`). |
| `.question-text` | `#question-text` | Styles the active question prompt. |
| `.options-list` | `#options-list` | Layout container for dynamically created `.option-btn` buttons. |
| `.form-actions` | `<div>` wrapping `#btn-submit` | Positions submit button. |
| `.pigeon-stage` | `#pigeon-stage` | Container for the pigeon animation. |
| `.pigeon-icon` | `#pigeon-icon` | Styles the pigeon emoji/icon. |
| `.countdown-label` | `<p>` in Queue | Styles the "Estimated arrival: Xs" line. |
| `.queue-countdown` | `#queue-countdown` | Highlights the countdown number. |
| `.queue-progress-wrap` | `#queue-progress-wrap` | Outer track of progress bar. |
| `.queue-progress-bar` | `#queue-progress-bar` | Filled inner bar of progress bar. |
| `.queue-line` | `#queue-line` | Styles rotating queue message text. |
| `.verdict-card` | `#verdict-card` | Framed card on Verdict screen. |
| `.stamp` | `#verdict-stamp`, `#cert-stamp` | Base stamp styling (paired with `.approved` or `.rejected`). |
| `.detail-row` | `<p>` label/value rows on Verdict & Certificate | Aligns a key/value line. |
| `.detail-label` | `<span>` labels inside `.detail-row` | Styles the field name (e.g., `Applicant:`). |
| `.detail-value` | `<span>` values inside `.detail-row` | Styles the dynamic value filled by `script.js`. |
| `.verdict-message` | `#verdict-message` | Styles the verdict joke message. |
| `.certificate` | `#certificate-card` | Framed official certificate card. |
| `.cert-title` | `#cert-title` | Certificate main heading. |
| `.cert-message` | `#cert-message` | Styles the verdict joke message on the certificate. |

### 5.4 Static Accessibility & Shortcut Attributes (New Home Page)

| Element | Attribute | Value | Purpose |
| :--- | :--- | :--- | :--- |
| `#parody-strip` | `role` | `"note"` | Marks the disclaimer strip as a supplemental note for screen readers. |
| `#ministry-crest` | `viewBox` | `"0 0 180 180"` | Coordinate system for the inline SVG crest. |
| `#ministry-crest` | `width` / `height` | `"140"` / `"140"` | Default rendered size of the crest (Designer may override in `style.css`). |
| `#ministry-crest` | `role` | `"img"` | Identifies the inline SVG as a single graphic. |
| `#ministry-crest` | `aria-label` | `"Official crest showing a stern pigeon holding a rubber stamp"` | Accessible description of the crest. |
| `#home-menu` | `aria-label` | `"Ministry departments"` | Labels the plain-text menu row landmark. |
| `#priority-biscuit` | `type`, `data-request` | `"button"`, `"biscuit"` | Prevents form submit; identifies shortcut target request `biscuit`. |
| `#priority-nap` | `type`, `data-request` | `"button"`, `"nap"` | Prevents form submit; identifies shortcut target request `nap`. |
| `#priority-alarm` | `type`, `data-request` | `"button"`, `"alarm"` | Prevents form submit; identifies shortcut target request `alarm`. |
| `#priority-socks` | `type`, `data-request` | `"button"`, `"socks"` | Prevents form submit; identifies shortcut target request `socks`. |
