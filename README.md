# Command Palette (Chrome Extension)

A fast, native-feeling, Raycast-inspired command palette for Google Chrome built with **Manifest V3** and pure Vanilla JS + CSS (no build step).

## Features (v0.1.0)

- **Hybrid Native UI**:
  - Opens as a centered **Shadow DOM glassmorphic overlay** with backdrop blur and spring-like animations on normal web pages.
  - Automatically falls back to the **extension popup** on Chrome-restricted pages (`chrome://`, New Tab, Chrome Web Store).
- **Fuzzy Search**: Instant scoring and match highlighting across open tab titles, domains, and built-in commands.
- **Tab Management**:
  - Switch to any open tab across all windows (`Enter`)
  - Put inactive tabs to sleep (`Alt+S`) via Chrome's native `chrome.tabs.discard`
  - Close tabs smoothly in-place (`Alt+W`)
  - Pin / Unpin (`Alt+P`) and Mute / Unmute (`Alt+M`)
  - Bulk command: **Sleep All Other Tabs**
- **Raycast-Style Action Panel**: Press `Cmd+K` (macOS) or `Ctrl+K` (Windows/Linux) to open the contextual actions popover for any highlighted item.
- **Quick Navigate**: Type any domain or URL (`github.com`, `localhost:3000`, `https://...`) to open it directly (`Enter` for new tab, `Shift+Enter` for current tab), or search Google for any query.
- **Auto Dark & Light Theme**: Follows your system `prefers-color-scheme` and respects `prefers-reduced-motion`.
- **Minimal Permissions**: Uses only `tabs`, `activeTab`, and `scripting` (no `<all_urls>` host permissions).

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `Ctrl+Shift+K` / `Cmd+Shift+K` | Toggle Command Palette (customizable at `chrome://extensions/shortcuts`) |
| `↑` / `↓` or `Ctrl+P` / `Ctrl+N` | Navigate items |
| `Enter` | Switch to tab / Run command / Open URL or search |
| `Shift+Enter` | Open typed URL in current tab |
| `Ctrl+K` / `Cmd+K` | Open / close Raycast-style Action Panel |
| `Alt+S` (`⌥+S`) | Put highlighted tab to sleep |
| `Alt+W` (`⌥+W`) | Close highlighted tab |
| `Alt+P` (`⌥+P`) | Pin / Unpin highlighted tab |
| `Alt+M` (`⌥+M`) | Mute / Unmute highlighted tab |
| `Esc` | Close Action Panel, or close Command Palette |

## Load Unpacked in Chrome

1. Open `chrome://extensions` in Chrome.
2. Enable **Developer mode** (top-right toggle).
3. Click **Load unpacked** and select this folder (`command-palette-chrome-extension`).
4. Press `Ctrl+Shift+K` (Windows/Linux) or `Cmd+Shift+K` (macOS) — or click the extension icon — on any page.

## Project Structure

```text
command-palette-chrome-extension/
├── manifest.json                 # Manifest V3 config & shortcut binding
├── background/
│   └── service-worker.js         # Hybrid overlay/popup launcher & tab APIs
├── shared/
│   ├── palette.css               # Auto dark/light glassmorphism & animations
│   └── palette-core.js           # Shared UI, fuzzy search, Action Panel & shortcuts
├── content/
│   └── overlay.js                # On-demand Shadow DOM overlay host
├── popup/
│   ├── popup.html                # Restricted-page fallback popup
│   └── popup.js                  # Popup bootstrapper
└── icons/                        # 16px, 48px, 128px PNG icons
```
