import { star } from '../src/Tiles';
import { expect, it } from 'vitest';
import { LESSONS, starsFor } from '../src/chapter';
import { solve } from '../src/honey';
import { inside, isLoop, place } from '../src/place';
const all = LESSONS.flatMap((l) => l.qs.map((q) => ({ l, q })));

it('every question has consistent answers and both languages', () => {
  for (const { q } of all) {
    for (const t of [q.ask, q.why]) { expect(t.en).toBeTruthy(); expect(t.ur).toMatch(/[؀-ۿ]|\d/); }
    expect(q.answers.every((a) => Number.isInteger(a) && a > 0)).toBe(true);
    if (q.kind === 'strips') expect(q.a + (q.b ?? 0)).toBeLessThanOrEqual(q.size);
    if (q.kind === 'chart') expect(q.blanks.every((b) => q.cells.flat().includes(b))).toBe(true);
    if (q.kind === 'dice') expect(q.answers.reduce((a, b) => a + b)).toBe(q.dice.length);
    if (q.kind === 'count') expect(q.answers[0]).toBe(q.pen ? Math.floor(q.n / 3) : ['odd-colour', 'lily-pad', 'carrot'].includes(q.deco ?? '') ? q.n - 1 : q.n);
  }
});
it('every bee path has exactly one solution', () => {
  for (const { q } of all) if (q.kind === 'honey') {
    const given = Array(10).fill(undefined);
    q.path.forEach((c, s) => { if (!q.hide.includes(c)) given[c] = s; });
    expect(solve(given)).toEqual([q.path]);
  }
});
it('objects never overlap or leave the field', () => {
  for (let n = 10; n <= 19; n++) for (const wide of [true, false]) for (const sc of [true, false]) for (let s = 0; s < 200; s++) {
    const p = place(n, sc, wide, s);
    expect(p.items.length).toBe(n);
    p.items.forEach((a, i) => {
      if (Math.min(a.x * p.cols, a.y * p.rows, p.cols - a.x * p.cols, p.rows - a.y * p.rows) < 0.4) throw new Error('outside');
      for (const b of p.items.slice(i + 1)) if (Math.max(Math.abs(a.x - b.x) * p.cols, Math.abs(a.y - b.y) * p.rows) < 0.81) throw new Error('overlap');
    });
  }
});
it('gives stars for first tries', () => expect([starsFor(6, 6), starsFor(4, 6), starsFor(3, 5), starsFor(1, 6)]).toEqual([3, 2, 2, 1]));

it('knows when a pen line goes around something', () => {
  const ring = (turns: number) => Array.from({ length: 40 }, (_, i): [number, number] => [100 + 40 * Math.cos((i / 39) * 6.283 * turns), 100 + 30 * Math.sin((i / 39) * 6.283 * turns)]);
  expect(isLoop(ring(1))).toBe(true);
  expect(isLoop(ring(0.9))).toBe(true); // ends do not quite meet
  expect(isLoop(ring(0.5))).toBe(false);
  expect(isLoop([[0, 0], [50, 2], [100, 0]])).toBe(false);
  expect(inside([100, 100], ring(1))).toBe(true);
  expect(inside([150, 100], ring(1))).toBe(false);
});

it('tile stars meet their neighbours in the middle of each side', () => {
  for (const n of [3, 4, 6, 8, 12]) {
    const s = star(n, 0, 60); expect(s.length).toBe(n * 2);
    expect(s[0][0]).toBeCloseTo(0.5 / Math.tan(Math.PI / n)); expect(s[0][1]).toBeCloseTo(0);
    const r = Math.hypot(...s[1]); expect(r).toBeGreaterThan(0); expect(r).toBeLessThan(0.5 / Math.sin(Math.PI / n));
  }
});
