/* Seedbound in the browser: runs the original Pocket 32 cartridge in Kernelcade's
   Pocket 32 core (assets/play/pocket32.wasm), with keyboard, touch and gamepad controls. */
'use strict';

const canvas = document.getElementById('screen');
const ctx = canvas.getContext('2d');
const gameStatus = document.getElementById('status');
const soundButton = document.getElementById('sound');
const image = ctx.createImageData(240, 160);
const FRAME_MS = 1000 / (16777216 / 280896);   // the Pocket 32 runs at about 59.73 frames a second

// Pocket 32 button bits (the same as the hardware's key register).
const BIT = { A: 1, B: 2, SELECT: 4, START: 8, RIGHT: 16, LEFT: 32, UP: 64, DOWN: 128, R: 256, L: 512 };
const KEYS = {
  ArrowRight: 'RIGHT', ArrowLeft: 'LEFT', ArrowUp: 'UP', ArrowDown: 'DOWN',
  KeyX: 'A', Space: 'A', KeyZ: 'B', KeyS: 'R', KeyA: 'L',
  Enter: 'START', ShiftLeft: 'SELECT', ShiftRight: 'SELECT', Backspace: 'SELECT',
};
let keyboard = 0, touch = 0;
// A quick tap can start and end between two frames, so the game would never see it.
// Every new press is also kept here for the next few frames.
let pulse = 0, pulseFrames = 0;
function latch(bits) { pulse |= bits; pulseFrames = 3; }
let core = null;

function showError(error) {
  gameStatus.textContent = 'Seedbound could not load. Reload to try again.';
  console.error(error);
}

// ---- Keyboard ----
window.addEventListener('keydown', e => {
  const b = KEYS[e.code];
  if (!b) return;
  e.preventDefault();
  keyboard |= BIT[b];
  latch(BIT[b]);
  startSound();
});
window.addEventListener('keyup', e => {
  const b = KEYS[e.code];
  if (b) { e.preventDefault(); keyboard &= ~BIT[b]; }
});
window.addEventListener('blur', () => { keyboard = 0; touch = 0; for (const b of held.values()) b.classList.remove('held'); held.clear(); });

// ---- Touch buttons ----
const held = new Map();
function touchMask() {
  let m = 0;
  for (const b of held.values()) m |= BIT[b.dataset.input];
  touch = m;
}
for (const button of document.querySelectorAll('[data-input]')) {
  button.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    e.preventDefault();
    button.setPointerCapture(e.pointerId);
    held.set(e.pointerId, button);
    button.classList.add('held');
    touchMask();
    latch(BIT[button.dataset.input]);
    startSound();
  });
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    button.addEventListener(name, e => {
      const b = held.get(e.pointerId);
      if (!b) return;
      held.delete(e.pointerId);
      if (![...held.values()].includes(b)) b.classList.remove('held');
      touchMask();
    });
  }
}

// ---- Gamepads (standard layout: bottom face button = A, right = B) ----
function gamepadMask() {
  let m = 0;
  for (const pad of (navigator.getGamepads ? navigator.getGamepads() : [])) {
    if (!pad) continue;
    const p = i => pad.buttons[i] && pad.buttons[i].pressed;
    if (p(0)) m |= BIT.A;
    if (p(1) || p(2)) m |= BIT.B;
    if (p(4) || p(6)) m |= BIT.L;
    if (p(5) || p(7)) m |= BIT.R;
    if (p(8)) m |= BIT.SELECT;
    if (p(9)) m |= BIT.START;
    const ax = pad.axes[0] || 0, ay = pad.axes[1] || 0;
    if (p(12) || ay < -0.5) m |= BIT.UP;
    if (p(13) || ay > 0.5) m |= BIT.DOWN;
    if (p(14) || ax < -0.5) m |= BIT.LEFT;
    if (p(15) || ax > 0.5) m |= BIT.RIGHT;
  }
  return m;
}

