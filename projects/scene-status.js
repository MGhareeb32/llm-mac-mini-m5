(() => {
  const panel = document.createElement('div');
  panel.className = 'viewer-status viewer-opening glass';
  const preview = new Image();
  preview.src = 'preview.webp';
  preview.alt = 'Still preview of this project';
  const text = document.createElement('span');
  text.setAttribute('role', 'status');
  const retry = document.createElement('button');
  retry.type = 'button';
  retry.textContent = 'Retry viewer';
  retry.hidden = true;
  retry.onclick = () => location.reload();
  panel.append(preview, text, retry);
  document.body.append(panel);
  let timeout;
  let failed = false;
  function loading(message) {
    if (failed) return;
    text.textContent = message;
    panel.hidden = false;
    retry.hidden = true;
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      text.textContent = 'Still waiting for the scene…';
      retry.hidden = false;
    }, 20000);
  }
  function fail(message) {
    clearTimeout(timeout);
    failed = true;
    text.textContent = message;
    panel.hidden = false;
    retry.hidden = false;
    preview.hidden = false;
    panel.classList.add('viewer-error');
    document.body.dataset.ready = '0';
  }
  function sync() {
    if (document.body.dataset.ready === '1') {
      failed = false;
      panel.classList.remove('viewer-error');
      clearTimeout(timeout);
      panel.hidden = true;
      panel.classList.remove('viewer-opening');
      preview.hidden = true;
    } else if (!failed && panel.hidden) {
      loading('Opening scene…');
    }
  }
  new MutationObserver(sync).observe(document.body, { attributes: true, attributeFilter: ['data-ready'] });
  document.addEventListener('webglcontextcreationerror', () => fail('WebGL 2 could not start. Check graphics acceleration in your browser, then retry.'), true);
  document.addEventListener('webglcontextlost', () => fail('The graphics context was lost. Retry to reopen the scene.'), true);
  window.addEventListener('error', event => {
    if (!failed && (event.target instanceof HTMLScriptElement || event.error)) fail('The viewer could not start. Retry to load its files again.');
  }, true);
  window.addEventListener('unhandledrejection', () => {
    if (!failed && document.body.dataset.ready !== '1') fail('The scene could not be loaded. Check your connection and retry.');
  });
  window.projectScene = {
    fail, loading,
    progress(event) {
      if (document.body.dataset.ready === '1') return;
      const message = 'Loading model · ' + (event.loaded / 1048576).toFixed(1) + ' MiB';
      if (!failed && text.textContent !== message) loading(message);
    },
    pixelRatio() {
      return Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(1600000 / Math.max(1, innerWidth * innerHeight)));
    }
  };
  loading('Opening 3D viewer…');
  if (!HTMLScriptElement.supports?.('importmap')) fail('This viewer needs a browser with JavaScript module maps and WebGL 2.');
})();
