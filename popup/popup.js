'use strict';

document.addEventListener('DOMContentLoaded', async () => {
  const params = new URLSearchParams(window.location.search);
  if (params.get('standalone') === '1') {
    document.body.classList.add('cp-standalone');
  }

  const container = document.getElementById('app');
  if (!container || !globalThis.CommandPaletteUI) return;

  const ui = new globalThis.CommandPaletteUI({
    container,
    mode: 'popup',
    onClose: () => window.close()
  });

  await ui.open();
});
