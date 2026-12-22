# Architectural Decisions Log

> **Agent Fast-Read Tip:** Read lines `1–35` first to inspect all active decisions in the index table before jumping to specific entries. Use the `record-decision` skill (`.agents/skills/record-decision/SKILL.md`) to add or supersede entries.

## Decision Index

| ID | Status | Area | Summary |
| :--- | :--- | :--- | :--- |
| [DEC-001](#dec-001-zero-build-vanilla-js-and-css) | Accepted | Build & Tooling | Pure Vanilla JS + CSS with zero build step; repo loads directly as an unpacked MV3 extension. |
| [DEC-002](#dec-002-on-demand-injection-and-minimal-permissions) | Accepted | Permissions & Lifecycle | Inject UI on demand via `chrome.scripting.executeScript` + `activeTab` instead of static `content_scripts`. |
| [DEC-003](#dec-003-hybrid-restricted-page-popup-fallback) | Accepted | UX & Compatibility | Fall back to `chrome.action.openPopup` (or centered standalone popup window) on non-injectable pages. |
| [DEC-004](#dec-004-isolated-shadow-dom-host-and-max-z-index) | Accepted | DOM & Styling | Mount overlay in a Shadow DOM host (`all: initial`, `z-index: 2147483647`) for bidirectional style isolation. |
| [DEC-005](#dec-005-single-shared-commandpaletteui-core) | Accepted | UI Architecture | Share one `CommandPaletteUI` class (`shared/palette-core.js`) across both Shadow DOM overlay and popup modes. |
| [DEC-006](#dec-006-native-tab-sleep-via-chrometabsdiscard) | Accepted | Tab Management | Sleep tabs via native `chrome.tabs.discard` while protecting active, pinned, and audible tabs in bulk sleep. |
| [DEC-007](#dec-007-two-layer-shared-memory-and-decision-skill) | Accepted | Docs & Agent Memory | Pair a concise auto-loaded `AGENTS.md` with an indexed `docs/decisions.md` maintained via `record-decision`. |
| [DEC-008](#dec-008-dart-glass-design-system-and-designmd-spec) | Accepted | Design System | Formalize "Dart Glass" via `@google/design.md`-linted root `DESIGN.md`, single layered `shared/palette.css`, `CommandPaletteUI.primitives`, and `docs/design-system.html`. |
| [DEC-009](#dec-009-cws-brand-gh-pages-isolation-and-release-packaging) | Accepted | Publishing & Brand | Ship as `Dart - Command Palette` (Hummingbird mascot), isolate public `privacy.html`/landing on orphan `gh-pages`, and package runtime-only ZIPs via `scripts/package-extension.sh`. |
| [DEC-010](#dec-010-repo-local-ui-consistency-and-craft-skills) | Accepted | Design System & Skills | Enforce `DESIGN.md` via custom `.agents/skills/dart-design-system` paired with 6 curated repo-local Emil Kowalski UI/motion skills. |

---

## Decisions

### DEC-001: Zero-Build Vanilla JS and CSS
- **Status:** Accepted · 2026-12-15
- **Context:** Chrome extension tooling often introduces bundlers, transpilers, and dev-server rebuild steps for small UI surfaces.
- **Decision:** Implement the extension in plain ES2022+ JavaScript and modern CSS (`manifest.json`, `background/`, `content/`, `shared/`, `popup/`) with no build pipeline or npm runtime dependencies.
- **Why & Trade-offs:** Instant `Load unpacked` workflow in Chrome, zero dependency supply-chain risk, and tiny bundle size; trades off TypeScript compile-time checks and JSX templating for clean DOM helpers.

### DEC-002: On-Demand Injection and Minimal Permissions
- **Status:** Accepted · 2026-12-15
- **Context:** Declaring `content_scripts` on `<all_urls>` runs code on every page load, increases memory usage across all tabs, and triggers scary Chrome Web Store "Read and change all your data on all websites" warnings.
- **Decision:** Omit `content_scripts` and `<all_urls>` host permissions (`manifest.json`); intercept `_execute_action` in `background/service-worker.js` and lazily inject `shared/palette-core.js` + `content/overlay.js` via `chrome.scripting.executeScript` on first invocation per tab.
- **Why & Trade-offs:** Zero CPU/RAM cost on tabs where the palette isn't used and narrower `tabs` + `activeTab` + `scripting` permissions; adds a negligible one-time injection hop (~10–25 ms) on the first press in a tab.

### DEC-003: Hybrid Restricted-Page Popup Fallback
- **Status:** Accepted · 2026-12-15
- **Context:** Chrome blocks script injection on `chrome://`, `chrome-extension://`, `devtools://`, `about:`, New Tab, and the Chrome Web Store, which would make an overlay-only shortcut silently fail on those tabs.
- **Decision:** In `background/service-worker.js` (`isInjectableUrl` + `openFallbackPalette`), detect restricted URLs or injection failures and open `popup/popup.html` via `chrome.action.openPopup` (clearing the temporary per-tab popup after 400 ms so normal clicks keep firing `onClicked`), falling back to a centered `660×500` `chrome.windows.create` popup window on older Chrome builds.
- **Why & Trade-offs:** Guarantees `Ctrl+Shift+K` / `Cmd+Shift+K` works everywhere in Chrome while preserving the rich glassmorphic in-page overlay on standard `http`/`https` pages.

### DEC-004: Isolated Shadow DOM Host and Max z-index
- **Status:** Accepted · 2026-12-15
- **Context:** Injecting UI directly into arbitrary third-party webpages exposes it to aggressive site CSS resets (`button`, `input`, font inheritance), keyboard shortcut listeners, and high-`z-index` site modals/headers.
- **Decision:** Mount the overlay inside `<div id="command-palette-ext-host">` (`content/overlay.js`) with `all: initial`, `position: fixed; inset: 0`, `z-index: 2147483647` ($2^{31}-1$, the maximum 32-bit signed integer CSS stacking value), an `open` Shadow DOM loading `shared/palette.css`, and `keydown` `stopPropagation()` inside `shared/palette-core.js`.
- **Why & Trade-offs:** Full bidirectional CSS isolation, guaranteed top-of-document stacking, and clean keyboard capture; requires declaring `shared/palette.css` in `web_accessible_resources`.

### DEC-005: Single Shared CommandPaletteUI Core
- **Status:** Accepted · 2026-12-15
- **Context:** Supporting both an in-page Shadow DOM overlay and an extension popup risks duplicating fuzzy search, keyboard navigation, and action logic across two codebases.
- **Decision:** Implement all UI construction, fuzzy scoring, Action Panel (`Ctrl+K` / `Cmd+K`), and `chrome.runtime.sendMessage` dispatch inside a single `CommandPaletteUI` class (`shared/palette-core.js`) parameterized only by `{ container, mode, onClose }`.
- **Why & Trade-offs:** 100% feature parity and single-place maintenance across `content/overlay.js` (`mode: 'overlay'`) and `popup/popup.js` (`mode: 'popup'`).

### DEC-006: Native Tab Sleep via chrome.tabs.discard
- **Status:** Accepted · 2026-12-15
- **Context:** Custom "tab suspender" pages that replace tab URLs with `chrome-extension://...` pages lose scroll state, break history, and discard all suspended tabs if the extension is uninstalled.
- **Decision:** Implement `SLEEP_TAB` and `SLEEP_OTHER_TABS` in `background/service-worker.js` using Chrome's native `chrome.tabs.discard`, blocking sleep on the active tab and skipping active, pinned, audible, and already-discarded tabs during bulk sleep.
- **Why & Trade-offs:** Preserves native tab favicons, URLs, back/forward history, and safe survival if the extension is disabled; relies on Chrome's internal discard eligibility rules.

### DEC-007: Two-Layer Shared Memory and Decision Skill
- **Status:** Accepted · 2026-12-17
- **Context:** Multi-session AI-assisted development loses architectural context if decisions live only in chat transcripts, while stuffing full historical rationale into `AGENTS.md` wastes tokens on every turn.
- **Decision:** Maintain a concise auto-loaded `AGENTS.md` (< 100 lines, active invariants only), an indexed `docs/decisions.md` (fast-scan summary table at lines 1–35 + compact 4-field entries), visual flows in `docs/architecture.md` + `docs/index.html`, and `.agents/skills/record-decision/SKILL.md` for updating decisions.
- **Why & Trade-offs:** Minimizes baseline context tokens while keeping every architectural "why" one targeted file-range read away for both humans and agents.

### DEC-008: Dart Glass Design System and DESIGN.md Spec
- **Status:** Accepted · 2026-12-17 (Refreshed · 2026-12-22)
- **Context:** Visual tokens (typography, spacing, radii, blur, focus rings) were previously scattered as literals across `shared/palette.css`, and upcoming views (sub-views, Preferences) needed reusable primitives without adding build steps or extra Shadow DOM stylesheet loads.
- **Decision:** Adopt a strict Stitch/`@google/design.md`-linted root `DESIGN.md` (rebranded to **Dart Glass** with Brand & Iconography rules in 2026-12-22), refactor `shared/palette.css` into a single layered token/primitive stylesheet supporting `prefers-color-scheme`, `[data-theme="dark"|"light"]`, `prefers-reduced-transparency`, and `:focus-visible`, expose `CommandPaletteUI.primitives` + `createMockTransport` in `shared/palette-core.js`, and publish an interactive showcase at `docs/design-system.html`.
- **Why & Trade-offs:** Zero `@import` FOUC inside Shadow DOM, zero extra `executeScript` files, and live parity between extension UI and showcase; trades multi-file CSS splitting for single-file section discipline.

### DEC-009: CWS Brand, `gh-pages` Isolation, and Release Packaging
- **Status:** Accepted · 2026-12-22
- **Context:** Publishing to the Chrome Web Store requires a distinctive trademark-safe name (removing `"Raycast-inspired"`), a publicly accessible privacy policy URL, store graphics, and a clean runtime-only ZIP without exposing internal developer architecture docs (`docs/`) on the public website.
- **Decision:** Brand the extension `Dart - Command Palette` (hyphenated `-`, geometric Hummingbird mascot), track all CWS dashboard metadata in root `CHROMEWEBSTORE.md`, generate store screenshots/promo tiles deterministically via `store-assets/studio.html`, package clean runtime-only ZIPs with `scripts/package-extension.sh`, and serve public pages (`index.html`, `privacy.html`, `dart-icon.svg`) exclusively from an orphan `gh-pages` branch so `docs/` stays strictly internal.
- **Why & Trade-offs:** Keeps `DEC-001` zero-build intact, prevents accidental exposure of internal `docs/` on GitHub Pages, and makes future CWS releases repeatable; requires updating `gh-pages` separately when changing the public privacy policy.

### DEC-010: Repo-Local UI Consistency and Craft Skills
- **Status:** Accepted · 2026-12-22
- **Context:** A passive `DESIGN.md` alone does not prevent subtle UI drift, janky animations, uninterruptible transitions, or overflow bugs when AI agents add new features or views.
- **Decision:** Add a custom `.agents/skills/dart-design-system/SKILL.md` enforcing `DESIGN.md`, `--cp-*` tokens, `CommandPaletteUI.primitives`, Shadow DOM/popup parity, and on-demand `pnpm dlx @google/design.md lint DESIGN.md`, paired with 6 curated repo-local skills from `emilkowalski/skills` (`emil-design-eng`, `animate`, `review-animations`, `animation-performance`, `interrupt-ui`, `break-ui`).
- **Why & Trade-offs:** Keeps the repo self-contained in git with high-signal UI/motion guardrails and zero npm runtime dependencies (`DEC-001`); excludes mobile/React-specific third-party skills to minimize context bloat.
