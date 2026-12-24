# Command Palette — Visual Architecture Guide

This guide explains how the Command Palette Chrome Extension works under the hood, paired with animated SVG diagrams that render natively on GitHub and in IDE previews.

- **Interactive Step-by-Step Playground:** Open [`docs/index.html`](./index.html) in Chrome to step through each flow interactively with live scenario controls and payload inspectors.
- **Architectural Decisions (`DEC-001`…`DEC-007`):** See [`docs/decisions.md`](./decisions.md).
- **Auto-Loaded Agent Rules:** See [`AGENTS.md`](../AGENTS.md).

---

## 1. On-Demand Trigger & Hybrid Fallback (`DEC-002`, `DEC-003`)

![On-Demand Trigger and Hybrid Fallback Lifecycle](./assets/01-on-demand-trigger.svg)

### Why nothing runs on webpages until you press the shortcut

Unlike extensions that declare `content_scripts` on `<all_urls>` in `manifest.json`—which forces Chrome to parse and run JavaScript on every single tab you open—Command Palette injects **0 bytes** on page load.

Instead, **Chrome itself** listens for the trigger:

1. **Browser-level shortcut capture (`manifest.json`):**
   `"_execute_action"` binds `Ctrl+Shift+K` (Windows/Linux) and `Cmd+Shift+K` (macOS). Chrome intercepts that shortcut at the browser level (before the webpage sees it) and fires the extension action—the exact same event as clicking the toolbar icon.
2. **Service worker wakeup (`background/service-worker.js`):**
   Chrome wakes `service-worker.js` and invokes `chrome.action.onClicked(tab)`, granting temporary `activeTab` permission for the current tab only.
3. **Three-way routing (`toggleOverlayOnTab`):**
   - **Path A — First press on an `http://` or `https://` tab:**
     `chrome.tabs.sendMessage(tab.id, { type: 'TOGGLE_PALETTE' })` fails because nothing has been injected yet. The `catch` block runs `chrome.scripting.executeScript` to inject `shared/palette-core.js` and `content/overlay.js`, then immediately sends `TOGGLE_PALETTE` to open the overlay.
   - **Path B — Repeat presses on the same tab:**
     The overlay listener is already mounted in the tab, so `sendMessage` succeeds immediately and toggles open/close with zero re-injection.
   - **Path C — Restricted pages (`chrome://`, `chrome-extension://`, `devtools://`, `about:`, New Tab, Chrome Web Store):**
     Chrome forbids script injection on privileged browser pages. `isInjectableUrl(tab.url)` detects this upfront and calls `openFallbackPalette(tab)`:
     - On Chrome 127+, it temporarily assigns `popup/popup.html` to that tab and calls `chrome.action.openPopup()` (clearing the per-tab popup override 400 ms later so normal page clicks continue firing `action.onClicked`).
     - If `openPopup()` is unavailable, it opens a centered `660×500` standalone popup window (`popup/popup.html?standalone=1`).

---

## 2. Shadow DOM Style Isolation & Max `z-index` Stacking (`DEC-004`)

![Shadow DOM Style Isolation and Maximum z-index Stacking](./assets/02-shadow-dom-isolation.svg)

When the palette opens inside a third-party webpage (`content/overlay.js`), it shares the document with arbitrary site stylesheets, modals, and keyboard shortcuts. Four safeguards keep it completely isolated:

1. **Maximum 32-bit `z-index` (`2147483647`):**
   Browsers clamp CSS `z-index` to a 32-bit signed integer whose maximum value is $2^{31} - 1 = 2147483647$. Applying `position: fixed; inset: 0; z-index: 2147483647` on `#command-palette-ext-host` ensures the overlay sits above site sticky navbars (`z-index: 100`), modals (`z-index: 9999`), and third-party chat widgets.
2. **Inherited CSS Reset (`all: initial`):**
   Even with Shadow DOM, *inheritable* CSS properties (`font-family`, `font-size`, `line-height`, `color`, `letter-spacing`) normally cross into a shadow root from `<html>`/`<body>`. Setting `hostEl.style.all = 'initial'` resets every property on the host boundary back to browser defaults before entering the shadow root.
3. **Bidirectional Shadow Root (`attachShadow({ mode: 'open' })`):**
   `shared/palette.css` and `.cp-backdrop` live inside `#shadow-root`:
   - **Inbound protection:** Host rules like `button { background: blue !important }` or Tailwind/Bootstrap resets cannot reach elements inside `#shadow-root`.
   - **Outbound protection:** `.cp-*` classes and keyframes inside `shared/palette.css` never affect the host webpage.
4. **Keyboard & Focus Hygiene:**
   - Inside the palette (`shared/palette-core.js`), `keydown` calls `e.stopPropagation()` so typing `/` or `k` or `j` never triggers host-site shortcuts (like GitHub or Gmail hotkeys).
   - When closed (`closeOverlay`), `hostEl.style.pointerEvents` returns to `'none'`, `.cp-backdrop` hides after its 140 ms transition (or immediately under `prefers-reduced-motion: reduce`), and focus returns to `previouslyFocused`.

---

## 3. Shared UI Core & Message-Passing Loop (`DEC-005`, `DEC-006`)

![Shared UI Core and Message-Passing Action Loop](./assets/03-shared-core-message-loop.svg)

### One UI engine, two mounts

Rather than maintaining separate codebases for the in-page overlay and the restricted-page popup, `shared/palette-core.js` exposes a single `CommandPaletteUI` class:

| Mount | Entry File | Container | `mode` | `onClose` |
| :--- | :--- | :--- | :--- | :--- |
| **In-Page Overlay** | `content/overlay.js` | Shadow DOM `.cp-backdrop` | `'overlay'` | `closeOverlay()` |
| **Fallback Popup** | `popup/popup.js` | `popup.html` `#app` | `'popup'` | `window.close()` |

Every feature—fuzzy search + match highlighting, smart section ordering, direct `Alt+S/W/P/M/C` & `Alt+Shift+D` shortcuts, the `Ctrl+K` / `Cmd+K` Raycast-style Action Panel, and footer toast feedback—works identically in both mounts.

### Privileged browser APIs via message passing

Content scripts injected into web pages cannot call privileged `chrome.tabs.*` or `chrome.windows.*` APIs directly. All browser mutations therefore travel through a clean two-message protocol handled by `background/service-worker.js`:

- **`{ type: 'GET_TABS' }`** → `listTabs(sender)` queries tabs across all windows, filters out any standalone palette popup URL, tags active/window/pinned/discarded/audio states, and sorts active → current window → tab index.
- **`{ type: 'EXECUTE_ACTION', action, ... }`** → `handleAction(message, sender)` executes:
  - `SWITCH_TAB`, `CLOSE_TAB`, `DUPLICATE_TAB`, `RELOAD_TAB`, `TOGGLE_PIN`, `TOGGLE_MUTE`
  - `SLEEP_TAB` & `SLEEP_OTHER_TABS` via native `chrome.tabs.discard` (preserving native history, favicon, and URL while protecting active, pinned, and audible tabs)
  - `NEW_TAB`, `NEW_INCOGNITO`, `OPEN_URL` (`Enter` for new tab, `Shift+Enter` for current tab), and `SEARCH_WEB`
  - Returns `{ ok, closePalette, toast, error }` so `CommandPaletteUI` either closes cleanly or refreshes the tab list in-place and displays a status toast.
