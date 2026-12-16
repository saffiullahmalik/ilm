import type { ReactNode } from 'react';
import type { Q } from './chapter';
import { ArtOf, Hand } from './art';
import { bee } from './Scene';
import { HEX } from './honey';
import { place, rng } from './place';

export type ViewProps = { q: Q; wide: boolean; seed: number; taps: number[]; tap: (k: number, el?: Element) => void; pick: (slot: number) => void; slot: (i: number, extra?: string) => ReactNode; solved: boolean; inked: number[] };
const Grid = ({ cols, rows, max = 132, cls = '', children }: { cols: number; rows: number; max?: number; cls?: string; children: ReactNode }) => (
  <div className={`grid ${cls}`} style={{ ['--cols' as string]: cols, ['--rows' as string]: rows, ['--max' as string]: `${max}px` }}>{children}</div>
);
const box = (x: number, y: number, w: number, h: number) => ({ left: `calc(var(--c) * ${x})`, top: `calc(var(--c) * ${y})`, width: `calc(var(--c) * ${w})`, height: `calc(var(--c) * ${h})` });

const PIPS: Record<number, [number, number][]> = {
  2: [[0, 0], [2, 4]], 3: [[0, 0], [1, 2], [2, 4]], 4: [[0, 0], [2, 0], [0, 4], [2, 4]], 5: [[0, 0], [2, 0], [1, 2], [0, 4], [2, 4]], 6: [[0, 0], [2, 0], [0, 2], [2, 2], [0, 4], [2, 4]],
  7: [[0, 0], [2, 0], [0, 2], [1, 1], [2, 2], [0, 4], [2, 4]], 9: [[0, 0], [2, 0], [0, 1.4], [2, 1.4], [1, 2], [0, 2.7], [2, 2.7], [0, 4], [2, 4]],
};
export const Die = ({ n }: { n: number }) => <svg viewBox="0 0 100 100" aria-hidden="true"><rect x="6" y="10" width="88" height="88" rx="22" fill="#4f3b9b" /><rect x="6" y="4" width="88" height="88" rx="22" fill="url(#g-purple)" />{PIPS[n].map(([x, y], i) => <circle key={i} cx={28 + x * 22} cy={26 + y * 11} r="9.5" fill="#fff" />)}</svg>;
const Flower = () => <svg viewBox="0 0 40 40" aria-hidden="true"><g fill="url(#g-pink)">{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="20" cy="10" rx="7" ry="9.5" transform={`rotate(${a} 20 20)`} />)}</g><circle cx="20" cy="20" r="6" fill="#fbc02d" /></svg>;
/** A quick circle drawn by pen, slightly different each time. */
const Ring = ({ k }: { k: number }) => <svg className="ring" viewBox="0 0 100 100" aria-hidden="true"><path d="M60 5C28-1 3 24 5 53S32 97 56 95 98 70 95 44 68 3 38 8" pathLength="1" transform={`rotate(${(k * 47) % 60 - 30} 50 50)`} /></svg>;
const Tick = ({ x }: { x: number }) => <path d={`M${x} 64l10 12 18-28`} stroke="#3f9142" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />;

