(() => {
  if (!navigator.serviceWorker || !window.isSecureContext || location.protocol === 'file:') return;
  const worker = new URL('service-worker.js', document.currentScript.src);
  navigator.serviceWorker.register(worker, { updateViaCache: 'none' }).catch(() => {
    // The app remains usable online if Safari cannot prepare the offline copy.
  });
})();