// ---- Sound: the core makes 48,000 stereo samples a second; we play them from a small queue. ----
let audio = null, queue = null, qRead = 0, qWrite = 0;
const QUEUE = 16384;                      // stereo frames (about a third of a second)
function queued() { return (qWrite - qRead + QUEUE) % QUEUE; }
function startSound() {
  if (soundButton.dataset.muted === 'yes') return;
  // Safari and other WebKit browsers can leave the sound paused ("suspended") even after a tap,
  // or pause it again when the tab goes to the background. Each tap tries to wake it back up.
  if (audio) { if (audio.state === 'suspended') audio.resume().catch(() => {}); return; }
  try {
    audio = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 48000 });
  } catch (e) {
    audio = new (window.AudioContext || window.webkitAudioContext)();
  }
  queue = new Float32Array(QUEUE * 2);
  const node = audio.createScriptProcessor(1024, 0, 2);
  const step = 48000 / audio.sampleRate;  // if the device won't do 48 kHz, stretch to fit
  let pos = 0;
  node.onaudioprocess = e => {
    const l = e.outputBuffer.getChannelData(0), r = e.outputBuffer.getChannelData(1);
    for (let i = 0; i < l.length; i++) {
      if (queued() > 1) {
        l[i] = queue[qRead * 2]; r[i] = queue[qRead * 2 + 1];
        pos += step;
        while (pos >= 1 && queued() > 1) { qRead = (qRead + 1) % QUEUE; pos -= 1; }
      } else { l[i] = r[i] = 0; }
    }
  };
  node.connect(audio.destination);
  if (audio.state === 'suspended') audio.resume().catch(() => {});
  soundButton.textContent = 'Sound on';
  soundButton.setAttribute('aria-pressed', 'true');
}
soundButton.addEventListener('click', () => {
  if (audio && audio.state === 'running') {
    audio.suspend(); soundButton.dataset.muted = 'yes';
    soundButton.textContent = 'Sound off'; soundButton.setAttribute('aria-pressed', 'false');
  } else if (audio) {
    audio.resume(); soundButton.dataset.muted = '';
    soundButton.textContent = 'Sound on'; soundButton.setAttribute('aria-pressed', 'true');
  } else {
    soundButton.dataset.muted = ''; startSound();
  }
});
function pushAudio(samples) {
  if (!audio || audio.state !== 'running') return;
  for (let i = 0; i + 1 < samples.length; i += 2) {
    if (queued() >= QUEUE - 2) break;      // the queue is full: drop rather than lag behind
    queue[qWrite * 2] = samples[i] / 32768;
    queue[qWrite * 2 + 1] = samples[i + 1] / 32768;
    qWrite = (qWrite + 1) % QUEUE;
  }
}

// ---- The main loop: run whole frames at the console's own speed. ----
let last = 0, owed = 0;
function draw() {
  const src = core.screen(), dst = image.data;
  for (let i = 0; i < dst.length; i += 4) {
    dst[i] = src[i] | (src[i] >> 5);
    dst[i + 1] = src[i + 1] | (src[i + 1] >> 5);
    dst[i + 2] = src[i + 2] | (src[i + 2] >> 5);
    dst[i + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
}
function tick(now) {
  requestAnimationFrame(tick);
  if (document.hidden) { last = now; return; }
  owed += Math.min(now - (last || now), 100);  // after a long pause, don't race to catch up
  last = now;
  let ran = 0;
  while (owed >= FRAME_MS && ran < 4) {
    core.keys(keyboard | touch | pulse | gamepadMask());
    if (pulseFrames && --pulseFrames === 0) pulse = 0;
    core.frame();
    pushAudio(core.drain());
    owed -= FRAME_MS;
    ran++;
  }
  if (ran) draw();
}

async function start() {
  try {
    const [c, rom] = await Promise.all([
      createPocket32Core('/assets/play/pocket32.wasm?v=1'),
      fetch('/assets/play/seedbound.gba?v=3').then(r => {
        if (!r.ok) throw new Error('ROM request failed: ' + r.status);
        return r.arrayBuffer();
      }),
    ]);
    if (!c.load(new Uint8Array(rom))) throw new Error('not a Pocket 32 ROM');
    core = c;
    gameStatus.textContent = '';
    requestAnimationFrame(tick);
  } catch (error) {
    showError(error);
  }
}

start();
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/play-sw.js', { scope: '/play' }).catch(console.warn);
}
