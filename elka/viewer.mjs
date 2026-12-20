import { openElka } from './scene.mjs';

const host = document.querySelector('#scene');
const play = document.querySelector('#play');
const elka = document.querySelector('#elka');
const music = document.querySelector('#music');
const home = document.querySelector('#home');
const track = document.querySelector('#holiday');
const status = document.querySelector('#status');
const canvas = document.querySelector('#particles');
const context = canvas.getContext('2d');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const initialView = { yaw: -.23, pitch: .09, distance: 216 };
const view = { ...initialView };
const pointers = new Map();
const snow = [];
let sparks = [];
let width = 0;
let height = 0;
let playing = false;
let saluteId = 0;
let audioContext;
let lastFrame = 0;

function readCamera() {
  const horizontal = view.distance * Math.cos(view.pitch);
  const x = horizontal * Math.sin(view.yaw);
  const y = view.distance * Math.sin(view.pitch);
  const z = horizontal * Math.cos(view.yaw);
  return { cam: { x, y, z }, f: { x: -x, y: -y, z: -z }, up: { x: 0, y: 1, z: 0 }, axis: 'Y' };
}

function zoom(scale) {
  view.distance = Math.max(108, Math.min(465, view.distance * scale));
}

host.addEventListener('pointerdown', event => {
  host.setPointerCapture(event.pointerId);
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
});
host.addEventListener('pointermove', event => {
  const previous = pointers.get(event.pointerId);
  if (!previous) return;
  const next = { x: event.clientX, y: event.clientY };
  const other = [...pointers].find(([id]) => id !== event.pointerId)?.[1];
  if (other) {
    const before = Math.hypot(previous.x - other.x, previous.y - other.y);
    const after = Math.hypot(next.x - other.x, next.y - other.y);
    if (after > 8 && before > 8) zoom(before / after);
  } else {
    view.yaw -= (next.x - previous.x) * .007;
    view.pitch = Math.max(-1.3, Math.min(1.3, view.pitch + (next.y - previous.y) * .007));
  }
  pointers.set(event.pointerId, next);
});
for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  host.addEventListener(name, event => pointers.delete(event.pointerId));
}
host.addEventListener('wheel', event => {
  event.preventDefault();
  zoom(Math.exp(event.deltaY * (event.deltaMode ? .035 : .0015)));
}, { passive: false });

play.addEventListener('click', () => {
  playing = !playing;
  play.setAttribute('aria-pressed', String(playing));
  play.textContent = playing ? '■ STOP' : '▶ PLAY';
});
home.addEventListener('click', () => Object.assign(view, initialView));

track.volume = .43;
for (const name of ['play', 'pause', 'ended']) {
  track.addEventListener(name, () => music.setAttribute('aria-pressed', String(!track.paused)));
}

function startMusic() {
  track.play().catch(() => music.setAttribute('aria-pressed', 'false'));
}
music.addEventListener('click', () => {
  if (track.paused) startMusic();
  else track.pause();
});

function resizeParticles() {
  width = canvas.clientWidth;
  height = canvas.clientHeight;
  const ratio = Math.min(devicePixelRatio || 1, 1.5);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  const count = Math.min(155, Math.max(54, Math.floor(width * height / 9500)));
  snow.length = 0;
  for (let i = 0; i < count; i++) {
    snow.push({
      x: Math.random() * width, y: Math.random() * height,
      phase: Math.random() * Math.PI * 2, speed: 13 + Math.random() * 31,
      radius: .55 + Math.random() * 1.65, alpha: .25 + Math.random() * .61,
    });
  }
}
window.addEventListener('resize', resizeParticles);
resizeParticles();

function drawSnow(dt, now) {
  for (const flake of snow) {
    if (!reducedMotion) {
      flake.y = (flake.y + flake.speed * dt) % height;
      const wind = 6 + 13 * Math.sin(now * .0009 + flake.phase);
      flake.x = (flake.x + wind * dt + width) % width;
    }
    context.fillStyle = `rgba(230,246,255,${flake.alpha})`;
    context.beginPath();
    context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
    context.fill();
  }
}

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

function launch(x, y, hue) {
  playCrack();
  if (reducedMotion) return;
  for (let i = 0; i < 62; i++) {
    const angle = 2 * Math.PI * i / 62 + Math.random() * .21;
    const speed = 28 + Math.random() * Math.min(width * .24, 195);
    sparks.push({
      x: x * width, y: y * height,
      vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
      hue: hue + Math.random() * 46, age: 0, life: .65 + Math.random() * .85,
    });
  }
}

function drawSparks(dt) {
  sparks = sparks.filter(spark => spark.age < spark.life);
  context.lineWidth = 1.4;
  for (const spark of sparks) {
    spark.age += dt;
    spark.x += spark.vx * dt;
    spark.y += spark.vy * dt;
    spark.vy += 38 * dt;
    const alpha = Math.max(0, 1 - spark.age / spark.life);
    context.strokeStyle = `hsla(${spark.hue}, 100%, 73%, ${alpha})`;
    context.beginPath();
    context.moveTo(spark.x - spark.vx * .052, spark.y - spark.vy * .052);
    context.lineTo(spark.x, spark.y);
    context.stroke();
  }
}

function frame(now) {
  const dt = Math.min(.05, (now - (lastFrame || now)) / 1000);
  lastFrame = now;
  if (playing) view.yaw += dt * .34;
  context.clearRect(0, 0, width, height);
  drawSnow(dt, now);
  drawSparks(dt);
  requestAnimationFrame(frame);
}

try {
  const scene = await openElka(host, readCamera, () => true);
  elka.addEventListener('click', () => {
    const active = scene.toggle();
    const id = ++saluteId;
    if (!active) {
      sparks = [];
      return;
    }
    startMusic();
    try {
      const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
      if (Audio) {
        audioContext ??= new Audio();
        audioContext.resume().catch(() => {});
      }
    } catch (error) {
      console.warn('Звук салюта недоступен', error);
    }
    for (const [delay, x, y, hue] of [[100, .21, .35, 29], [490, .79, .29, 325], [950, .78, .49, 172]]) {
      setTimeout(() => {
        if (id === saluteId) launch(x, y, hue);
      }, delay);
    }
  });
  for (const button of [play, elka, home]) button.disabled = false;
  status.hidden = true;
  requestAnimationFrame(frame);
} catch (error) {
  console.error(error);
  document.body.classList.add('scene-error');
  status.textContent = 'Не удалось открыть 3D-ёлку. Обнови страницу или попробуй другой браузер.';
}
