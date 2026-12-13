(() => {
  const script = document.currentScript;
  const studio = script.hasAttribute('data-studio');
  const moonFolder = new URL('./', script.src);
  const modelUrl = 'https://3xyzmedia.github.io/3xyzmedia-viewer/moon/Moon.glb';
  const actions = new Map([
    ['open','Луна'], ['earth','С Земли'], ['far','Обратная сторона'],
    ['terminator','Терминатор'], ['angle','Ракурс'], ['light','Лунный свет'],
    ['cycle','Месяц за 26 с'], ['stars','Полёт сквозь звёзды'],
  ]);
  const defaultMoon = ['earth','far','terminator','angle','light','cycle','stars'];
  const query = new URLSearchParams(location.search);
  const isMoon = query.get('model') === modelUrl;
  const oldMode = query.get('moonfx');
  const bar = document.getElementById('fxShortcuts');
  const buttons = new Map();
  let explicitSelection = query.has('moonbuttons');
  let selected = explicitSelection
    ? [...actions.keys()].filter(key => query.get('moonbuttons').split(',').includes(key))
    : studio ? (isMoon ? defaultMoon : ['open']) : actions.has(oldMode) ? ['open'] : [];
  if (isMoon) document.documentElement.classList.add('xyz-native-moon');

  function encodeCameraState(url) {
    const raw = url.searchParams.get('v');
    if (!raw) return;
    if (raw[0] !== 'j') {
      url.searchParams.delete('v');
      return;
    }
    try {
      const encoded = raw.slice(1).replace(/-/g,'+').replace(/_/g,'/');
      const state = JSON.parse(atob(encoded.padEnd(Math.ceil(encoded.length / 4) * 4, '=')));
      Object.assign(state, {p:[0,0,0],m:[0,0,0],o:[90,0,0],d:236,u:'Y',l:0,dl:0,b:0,ef:0,fxButtons:[]});
      state.zt = 1;
      delete state.tour;
      delete state.clock;
      url.searchParams.set('v','j'+btoa(JSON.stringify(state).replace(/[\u007f-\uffff]/g,
        character => '\\u'+character.charCodeAt(0).toString(16).padStart(4,'0')))
        .replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''));
    } catch {
      url.searchParams.delete('v');
    }
  }

  function goToMoon(action) {
    const source = new URL(studio ? window.currentShareUrl() : location.href);
    const target = studio ? source : new URL('../v50/', moonFolder);
    if (!studio) target.search = source.search;
    encodeCameraState(target);
    target.searchParams.set('model',modelUrl);
    target.searchParams.set('moonstart',action);
    target.searchParams.set('moonbuttons', selected.length === 1 && selected[0] === 'open'
      ? (studio && !explicitSelection ? defaultMoon.join(',') : (!studio && actions.has(oldMode) ? defaultMoon.join(',') : 'open'))
      : api.serial);
    target.searchParams.delete('moonfx');
    target.searchParams.set('ui',studio?'full':'locked');
    target.searchParams.set('fxlab',studio?'1':'0');
    location.assign(target);
  }

  function stars() {
    if (studio) {
      document.getElementById('flightToggle')?.click();
    } else {
      if(window.xyzViewerFlight64) window.xyzViewerFlight64.toggle();
      else if(window.XYZViewer) window.XYZViewer.state.sk='flight';
    }
    updatePressed();
  }

  function launch(action) {
    if (!actions.has(action)) return;
    if (!isMoon) {
      if (action === 'stars') {
        stars();
        return;
      }
      goToMoon(action === 'open' && actions.has(oldMode) && oldMode !== 'open' ? oldMode : action);
      return;
    }
    if (action === 'stars') stars();
    else window.xyzMoonNative64?.launch(action);
  }

  function updatePressed() {
    const nativeMoon = window.xyzMoonNative64;
    for (const [action, button] of buttons) {
      if (action === 'open' && !isMoon) continue;
      const active = action === 'light' ? nativeMoon?.light :
        action === 'stars' ? (studio ? document.getElementById('skyMode')?.value === 'flight' : window.xyzViewerFlight64?.active) :
          nativeMoon?.mode === action;
      button.setAttribute('aria-pressed',String(!!active));
      button.disabled = isMoon && !nativeMoon && action !== 'stars';
    }
  }

  function mount() {
    if (!bar) return;
    for (const [action, button] of buttons) {
      if (!selected.includes(action)) button.remove();
    }
    for (const action of selected) {
      if (!buttons.has(action)) {
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.moonEffect = action;
        button.textContent = actions.get(action);
        button.addEventListener('click', () => launch(action));
        buttons.set(action,button);
      }
      const button = buttons.get(action);
      if (button.parentNode !== bar) bar.append(button);
    }
    const hide = bar.childElementCount === 0;
    if (bar.hidden !== hide) bar.hidden = hide;
    updatePressed();
  }

  let initialized = false;
  const api = {
    isMoon,
    actions,
    launch,
    set(values) {
      explicitSelection = true;
      selected = [...actions.keys()].filter(key => values.includes(key));
      mount();
    },
    get selected() { return [...selected]; },
    get serial() { return selected.join(',') || '0'; },
    get initialLight() { return query.get('moonlight') !== '0'; },
    initialize() {
      if(initialized||!window.xyzMoonNative64)return;
      initialized=true;
      const start = query.get('moonstart');
      if (start === 'stars') {
        window.xyzMoonNative64?.launch('earth',false);
        if (studio ? document.getElementById('skyMode')?.value !== 'flight' : !window.xyzViewerFlight64?.active) stars();
      } else if (['far','terminator','angle','cycle'].includes(start)) {
        window.xyzMoonNative64?.launch('earth',false);
        launch(start);
      } else if (start === 'light') {
        window.xyzMoonNative64?.launch('earth',false);
        launch('light');
      } else if (start || !query.has('v')) {
        window.xyzMoonNative64?.launch('earth',false);
      }
      updatePressed();
    },
  };
  window.xyzMoon64 = api;
  if (bar) new MutationObserver(mount).observe(bar,{childList:true,attributes:true,attributeFilter:['hidden']});
  window.addEventListener('xyz-moon-mode64',updatePressed);
  window.addEventListener('xyz-viewer-flight64',updatePressed);
  document.getElementById('skyMode')?.addEventListener('change',updatePressed);
  document.getElementById('flightToggle')?.addEventListener('click',updatePressed);
  mount();
  if (isMoon && !studio) {
    if (window.xyzMoonNative64) api.initialize();
    else window.addEventListener('xyz-viewer-loaded',()=>api.initialize(),{once:true});
  }
})();
