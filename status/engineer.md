# Engineer Status — Done (QA Fixes Applied)

- **Date:** 2026-12-23
- **Role:** Logic Engineer
- **Owned / Edited Files:** `script.js`, `status/engineer.md`
- **Untouched Files:** `index.html`, `CONTRACT.md`, `messages.js` (populated by Comedian), `style.css` (populated by Designer), `status/tester.md`

## QA Action Items Resolved (from `status/tester.md`)

- **Queue line coverage (`script.js`):** Added `buildQueueLineSequence(lines, QUEUE_DURATION_SECONDS)`. When `QUEUE_LINES` has more entries than the 10 displayed slots (currently 15 lines for countdowns `10`→`1`), each run pins index `0` (`"Logging your application into the heavy green binder."`) at slot 0 and the final line (`"Lowering the verdict by twine directly onto your desk."`) at slot 9, then randomly selects 8 unique middle lines via Fisher-Yates shuffle sorted in ascending index order. All 15 lines can now appear across runs while preserving the escalating narrative order. Shorter arrays still wrap cleanly.
- **Whitespace guard in `isValidRequestId` (`script.js`):** Updated both `id` and `data.requests[id]` checks to use `.trim().length > 0`, matching `isNonEmptyStringArray`.
- **Housekeeping (`status/engineer.md`):** Removed stale notes claiming `messages.js` and `style.css` were empty.

## Core Features in `script.js`

- **Contract Data Loading & Error Handling:** Safely reads `REQUESTS`, `QUESTIONS`, `MESSAGES`, `QUEUE_LINES`, and `NICKNAMES` defined by `messages.js`, logging clear `console.error` messages if any binding or per-request entry is missing or malformed.
- **Screen Switching:** Transitions `.active` across `#screen-home` → `#screen-form` → `#screen-queue` → `#screen-verdict` → `#screen-certificate` → `#screen-home`.
- **Home Entry Buttons:**
  - `#btn-start` (**"Apply for Permission"**) clears any previous selection, hides `#question-section`, disables `#btn-submit`, and opens `#screen-form` with nothing selected.
  - Each **Priority Case** button (`.priority-btn`: `#priority-biscuit`, `#priority-nap`, `#priority-alarm`, `#priority-socks`) validates its `data-request` against `REQUESTS`, opens `#screen-form`, pre-selects the matching `.request-btn` (`.selected`, `aria-pressed="true"`), and displays its matching question and `.option-btn` choices.
- **Form Behaviour & Request Switching:** Populates `.request-btn` labels from `REQUESTS`, dynamically builds `.option-btn` choices from `QUESTIONS[id].options`, lets users change requests on `#screen-form` at any time (clearing the prior answer and re-disabling `#btn-submit`), rejects invalid or whitespace-only request IDs, and enables `#btn-submit` only when both a valid request and an option are selected.
- **10-Second Pigeon Queue:** Counts down `#queue-countdown` from `10` to `0`, updates `#queue-progress-bar` `style.width` from `0%` to `100%`, cycles `#queue-line` through the sequence from `buildQueueLineSequence`, and prevents double-clicks / duplicate submits from starting two timers.
- **Verdict & Certificate:** Randomly picks `approved` or `rejected`, swaps verdict classes across `#screen-verdict`, `#verdict-stamp`, `#screen-certificate`, and `#cert-stamp`, selects a matching message from `MESSAGES[id][verdict]` and random nickname from `NICKNAMES`, generates fake reference ID (`MUP-YYYY-NNNNNN`) and issue date, and ensures `#certificate-card` contains `#cert-disclaimer` with `"Parody, not a real government document"`.
- **Apply Again Reset (`#btn-apply-again`):** Stops any active timer, clears form selections/question/options/submit button, resets queue UI, removes `approved`/`rejected` classes from all four targets, clears verdict/certificate dynamic text (preserving `#cert-disclaimer`), and returns `.active` to `#screen-home`.
- **DOM Safety:** Uses `textContent`, `createElement`, `replaceChildren`, `appendChild`, and `classList` exclusively. Never uses `innerHTML`, `outerHTML`, `insertAdjacentHTML`, or `document.write`.

## What Works (Verified)

Verified with `node --check script.js` and an in-memory Node DOM harness (`scratch/verify_qa_fixes.js`, outside the repo) against live `messages.js`:

- **Real `messages.js` queue coverage (50 runs):** Every run shows 10 unique lines in strictly ascending index order, always starting with `QUEUE_LINES[0]` and ending with `QUEUE_LINES[14]`; all 15 lines appeared across the 50 runs.
- **Short `QUEUE_LINES` wrapping (3 items):** Wraps cleanly across all 10 slots with zero `undefined` values.
- **Whitespace guard:** Rejects both whitespace-only `REQUESTS` labels (`"   "`) and whitespace-only `data-request` attributes with `console.error` and no state change.
- **Regressions:** Double-submit starts only 1 interval timer; empty `messages.js` logs clear `console.error`s without throwing; zero occurrences of `innerHTML`, `outerHTML`, `insertAdjacentHTML`, or `document.write`.

## Untested (For Next QA Pass)

- Live browser re-check of the updated queue line pacing and closing punchline (`"Lowering the verdict by twine directly onto your desk."`) after the `script.js` edit.
- Items still open in `status/tester.md` owned by Architect (`index.html`), Designer (`style.css`), and browser-only checks (`APPROVED` stamp visual, `prefers-reduced-motion`, screen-reader pass).
