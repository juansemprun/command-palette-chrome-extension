'use strict';

const RESTRICTED_PREFIXES = [
  'chrome://',
  'chrome-extension://',
  'edge://',
  'about:',
  'view-source:',
  'devtools://',
  'https://chromewebstore.google.com',
  'https://chrome.google.com/webstore'
];

function isInjectableUrl(url) {
  if (!url || typeof url !== 'string') return false;
  const lower = url.toLowerCase();
  if (RESTRICTED_PREFIXES.some((prefix) => lower.startsWith(prefix))) {
    return false;
  }
  return lower.startsWith('http://') || lower.startsWith('https://');
}

async function openFallbackPalette(tab) {
  const windowId = tab?.windowId;

  // Prefer native extension popup when supported (Chrome 127+)
  if (typeof chrome.action.openPopup === 'function' && tab?.id != null) {
    try {
      await chrome.action.setPopup({ tabId: tab.id, popup: 'popup/popup.html' });
      await chrome.action.openPopup(windowId != null ? { windowId } : undefined);
      // Clear per-tab popup override so future clicks on normal pages still fire onClicked
      setTimeout(() => {
        chrome.action.setPopup({ tabId: tab.id, popup: '' }).catch(() => {});
      }, 400);
      return;
    } catch {
      try {
        await chrome.action.setPopup({ tabId: tab.id, popup: '' });
      } catch {
        // Ignore cleanup errors
      }
    }
  }

  // Fallback: centered compact popup window
  let left;
  let top;
  const width = 660;
  const height = 556;
  try {
    const win = await chrome.windows.getLastFocused();
    if (win && typeof win.left === 'number' && typeof win.width === 'number') {
      left = Math.round(win.left + (win.width - width) / 2);
      top = Math.round((win.top || 0) + Math.max(80, ((win.height || 700) - height) / 4));
    }
  } catch {
    // Use Chrome default placement
  }

  await chrome.windows.create({
    url: chrome.runtime.getURL('popup/popup.html?standalone=1'),
    type: 'popup',
    width,
    height,
    left,
    top,
    focused: true
  });
}

const injectedTabs = new Set();

chrome.tabs.onRemoved.addListener((tabId) => {
  injectedTabs.delete(tabId);
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo) => {
  if (changeInfo.status === 'loading') {
    injectedTabs.delete(tabId);
  }
});

async function toggleOverlayOnTab(tab) {
  if (!tab?.id || !isInjectableUrl(tab.url)) {
    await openFallbackPalette(tab);
    return;
  }

  // Pre-fetch tabs immediately in parallel with probe/injection so the overlay
  // avoids a second GET_TABS round-trip when opening.
  const tabsPromise = listTabs({ tab }).catch(() => null);

  // Fast path: content script is known to be injected in this tab
  if (injectedTabs.has(tab.id)) {
    try {
      const initialTabs = await tabsPromise;
      await chrome.tabs.sendMessage(tab.id, { type: 'TOGGLE_PALETTE', initialTabs });
      return;
    } catch {
      injectedTabs.delete(tab.id);
    }
  }

  try {
    const [, initialTabs] = await Promise.all([
      chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ['shared/palette-core.js', 'content/overlay.js']
      }),
      tabsPromise
    ]);
    injectedTabs.add(tab.id);
    await chrome.tabs.sendMessage(tab.id, { type: 'TOGGLE_PALETTE', initialTabs });
  } catch {
    injectedTabs.delete(tab.id);
    await openFallbackPalette(tab);
  }
}

chrome.action.onClicked.addListener(async (tab) => {
  await toggleOverlayOnTab(tab);
});

