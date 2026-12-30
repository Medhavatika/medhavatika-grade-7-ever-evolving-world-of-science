/**
 * Pure Web Audio API procedural sound effects engine.
 * - Zero external audio files, zero API keys, works 100% offline.
 * - Respects user mute preference stored in localStorage.
 */

let audioCtx = null;
const MUTE_KEY = 'medhavatika_sfx_muted';

export function isSfxMuted() {
  try {
    return window.localStorage.getItem(MUTE_KEY) === '1';
  } catch {
    return false;
  }
}

export function setSfxMuted(muted) {
  try {
    window.localStorage.setItem(MUTE_KEY, muted ? '1' : '0');
  } catch {
    // ignore
  }
}

function getCtx() {
  if (typeof window === 'undefined' || isSfxMuted()) return null;
  const AudioCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtor) return null;
  if (!audioCtx) {
    audioCtx = new AudioCtor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function tone(freq, duration, { type = 'sine', volume = 0.08, delay = 0, freqEnd = null } = {}) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (freqEnd !== null) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
  }
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

/** Crisp subtle tap for any tab, card, or button */
export function playTabClick() {
  tone(640, 0.07, { type: 'triangle', volume: 0.065, freqEnd: 520 });
}

/** Soft airy paper swoosh-tick for flipbook pages */
export function playPageFlip() {
  tone(380, 0.09, { type: 'sine', volume: 0.05, freqEnd: 620 });
  tone(520, 0.06, { type: 'triangle', volume: 0.03, delay: 0.04, freqEnd: 340 });
}

/** Musical chime for Science Evolution Universe nodes */
export function playNodePop(index = 0) {
  const scale = [523.25, 587.33, 659.25, 783.99, 880, 987.77];
  const f = scale[index % scale.length];
  tone(f, 0.16, { type: 'sine', volume: 0.08, freqEnd: f * 1.03 });
}

/** Airy swoosh for Sky Glider launch */
export function playLaunch() {
  tone(220, 0.28, { type: 'triangle', volume: 0.08, freqEnd: 620 });
  tone(160, 0.22, { type: 'sine', volume: 0.05, delay: 0.05, freqEnd: 440 });
}

/** Bright bell ding for passing a golden ring */
export function playRingDing() {
  tone(880, 0.18, { type: 'sine', volume: 0.085 });
  tone(1318.5, 0.22, { type: 'sine', volume: 0.06, delay: 0.05 });
}

/** Sparkling chime for catching a star */
export function playStarChime() {
  tone(1046.5, 0.12, { type: 'triangle', volume: 0.07 });
  tone(1567.98, 0.18, { type: 'sine', volume: 0.065, delay: 0.06 });
}

/** Realistic watery plop when dripping into Indicator Tank */
export function playDropSplash() {
  tone(320, 0.12, { type: 'sine', volume: 0.09, freqEnd: 780 });
  tone(540, 0.06, { type: 'sine', volume: 0.035, delay: 0.05, freqEnd: 420 });
}

/** Gentle swirl tick for mixer speed / sliders */
export function playStirSwirl() {
  tone(290, 0.06, { type: 'sine', volume: 0.04, freqEnd: 380 });
}

/** Tactile mechanical snap for Circuit Flow switch */
export function playSwitchClick(on = true) {
  tone(on ? 520 : 340, 0.055, { type: 'square', volume: 0.04, freqEnd: on ? 720 : 220 });
}

/** Warning buzz when bulb filament blows */
export function playZapWarn() {
  tone(150, 0.28, { type: 'sawtooth', volume: 0.055, freqEnd: 72 });
  tone(110, 0.2, { type: 'square', volume: 0.04, delay: 0.08, freqEnd: 60 });
}

/** Hollow glass-cork pop when snapping jar lid */
export function playLidSnap(on = true) {
  tone(on ? 410 : 560, 0.09, { type: 'triangle', volume: 0.075, freqEnd: on ? 240 : 760 });
}

/** Shimmering chrono-warp swoosh when changing Time Machine era */
export function playTimeWarp() {
  tone(260, 0.22, { type: 'sine', volume: 0.06, freqEnd: 780 });
  tone(520, 0.26, { type: 'triangle', volume: 0.045, delay: 0.06, freqEnd: 1040 });
}

/** Sonar ping for Atomic GPS satellite */
export function playGpsPing() {
  tone(1180, 0.22, { type: 'sine', volume: 0.075 });
  tone(1180, 0.16, { type: 'sine', volume: 0.035, delay: 0.18 });
}

/** Cheerful pop for Future City upgrades */
export function playBuildPop(active = true) {
  tone(active ? 480 : 360, 0.1, { type: 'triangle', volume: 0.07, freqEnd: active ? 760 : 260 });
}

/** Quiz / activity feedback chimes */
export function playCorrect() {
  tone(523.25, 0.13, { type: 'sine', volume: 0.085 });
  tone(659.25, 0.13, { type: 'sine', volume: 0.085, delay: 0.08 });
  tone(783.99, 0.22, { type: 'sine', volume: 0.085, delay: 0.16 });
}

export function playWrong() {
  tone(260, 0.14, { type: 'triangle', volume: 0.06, freqEnd: 200 });
}
