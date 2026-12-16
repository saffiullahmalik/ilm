import type { Lang } from './chapter';
let on = true;
let ctx: AudioContext | undefined;
export const setSound = (v: boolean) => { on = v; if (!v) window.speechSynthesis?.cancel(); };

const voiceFor = (lang: Lang) =>
  window.speechSynthesis?.getVoices().find((v) => v.lang.toLowerCase().replace('_', '-').startsWith(lang));
window.speechSynthesis?.getVoices(); // some browsers load voices only after the first request

/** Speaks in the chosen language. Returns false if the device has no voice for it (never uses a wrong-language voice). */
export function say(text: string, lang: Lang): boolean {
  if (!on) return true;
  const voice = voiceFor(lang);
  if (!voice) return false;
  const u = new SpeechSynthesisUtterance(text);
  u.voice = voice; u.lang = voice.lang; u.rate = 0.9; u.pitch = 1.1;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
  return true;
}

function note(freq: number, at: number, len: number, vol = 0.12) {
  if (!on) return;
  try {
    ctx ??= new AudioContext();
    void ctx.resume();
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + at;
    o.type = 'triangle'; o.frequency.value = freq;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + len);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + len);
  } catch { /* sound is optional */ }
}
export const pop = (n: number) => note(330 * 2 ** (n / 12), 0, 0.15);
export const right = () => [523, 659, 784].forEach((f, i) => note(f, i * 0.1, 0.3));
export const soft = () => note(294, 0, 0.3, 0.08);
export const fanfare = () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => note(f, i * 0.13, 0.4));
export const click = () => note(520, 0, 0.06, 0.05);
export const boing = () => { note(260, 0, 0.12); note(420, 0.07, 0.14); };
