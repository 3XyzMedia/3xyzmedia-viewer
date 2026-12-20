import { openElka } from './scene-vk.mjs';

const viewer = window.XYZViewer;
const enabled = () => document.querySelector('#fxToggle').getAttribute('aria-pressed') !== 'false';
const shots = [[0,.22,.38],[440,.78,.31],[940,.72,.48]];
let saluteId = 0;
let audioContext;

function playCrack() {
  if (audioContext?.state !== 'running') return;
  const length = Math.floor(audioContext.sampleRate * .5);
  const buffer = audioContext.createBuffer(1, length, audioContext.sampleRate);
  const samples = buffer.getChannelData(0);
  let low = 0;
  for (let i = 0; i < length; i++) {
    low = low * .84 + (Math.random() * 2 - 1) * .16;
    samples[i] = low * Math.exp(-13 * i / length);
  }
  const source = audioContext.createBufferSource();
  const gain = audioContext.createGain();
  source.buffer = buffer;
  gain.gain.value = .36;
  source.connect(gain).connect(audioContext.destination);
  source.start();
}

function salute(config) {
  if (config.elkaSalute === false || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const id = ++saluteId;
  if (config.elkaSaluteSound !== false) {
    try {
      const Context = globalThis.AudioContext || globalThis.webkitAudioContext;
      if (Context) {
        audioContext ??= new Context();
        audioContext.resume().catch(() => {});
      }
    } catch (error) {
      console.warn('Звук салюта недоступен', error);
    }
  }
  for (const [delay, x, y] of shots) {
    setTimeout(() => {
      if (id !== saluteId || !enabled()) return;
      const onBurst = () => { if (id === saluteId) playCrack(); };
      window.dispatchEvent(new CustomEvent('xyz-elka-firework',{detail:{x,y,onBurst}}));
    }, delay);
  }
}

export async function openPublicElka(host, readCamera, source) {
  const panel = document.createElement('aside');
  panel.id = 'elkaCountdown';
  panel.hidden = true;
  panel.innerHTML = '<span id="elkaCaption">До Нового года</span><time id="elkaDigits"></time>';
  document.body.append(panel);
  const scene = await openElka(host, readCamera, enabled, {source,mountAfter:true});
  let config = {};
  window.clock49 = {
    apply(state = {}) { config = state || {}; scene.apply(config); },
    refresh: scene.refresh,
    toggle(id) {
      if (id !== 21 || !enabled()) return;
      if (scene.toggle()) {
        const track = document.querySelector('#viewerAudio');
        if (viewer.params.get('musicui') !== '0' && track.paused) document.querySelector('#mp3').click();
        salute(config);
      } else saluteId++;
    },
  };
  window.meshFX37 = scene.connectEffects(
    () => import('../v50/mesh-fx52.js?v=69.1'),
    new URL('../v19/LABEL_RGB_20000.xyzrgb.bin', import.meta.url),
  );
  window.addEventListener('xyz-viewer-fx-off', () => { saluteId++; scene.refresh(); });
  window.addEventListener('xyz-viewer-fx-on', scene.refresh);
  return scene.draw;
}
