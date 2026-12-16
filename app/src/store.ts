import type { Lang } from './chapter';
// Saved on this device only, until Phase 3 adds accounts.
export type Attempt = { at: string; stop: string; from: number; answers: number[]; attempt: number; taps: number; drew: boolean; ms: number; correct: boolean };
export type Save = { lang: Lang; sound: boolean; stars: Record<string, number>; log: Attempt[] };
const KEY = 'ilm-ch1';
const fresh: Save = { lang: 'en', sound: true, stars: {}, log: [] };
export function load(): Save {
  try { return { ...fresh, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }; } catch { return fresh; }
}
export function save(s: Save) {
  try { localStorage.setItem(KEY, JSON.stringify({ ...s, log: s.log.slice(-2000) })); } catch { /* private mode */ }
}
