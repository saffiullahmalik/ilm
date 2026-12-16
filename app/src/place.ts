export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function shuffled<T>(list: readonly T[], rand: () => number): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
/** Centres of n objects as fractions of a cols × rows field. Each has its own cell, so they never overlap. */
export function place(n: number, scatter: boolean, wide: boolean, seed: number) {
  const rand = rng(seed);
  let cols = wide ? Math.max(5, Math.ceil(n / 2.6)) : n > 16 ? 5 : 4;
  let rows = Math.ceil(n / cols);
  if (scatter && cols * rows - n < 2) wide ? cols++ : rows++;
  const all = Array.from({ length: cols * rows }, (_, i) => [i % cols, Math.floor(i / cols)]);
  const cells = scatter ? shuffled(all, rand).slice(0, n).sort((a, b) => a[1] - b[1] || a[0] - b[0]) : all.slice(0, n);
  const j = () => (scatter ? (rand() * 2 - 1) * 0.09 : 0);
  return { cols, rows, items: cells.map(([c, r]) => ({ x: (c + 0.5 + j()) / cols, y: (r + 0.5 + j()) / rows })) };
}
