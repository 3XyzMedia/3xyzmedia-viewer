(() => {
  const script = document.currentScript;
  const sceneUrl = new URL('./index.html', script.src);
  const modes = new Set(['earth', 'far', 'terminator', 'cycle', 'angle', 'stars']);
  const search = new URLSearchParams(location.search);
  const bar = document.getElementById('fxShortcuts');
  const studio = script.hasAttribute('data-studio');
  let dialog;
  let frame;
  let opener;
  let mode = '';
  let mountObserver;
  const button = document.createElement('button');
  button.type = 'button';
  button.id = 'moonShortcut63';
  button.textContent = 'Луна';
  button.setAttribute('aria-haspopup', 'dialog');
  button.addEventListener('click', () => open(mode));

  function mount() {
    if (!bar || !mode) return;
    if (button.parentNode !== bar) bar.append(button);
    if (bar.hidden) bar.hidden = false;
  }

  function setShortcut(value) {
    mode = modes.has(value) ? value : '';
    if (mode && bar) {
      if (!mountObserver) {
        mountObserver = new MutationObserver(mount);
        mountObserver.observe(bar, { childList: true, attributes: true, attributeFilter: ['hidden'] });
      }
      mount();
    } else {
      mountObserver?.disconnect();
      mountObserver = null;
      const wasMounted = button.parentNode === bar;
      button.remove();
      if (wasMounted && !bar.childElementCount) bar.hidden = true;
    }
  }

  function open(view = 'earth') {
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.id = 'moonDialog63';
      dialog.setAttribute('aria-label', 'Другая сторона Луны');
      dialog.innerHTML = '<header><span>3XyzMedia · Луна</span><button type="button">Закрыть</button></header><iframe title="Лунная сцена" allow="fullscreen"></iframe>';
      frame = dialog.querySelector('iframe');
      dialog.querySelector('button').addEventListener('click', () => dialog.close());
      dialog.addEventListener('close', () => {
        frame.removeAttribute('src');
        opener?.focus();
      });
      document.body.append(dialog);
    }
    const url = new URL(sceneUrl);
    url.searchParams.set('view', modes.has(view) ? view : 'earth');
    opener = document.activeElement;
    frame.src = url.href;
    if (!dialog.open) dialog.showModal();
  }

  if (studio) {
    window.xyzMoon63 = { open, setShortcut, get selection() { return mode || '0'; } };
  } else {
    setShortcut(search.get('moonfx'));
  }
})();