export default function View({ q, wide, seed, taps, tap, pick, slot, solved, inked }: ViewProps) {
  const no = (k: number) => taps.indexOf(k) + 1;
  switch (q.kind) {
    case 'count': {
      const p = place(q.n, !!q.scatter, wide, seed), special = seed % q.n;
      return <Grid cols={p.cols} rows={p.rows} cls={solved ? 'party' : ''}>{p.items.map((s, k) => {
        const odd = k === special, n = no(k);
        return (
          <button key={k} data-k={k} className={`item ${n ? 'on' : ''}`} style={{ left: `${s.x * 100}%`, top: `${s.y * 100}%`, width: 'var(--c)', height: 'var(--c)', ['--d' as string]: `${k * 28}ms` }} aria-pressed={!!n} aria-label={n ? `${q.art[k % q.art.length]} ${n}` : q.art[k % q.art.length]} onClick={(e) => tap(k, e.currentTarget)}>
            {q.deco === 'lily-pad' && !odd && <svg className="under" viewBox="0 0 100 100"><ellipse cx="50" cy="86" rx="48" ry="13" fill="#0c5c5c" /><ellipse cx="50" cy="82" rx="48" ry="13" fill="url(#g-teal)" /></svg>}
            <span className={`art ${q.deco === 'odd-colour' && odd ? 'reddish' : ''}`}><ArtOf kind={q.art[k % q.art.length]} /></span>
            {q.deco && q.deco !== 'lily-pad' && q.deco !== 'odd-colour' && <svg className="over" viewBox="0 0 100 100">
              {q.deco === 'missed-one' && !odd && <path d="M52 4C18 2 2 28 5 54s24 44 48 42 44-22 42-48S78 8 46 8" stroke="#d8344b" strokeWidth="4.5" fill="none" strokeLinecap="round" />}
              {q.deco === 'two-ticks' && <>{<Tick x={odd ? 14 : 36} />}{odd && <Tick x={56} />}</>}
              {q.deco === 'carrot' && !odd && <g transform="translate(66 62) rotate(28)"><path d="M-4-4q-8-14-2-18M2-5q0-14 8-16" stroke="#3b8445" strokeWidth="6" strokeLinecap="round" fill="none" /><path d="M-11-4q11-8 22 0L1 36q-3 4-5 0z" fill="url(#g-orange)" stroke="#b5520f" strokeWidth="1.5" /></g>}
            </svg>}
            {n > 0 && <>{!inked.includes(k) && <Ring k={k} />}<b>{n}</b></>}
          </button>
        );
      })}</Grid>;
    }
    case 'hands': return <Grid cols={q.hands.length * 1.6} rows={2.3} max={225} cls="hands">{q.hands.map((h, i) => <Hand key={i} up={h} flip={i === 1} on={(k) => no(i * 5 + k)} tap={(k) => tap(i * 5 + k)} />)}</Grid>;
    case 'dice': {
      const p = place(q.dice.length, false, wide, seed), r = rng(seed);
      return <Grid cols={p.cols} rows={p.rows} max={120}>{p.items.map((s, k) => {
        const f = q.dice[k], n = no(k) ? taps.filter((t) => q.dice[t] === f).indexOf(k) + 1 : 0, rot = r() * 50 - 25;
        return <button key={k} data-k={k} className={`item die ${n ? 'on' : ''}`} aria-label={`${f}`} aria-pressed={!!n} style={{ left: `${s.x * 100}%`, top: `${s.y * 100}%`, width: 'var(--c)', height: 'var(--c)', ['--d' as string]: `${k * 30}ms` }} onClick={(e) => { tap(k, e.currentTarget); pick(q.faces.indexOf(f)); }}><span className="art" style={{ rotate: `${rot}deg` }}><Die n={f} /></span>{n > 0 && <>{!inked.includes(k) && <Ring k={k} />}<b>{n}</b></>}</button>;
      })}</Grid>;
    }
    case 'cards': {
      const cols = wide ? q.cards.length : 2;
      return <Grid cols={cols * 1.15} rows={Math.ceil(q.cards.length / cols) * 2.05} max={150}>{q.cards.map((n, i) => { const x = (i % cols) * 1.15 + 0.07, y = Math.floor(i / cols) * 2.05; return <div key={i}><button className="dotcard" style={box(x, y, 1, 1.35)} aria-label={`${i + 1}`} onClick={() => pick(i)}>{PIPS[n].map(([a, b], k) => <i key={k} style={{ left: `${22 + a * 28}%`, top: `${14 + b * 18}%` }}><Flower /></i>)}</button><div className="abs" style={box(x + 0.1, y + 1.42, 0.8, 0.5)}>{slot(i)}</div></div>; })}</Grid>;
    }
    case 'strips': {
      const per = q.frame ? 5 : 10, rows = q.size / per, total = q.a + (q.b ?? 0);
      const colour = (k: number) => (k < q.a ? 'a' : k < total ? 'b' : '');
      const rowCount = (r: number) => Math.max(0, Math.min(total, (r + 1) * per) - r * per);
      return <Grid cols={per + (q.frame ? 0 : 1.6)} rows={rows * 1.08} max={q.frame ? 110 : 76}>{Array.from({ length: rows }, (_, r) => {
        const n = no(r), mixed = q.b !== undefined && r * per < q.a && q.a < Math.min(total, (r + 1) * per);
        const same = (t: number) => q.b === undefined || (t * per < q.a) === (r * per < q.a);
        const label = n && !mixed && rowCount(r) ? taps.slice(0, n).filter((t) => same(t) && !(q.b !== undefined && t * per < q.a && q.a < (t + 1) * per)).reduce((s, t) => s + rowCount(t), 0) : 0;
        return <div key={r}><button className={`strip ${n ? 'on' : ''} ${q.frame ? 'frame' : ''}`} style={box(0, r * 1.08, per, 1)} aria-label={`${r + 1}`} aria-pressed={!!n} onClick={(e) => tap(r, e.currentTarget)}>{Array.from({ length: per }, (_, k) => <i key={k} className={colour(r * per + k)} style={{ ['--d' as string]: `${(r * per + k) * 12}ms` }} />)}</button>{label > 0 && !q.frame && <b className="sum" style={box(per + 0.15, r * 1.08, 1.4, 1)}>{label}</b>}</div>;
      })}</Grid>;
    }
    case 'chart': {
      const flat = q.cells.flat(), one = q.cells.length === 1, cols = one ? (wide ? 10 : 5) : q.cells[0].length, rows = Math.ceil(flat.length / cols);
      return <Grid cols={cols + (q.hex && rows > 1 ? 0.5 : 0)} rows={rows * (q.hex ? 1.2 : 1)} max={one ? 100 : 120}>{flat.map((v, k) => { const i = q.blanks.indexOf(v), r = Math.floor(k / cols), style = box((k % cols) + (q.hex && r % 2 ? 0.5 : 0), r * (q.hex ? 1.2 : 1), 1, q.hex ? 1.12 : 1); return <div key={v} className={`cell ${q.hex ? 'hex' : ''} ${i >= 0 ? 'blank' : ''}`} style={style}>{i >= 0 ? slot(i, 'in') : v}</div>; })}</Grid>;
    }
    case 'honey': {
      const pts = q.path.map((c) => `${HEX[c].x},${HEX[c].y + 0.58}`).join(' ');
      return <Grid cols={4} rows={2.9} max={150}>{HEX.map((h, c) => { const i = q.hide.indexOf(c), v = q.start + q.path.indexOf(c); return <div key={c} className={`cell hex honey ${i >= 0 ? 'blank' : ''} ${v === q.start || v === q.start + 9 ? 'end' : ''}`} style={box(h.x - 0.5, h.y, 1, 1.155)}>{i >= 0 ? slot(i, 'in') : v}</div>; })}
        {solved && <svg className="path" viewBox="0 0 4 2.9" aria-hidden="true"><polyline points={pts} pathLength="1" fill="none" stroke="#d8344b" strokeWidth=".07" strokeLinecap="round" strokeLinejoin="round" /><g><animateMotion dur="3s" fill="freeze" path={`M${pts.replace(/ /g, 'L')}`} /><g transform="scale(.012)">{bee([0, 0])}</g></g></svg>}</Grid>;
    }
    case 'hop': {
      const from = q.start - 2, n = q.add + 5, hops = taps.length, per = wide ? n : 5, rows = Math.ceil(n / per);
      const pos = (k: number) => ({ x: k % per, y: Math.floor(k / per) * 1.75 });
      const f = pos(2 + hops);
      return <Grid cols={per} rows={rows * 1.75} max={120} cls="water">{Array.from({ length: n }, (_, k) => { const v = from + k, p = pos(k), seen = v <= q.start, landed = v > q.start && v <= q.start + hops; return <div key={k} className={`pad-leaf ${landed ? 'landed' : ''}`} style={box(p.x + 0.05, p.y + 0.95, 0.9, 0.62)}>{seen ? v : landed ? `+${v - q.start}` : ''}</div>; })}
        <button key={hops} className="frog" style={box(f.x + 0.08, f.y + 0.2, 0.84, 0.84)} aria-label="frog" onClick={(e) => hops < q.add && tap(hops, e.currentTarget)}><ArtOf kind="frog" /></button></Grid>;
    }
  }
}
