# Chrome Web Store Listing — Dart - Command Palette

> Last Updated: 2026-12-22

## Store Listing

**Extension Name** [REQUIRED]
Dart - Command Palette

**Short Description** [REQUIRED]
Keyboard-first command palette to fuzzy-search, switch, pin, mute, close, and sleep browser tabs instantly.

**Detailed Description** [REQUIRED]
Jump to any open tab, run quick browser actions, and free up memory without ever lifting your hands from the keyboard.

Dart opens a fast, distraction-free command palette over any webpage so you can find and control your tabs in a few keystrokes.

FEATURES
• Instant Fuzzy Search — Type any part of a tab title or domain to find and jump to tabs across all open Chrome windows.
• Contextual Action Panel — Press Ctrl+K (Windows/Linux) or Cmd+K (macOS) on any highlighted tab to switch, sleep, pin, mute, or close it.
• Smart Tab Sleeping — Put inactive tabs to sleep individually (Alt+S) or sleep all other tabs in one command to save memory, automatically protecting your active, pinned, and playing-audio tabs.
• Quick URL & Search Navigation — Type any domain (like github.com or localhost:3000) to open it right away, or search Google directly from the palette.
• Auto Light & Dark Themes — Matches your system appearance automatically and respects reduced-motion preferences.
• Works Everywhere — Opens seamlessly over regular websites and automatically adapts on Chrome system pages like New Tab and Settings.

HOW TO USE
1. Press Ctrl+Shift+K (Windows/Linux) or Cmd+Shift+K (macOS), or click the Dart icon in your Chrome toolbar.
2. Start typing to filter open tabs or built-in commands, then press Enter to switch or run.
3. Press Ctrl+K / Cmd+K to open the Action Panel, or use direct shortcuts: Alt+S (sleep), Alt+P (pin), Alt+M (mute), Alt+W (close).
4. Customize the global shortcut anytime at chrome://extensions/shortcuts.

PRIVACY
Dart does not collect, store, or transmit any personal data or browsing history. Open tab titles and URLs are read locally in memory only while the palette is open and never leave your device.

PERMISSIONS
• Read your browsing activity (tabs) — Used only to list your open tabs inside the command palette and perform tab actions you trigger (switch, pin, mute, close, sleep).
• Active tab access — Used only when you press the shortcut or click the toolbar icon so Dart can display the command palette on the current page.

SUPPORT
Found a bug or have a feature request? Open an issue at https://github.com/juansemprun/command-palette-chrome-extension/issues or email juansemprun.dev@gmail.com.

Version 1.0.0 — Initial Chrome Web Store release with fuzzy tab search, contextual Action Panel, native tab sleeping, quick URL navigation, and automatic Dark/Light themes.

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
https://juansemprun.github.io/command-palette-chrome-extension/privacy.html

## Distribution

**Visibility**: Public (Deferred Publishing — publish manually after review approval)
**Regions**: All regions

## Developer Info

**Publisher Name** [REQUIRED]
Juan Semprun

**Contact Email** [REQUIRED]
juansemprun.dev@gmail.com

**Support URL / Email** [RECOMMENDED]
https://github.com/juansemprun/command-palette-chrome-extension/issues

**Homepage URL** [RECOMMENDED]
https://juansemprun.github.io/command-palette-chrome-extension/

## Version History

| Version | Date | Changes | Status |
|---------|------|---------|--------|
| 1.0.0 | 2026-12-22 | Initial Chrome Web Store release ("Dart - Command Palette") with Hummingbird icon, fuzzy tab search, Action Panel, native tab sleep, quick URL/search navigation, and auto Dark/Light themes. | Draft |

## Review Notes

### Known Issues / Limitations
- On Chrome-restricted URLs (`chrome://`, `chrome-extension://`, New Tab, Chrome Web Store), Chrome prevents script injection; Dart gracefully falls back to the extension popup (or a centered popup window on older Chrome versions) with identical functionality.
- Sleeping tabs uses Chrome's native `chrome.tabs.discard` and intentionally skips active, pinned, audible, and already-discarded tabs during bulk sleep.

### Rejection History
*(None yet)*
