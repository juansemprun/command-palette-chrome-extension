# Chrome Web Store Listing — Dart - Command Palette

> Last Updated: 2026-12-25

## Store Listing

**Extension Name** [REQUIRED]
Dart - Command Palette

**Short Description** [REQUIRED]
Keyboard-first command palette to fuzzy-search, switch, pin, mute, close, and sleep browser tabs instantly.

**Detailed Description** [REQUIRED]
Dart is a fast, keyboard-first command palette for Chrome. Search, switch, organize, and sleep your tabs in seconds—without touching the mouse.

Press a shortcut on any page, type a few letters, and jump straight to the tab you need.

KEY FEATURES
• Instant fuzzy search — Find any open tab across all Chrome windows by title or domain.
• Pinned tabs dock — Access up to 8 pinned tabs from a quick floating dock right below the palette, with full keyboard navigation.
• Action Panel (Ctrl+K / Cmd+K) — Switch, sleep, pin, mute, duplicate, copy URL, or close any tab from one menu.
• Smart tab sleeping — Free up memory by sleeping one tab (Alt+S) or all other tabs at once. Active, pinned, and audio-playing tabs are automatically protected.
• Quick URL & search — Type a domain (like github.com or localhost:3000) to open it directly, or press Enter on any text to search Google.
• Native feel everywhere — Matches your system Light/Dark theme, respects reduced motion, and works on restricted Chrome pages like New Tab and Settings.

SHORTCUTS
• Open Dart: Ctrl+Shift+K (Windows/Linux) or Cmd+Shift+K (macOS) — or click the toolbar icon.
• Filter & switch: Type to filter, then press Enter.
• More actions: Ctrl+K / Cmd+K
• Quick tab actions: Alt+S (sleep), Alt+P (pin), Alt+M (mute), Alt+C (copy URL), Alt+Shift+D (duplicate), Alt+W (close)
• Customize shortcut: chrome://extensions/shortcuts

PRIVACY FIRST
Dart collects zero data. No tracking, no analytics, no accounts, and nothing is ever sent to a server. Your tab titles and URLs are only read locally while the palette is open.

WHY THESE PERMISSIONS?
• Tabs — Needed to list your open tabs and run the actions you trigger (switch, pin, mute, close, sleep).
• Active tab — Used only when you open Dart so the overlay can appear on the page you're viewing.

SUPPORT
Found a bug or have an idea?
• GitHub: https://github.com/juansemprun/dart-command-palette/issues
• Email: juansemprun.dev@gmail.com

WHAT'S NEW IN v1.2.0
• Added a floating pinned tabs dock (up to 8 tabs) with smooth motion and native shortcut hints.
• Added Alt+C (copy URL) and Alt+Shift+D (duplicate tab) keyboard shortcuts across the list and pinned dock.

**Category** [REQUIRED]
Productivity

**Single Purpose** [REQUIRED]
Provides a keyboard-driven command palette to search, switch, organize, and sleep open browser tabs.

**Primary Language** [REQUIRED]
English

## Graphics & Assets

| Asset | Dimensions | Status | Filename |
|-------|-----------|--------|----------|
| Store Icon [REQUIRED] | 128×128 PNG | ✅ Ready | `icons/icon-128.png` |
| Screenshot 1 [REQUIRED] | 1280×800 PNG | ✅ Ready | `store-assets/screenshots/01-hero-fuzzy-search.png` |
| Screenshot 2 [RECOMMENDED] | 1280×800 PNG | ✅ Ready | `store-assets/screenshots/02-action-panel.png` |
| Screenshot 3 [RECOMMENDED] | 1280×800 PNG | ✅ Ready | `store-assets/screenshots/03-sleep-tabs.png` |
| Screenshot 4 | 1280×800 PNG | ✅ Ready | `store-assets/screenshots/04-quick-url-search.png` |
| Screenshot 5 | 1280×800 PNG | ✅ Ready | `store-assets/screenshots/05-themes-everywhere.png` |
| Small Promo Tile [RECOMMENDED] | 440×280 PNG | ✅ Ready | `store-assets/promo/small-promo-440x280.png` |
| Marquee Promo Tile | 1400×560 PNG | ✅ Ready | `store-assets/promo/marquee-promo-1400x560.png` |

