'use strict';

(function initCommandPaletteOverlay() {
  if (globalThis.__commandPaletteOverlayInitialized) return;
  globalThis.__commandPaletteOverlayInitialized = true;

  const HOST_ID = 'command-palette-ext-host';
  let hostEl = null;
  let shadowRoot = null;
  let backdropEl = null;
  let paletteUI = null;
  let isOpen = false;
  let isAnimatingClose = false;
  let previouslyFocused = null;
  let cssReadyPromise = null;

  function ensureMounted() {
    if (hostEl && document.documentElement.contains(hostEl)) {
      return cssReadyPromise;
    }

    hostEl = document.createElement('div');
    hostEl.id = HOST_ID;
    hostEl.style.all = 'initial';
    hostEl.style.position = 'fixed';
    hostEl.style.inset = '0';
    hostEl.style.zIndex = '2147483647';
    hostEl.style.pointerEvents = 'none';

    shadowRoot = hostEl.attachShadow({ mode: 'open' });

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = chrome.runtime.getURL('shared/palette.css');

    cssReadyPromise = new Promise((resolve) => {
      link.addEventListener('load', resolve, { once: true });
      link.addEventListener('error', resolve, { once: true });
      // Safety fallback in case stylesheet load event already fired
      setTimeout(resolve, 120);
    });

    backdropEl = document.createElement('div');
    backdropEl.className = 'cp-backdrop';
    backdropEl.style.display = 'none';

    backdropEl.addEventListener('mousedown', (e) => {
      if (e.target === backdropEl) {
        closeOverlay();
      }
    });

    shadowRoot.append(link, backdropEl);

    paletteUI = new globalThis.CommandPaletteUI({
      container: backdropEl,
      mode: 'overlay',
      onClose: closeOverlay
    });

    document.documentElement.appendChild(hostEl);
    return cssReadyPromise;
  }

  async function openOverlay(initialTabs = null) {
    const cssReady = ensureMounted();
    if (isOpen && !isAnimatingClose) return;

    isAnimatingClose = false;
    isOpen = true;
    previouslyFocused = document.activeElement;

    // Render tab items in parallel with stylesheet loading
    await Promise.all([cssReady, paletteUI.open(initialTabs)]);

    if (!isOpen || isAnimatingClose) return;

    hostEl.style.pointerEvents = 'auto';
    backdropEl.style.display = 'flex';
    backdropEl.classList.remove('cp-closing');

    // Flush initial styles so entrance transitions start on the very first frame
    void backdropEl.offsetWidth;
    backdropEl.classList.add('cp-open');
    paletteUI.focusInput();
  }

  function closeOverlay() {
    if (!isOpen || isAnimatingClose || !backdropEl) return;

    isAnimatingClose = true;
    backdropEl.classList.remove('cp-open');
    backdropEl.classList.add('cp-closing');

    const finishClose = () => {
      if (!isAnimatingClose) return;
      isAnimatingClose = false;
      isOpen = false;
      backdropEl.classList.remove('cp-closing');
      backdropEl.style.display = 'none';
      if (hostEl) hostEl.style.pointerEvents = 'none';

      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        try {
          previouslyFocused.focus({ preventScroll: true });
        } catch {
          // Ignore focus restoration errors
        }
      }
      previouslyFocused = null;
    };

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      finishClose();
    } else {
      setTimeout(finishClose, 140);
    }
  }

  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (message?.type === 'TOGGLE_PALETTE') {
      (async () => {
        if (isOpen && !isAnimatingClose) {
          closeOverlay();
        } else {
          await openOverlay(message.initialTabs || null);
        }
        sendResponse({ ok: true, open: isOpen });
      })();
      return true;
    }
  });

  // Pre-mount Shadow DOM and begin loading palette.css immediately upon injection
  // so stylesheet loading overlaps with the incoming TOGGLE_PALETTE message.
  ensureMounted();
})();
