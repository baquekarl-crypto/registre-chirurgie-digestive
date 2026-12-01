(() => {
  const key = 'registre-app-color';
  const choices = document.querySelectorAll('input[name=app-color]');
  function applyColor(value) {
    const color = ['bleu', 'prune', 'terre', 'ardoise'].includes(value) ? value : 'vert';
    document.documentElement.dataset.color = color;
    for (const choice of choices) choice.checked = choice.value === color;
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
    if (accent) document.querySelector('meta[name="theme-color"]').content = accent;
  }
  function loadColor() {
    try { applyColor(localStorage.getItem(key)); } catch { applyColor('vert'); }
  }
  loadColor();
  window.addEventListener('pageshow', event => { if (event.persisted) loadColor(); });
  window.addEventListener('storage', event => { if (event.key === key || event.key === null) loadColor(); });
  for (const selector of choices) selector.addEventListener('change', () => {
    applyColor(selector.value);
    try { localStorage.setItem(key, selector.value); } catch { /* Available for this session. */ }
  });
  if (!navigator.serviceWorker || !window.isSecureContext || location.protocol === 'file:') return;
  const worker = new URL('service-worker.js', document.currentScript.src);
  navigator.serviceWorker.register(worker, { updateViaCache: 'none' }).catch(() => {
    // The app remains usable online if Safari cannot prepare the offline copy.
  });
})();