### Screenshot Notes
1. **01-hero-fuzzy-search.png** — Hero dark glass overlay over a realistic webpage with `"design"` / `"git"` fuzzy search match highlighting and `Ctrl+Shift+K` / `Cmd+Shift+K` badge.
2. **02-action-panel.png** — Contextual Action Panel (`Ctrl+K` / `Cmd+K`) open for a highlighted tab showing Switch, Sleep, Pin, Mute, and Close with keyboard shortcut pills.
3. **03-sleep-tabs.png** — Memory-saving tab sleep workflow (`Alt+S` and "Sleep All Other Tabs" command) showing sleeping tab pills while protecting active/pinned/audible tabs.
4. **04-quick-url-search.png** — Quick URL & Google search navigation (`localhost:3000` / domain open in new or current tab).
5. **05-themes-everywhere.png** — Split Light & Dark theme comparison highlighting automatic system theme matching and restricted-page compatibility.

## Permissions Justification

| Permission | Type | Justification |
|------------|------|---------------|
| `tabs` | permissions | Required to read open tab titles, URLs, and favicons across Chrome windows so users can fuzzy-search and switch tabs, and to execute user-triggered tab actions (switch, pin/unpin, mute/unmute, close, and discard/sleep inactive tabs). |
| `activeTab` | permissions | Grants temporary, user-initiated access to the currently active tab only when the user invokes the extension via the keyboard shortcut or toolbar icon, enabling the command palette overlay to open on that page without broad host permissions. |
| `scripting` | permissions | Required to inject the command palette overlay UI on demand into the active tab when triggered by the user, avoiding always-on content scripts across all websites. |

## Privacy & Data Use

### Data Collection

**Does the extension collect user data?** No

*(Codebase verified: zero `fetch()`, zero `XMLHttpRequest`, zero `chrome.storage`, zero analytics or telemetry. Tab metadata is read solely in local memory while the palette is open.)*

### Data Use Certification
- [x] Data is NOT sold to third parties
- [x] Data is NOT used for purposes unrelated to the extension's core functionality
- [x] Data is NOT used for creditworthiness or lending purposes

## Privacy Policy

**Privacy Policy URL** [REQUIRED]
https://juansemprun.github.io/dart-command-palette/privacy.html

## Distribution

**Visibility**: Public (Deferred Publishing — publish manually after review approval)
**Regions**: All regions

## Developer Info

**Publisher Name** [REQUIRED]
Juan Semprun

**Contact Email** [REQUIRED]
juansemprun.dev@gmail.com

**Support URL / Email** [RECOMMENDED]
https://github.com/juansemprun/dart-command-palette/issues

**Homepage URL** [RECOMMENDED]
https://juansemprun.github.io/dart-command-palette/

## Version History

| Version | Date | Changes | Status |
|---------|------|---------|--------|
| 1.2.0 | 2026-12-25 | Added `Alt+C` (copy URL) and `Alt+Shift+D` (duplicate tab) shortcuts across the main list and Pinned Tabs Dock; guarded existing `Alt` shortcuts against `Shift` collisions and key-repeat duplicates. | Draft |
| 1.1.0 | 2026-12-23 | Added floating pinned tabs dock (up to 8 pinned tabs) with keyboard navigation, crisp motion, native shortcut hints, and updated fallback window height (`556px`). | Superseded by 1.2.0 |
| 1.0.0 | 2026-12-22 | Initial Chrome Web Store release ("Dart - Command Palette") with Hummingbird icon, fuzzy tab search, Action Panel, native tab sleep, quick URL/search navigation, and auto Dark/Light themes. | Released |

## Review Notes

### Known Issues / Limitations
- On Chrome-restricted URLs (`chrome://`, `chrome-extension://`, New Tab, Chrome Web Store), Chrome prevents script injection; Dart gracefully falls back to the extension popup (or a centered popup window on older Chrome versions) with identical functionality.
- Sleeping tabs uses Chrome's native `chrome.tabs.discard` and intentionally skips active, pinned, audible, and already-discarded tabs during bulk sleep.

### Rejection History
*(None yet)*