async function getActiveWindowContext(sender) {
  if (sender?.tab?.windowId != null) {
    return {
      activeTabId: sender.tab.id,
      currentWindowId: sender.tab.windowId
    };
  }

  try {
    const windows = await chrome.windows.getAll({ windowTypes: ['normal'], populate: true });
    const focusedNormal = windows.find((w) => w.focused) || windows[0];
    if (focusedNormal) {
      const activeTab = focusedNormal.tabs?.find((t) => t.active);
      return {
        activeTabId: activeTab?.id ?? null,
        currentWindowId: focusedNormal.id
      };
    }
  } catch {
    // Ignore and fall back
  }

  const [activeTab] = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
  return {
    activeTabId: activeTab?.id ?? null,
    currentWindowId: activeTab?.windowId ?? null
  };
}

function serializeTab(tab, currentWindowId) {
  return {
    id: tab.id,
    windowId: tab.windowId,
    index: tab.index,
    title: tab.title || tab.url || 'Untitled Tab',
    url: tab.url || '',
    favIconUrl: tab.favIconUrl || '',
    active: Boolean(tab.active && tab.windowId === currentWindowId),
    pinned: Boolean(tab.pinned),
    discarded: Boolean(tab.discarded),
    audible: Boolean(tab.audible),
    muted: Boolean(tab.mutedInfo?.muted),
    currentWindow: tab.windowId === currentWindowId
  };
}

async function listTabs(sender) {
  const { activeTabId, currentWindowId } = await getActiveWindowContext(sender);
  const allTabs = await chrome.tabs.query({});
  const extensionPopupPrefix = chrome.runtime.getURL('popup/');

  const tabs = allTabs
    .filter((tab) => !(tab.url && tab.url.startsWith(extensionPopupPrefix)))
    .map((tab) => serializeTab(tab, currentWindowId))
    .sort((a, b) => {
      if (a.active !== b.active) return a.active ? -1 : 1;
      if (a.currentWindow !== b.currentWindow) return a.currentWindow ? -1 : 1;
      return a.index - b.index;
    });

  return { ok: true, tabs, activeTabId, currentWindowId };
}

