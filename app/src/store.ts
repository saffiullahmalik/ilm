import type { Lang } from './chapter';
// Saved on this device only, until Phase 3 adds accounts.
export type Attempt = { at: string; stop: string; from: number; answers: number[]; attempt: number; taps: number; drew: boolean; ms: number; correct: boolean };
export type Save = { lang: Lang; sound: boolean; stars: Record<string, number>; log: Attempt[]; xp: number };
/** Points reward effort: a second try still earns, and so does finishing a hard one. */
export const points = (a: Attempt) => (a.correct ? (a.attempt === 1 ? 10 : 6) : a.attempt === 2 ? 2 : 0);
export const PER_LEVEL = 60;
const KEY = 'ilm-ch1';
const fresh: Save = { lang: 'en', sound: true, stars: {}, log: [], xp: 0 };
export function load(): Save {
  try { const s: Save = { ...fresh, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }; return { ...s, xp: s.xp || s.log.reduce((n, a) => n + points(a), 0) }; } catch { return fresh; }
}
export function save(s: Save) {
  try { localStorage.setItem(KEY, JSON.stringify({ ...s, log: s.log.slice(-2000) })); } catch { /* private mode */ }
}