function normalizeUrl(raw) {
  const trimmed = (raw || '').trim();
  if (!trimmed) return null;
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

async function handleAction(message, sender) {
  const { action, tabId, url, query, currentTab } = message;
  const ctx = await getActiveWindowContext(sender);
  const targetTabId = tabId ?? ctx.activeTabId;

  switch (action) {
    case 'SWITCH_TAB': {
      const tab = await chrome.tabs.get(tabId);
      await chrome.tabs.update(tab.id, { active: true });
      await chrome.windows.update(tab.windowId, { focused: true });
      return { ok: true, closePalette: true };
    }

    case 'CLOSE_TAB': {
      if (targetTabId == null) return { ok: false, error: 'No tab selected' };
      const closingActive = targetTabId === ctx.activeTabId;
      await chrome.tabs.remove(targetTabId);
      return {
        ok: true,
        closePalette: closingActive,
        toast: 'Tab closed'
      };
    }

    case 'SLEEP_TAB': {
      if (targetTabId == null) return { ok: false, error: 'No tab selected' };
      const tab = await chrome.tabs.get(targetTabId);
      if (tab.active) {
        return { ok: false, error: 'Cannot sleep the active tab — switch tabs first' };
      }
      if (tab.discarded) {
        return { ok: true, toast: 'Tab is already sleeping' };
      }
      const discarded = await chrome.tabs.discard(tab.id);
      if (!discarded) {
        return { ok: false, error: 'Chrome could not put this tab to sleep' };
      }
      return { ok: true, toast: 'Tab put to sleep' };
    }

    case 'SLEEP_OTHER_TABS': {
      const allTabs = await chrome.tabs.query({});
      let count = 0;
      for (const tab of allTabs) {
        if (tab.active || tab.pinned || tab.discarded || tab.audible) continue;
        if (!tab.id) continue;
        try {
          const result = await chrome.tabs.discard(tab.id);
          if (result) count += 1;
        } catch {
          // Some internal tabs cannot be discarded; skip them
        }
      }
      return {
        ok: true,
        toast: count > 0
          ? `Put ${count} inactive ${count === 1 ? 'tab' : 'tabs'} to sleep`
          : 'No eligible tabs to put to sleep'
      };
    }

    case 'TOGGLE_PIN': {
      if (targetTabId == null) return { ok: false, error: 'No tab selected' };
      const tab = await chrome.tabs.get(targetTabId);
      const nextPinned = !tab.pinned;
      await chrome.tabs.update(tab.id, { pinned: nextPinned });
      return { ok: true, toast: nextPinned ? 'Tab pinned' : 'Tab unpinned' };
    }

    case 'TOGGLE_MUTE': {
      if (targetTabId == null) return { ok: false, error: 'No tab selected' };
      const tab = await chrome.tabs.get(targetTabId);
      const nextMuted = !tab.mutedInfo?.muted;
      await chrome.tabs.update(tab.id, { muted: nextMuted });
      return { ok: true, toast: nextMuted ? 'Tab muted' : 'Tab unmuted' };
    }

    case 'DUPLICATE_TAB': {
      if (targetTabId == null) return { ok: false, error: 'No tab selected' };
      await chrome.tabs.duplicate(targetTabId);
      return { ok: true, closePalette: true };
    }

    case 'RELOAD_TAB': {
      if (targetTabId == null) return { ok: false, error: 'No tab selected' };
      await chrome.tabs.reload(targetTabId);
      return { ok: true, closePalette: true };
    }

    case 'NEW_TAB': {
      const createOpts = { active: true };
      if (ctx.currentWindowId != null) createOpts.windowId = ctx.currentWindowId;
      await chrome.tabs.create(createOpts);
      if (ctx.currentWindowId != null) {
        await chrome.windows.update(ctx.currentWindowId, { focused: true }).catch(() => {});
      }
      return { ok: true, closePalette: true };
    }

    case 'NEW_INCOGNITO': {
      await chrome.windows.create({ incognito: true, focused: true });
      return { ok: true, closePalette: true };
    }

    case 'OPEN_URL': {
      const normalized = normalizeUrl(url);
      if (!normalized) return { ok: false, error: 'Invalid URL' };
      if (currentTab && ctx.activeTabId != null) {
        await chrome.tabs.update(ctx.activeTabId, { url: normalized });
      } else {
        const createOpts = { url: normalized, active: true };
        if (ctx.currentWindowId != null) createOpts.windowId = ctx.currentWindowId;
        await chrome.tabs.create(createOpts);
      }
      if (ctx.currentWindowId != null) {
        await chrome.windows.update(ctx.currentWindowId, { focused: true }).catch(() => {});
      }
      return { ok: true, closePalette: true };
    }

    case 'SEARCH_WEB': {
      const trimmed = (query || '').trim();
      if (!trimmed) return { ok: false, error: 'Empty search query' };
      const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(trimmed)}`;
      const createOpts = { url: searchUrl, active: true };
      if (ctx.currentWindowId != null) createOpts.windowId = ctx.currentWindowId;
      await chrome.tabs.create(createOpts);
      if (ctx.currentWindowId != null) {
        await chrome.windows.update(ctx.currentWindowId, { focused: true }).catch(() => {});
      }
      return { ok: true, closePalette: true };
    }

    default:
      return { ok: false, error: `Unknown action: ${action}` };
  }
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!message || typeof message.type !== 'string') return;

  if (message.type === 'GET_TABS') {
    (async () => {
      try {
        const result = await listTabs(sender);
        sendResponse(result);
      } catch (err) {
        sendResponse({ ok: false, error: err?.message || 'Failed to list tabs' });
      }
    })();
    return true;
  }

  if (message.type === 'EXECUTE_ACTION') {
    (async () => {
      try {
        const result = await handleAction(message, sender);
        sendResponse(result);
      } catch (err) {
        sendResponse({ ok: false, error: err?.message || 'Action failed' });
      }
    })();
    return true;
  }
});
