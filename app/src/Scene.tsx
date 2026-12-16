import { memo, type CSSProperties, type MouseEvent, type ReactElement, type ReactNode } from 'react';
import { rng } from './place';
import { burstAt } from './fx';
import { boing } from './sound';
import { O, at, crate, f, fortBack, fortFront, fortKeep, house, lanterns, shadow, square, tent, train, wheel, type Pos } from './Buildings';
// The chapter map, painted in layers that slide at different speeds: far things slowly, near things fast.
// Soft, close tones: pale blue far away, calm greens, sandy earth. Strong colour is kept for small things.
export const W = 4080;
/** Where the fort stands on the road. */
export const FORT = 3560;
export const SPOTS: [number, number][] = [[270, 672], [650, 612], [1030, 690], [1410, 612], [1790, 690], [2170, 612], [2550, 690], [2930, 618]];
/** How fast the front plants move compared with the road. */
const NEAR = 1.28;

/** Soft, round leaves: small arcs around an oval. */
function leafy(cx: number, cy: number, rx: number, ry: number, n: number, seed: number) {
  const r = rng(seed), p = Array.from({ length: n }, (_, i) => { const a = ((i + r() * 0.5) / n) * 6.283, k = 0.92 + r() * 0.16; return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]; });
  return `M${f(p[0][0])} ${f(p[0][1])}` + p.map((a, i) => { const b = p[(i + 1) % n], d = Math.hypot(a[0] - b[0], a[1] - b[1]) * 0.58; return `A${f(d)} ${f(d)} 0 0 1 ${f(b[0])} ${f(b[1])}`; }).join('') + 'z';
}
/** Pointed leaves, all leaning the same way, like cut paper. */
function leaves(cx: number, cy: number, rx: number, ry: number, n: number, seed: number) {
  const r = rng(seed), at2 = (a: number, k: number) => `${f(cx + Math.cos(a) * rx * k)} ${f(cy + Math.sin(a) * ry * k)}`; let d = `M${at2(0, 0.9)}`;
  for (let i = 0; i < n; i++) { const a = (i / n) * 6.283, s = 6.283 / n, tip = 1.02 + r() * 0.12; d += `Q${at2(a + s * 0.25, tip + 0.02)} ${at2(a + s * 0.82, tip)}Q${at2(a + s * 0.8, 0.95)} ${at2(a + s, 0.9)}`; }
  return d + 'z';
}
type Tone = [shade: string, base: string, light: string];
const MANGO: Tone = ['#31695b', '#3a7f62', '#4ca27a'], LIME: Tone = ['#4c7847', '#59a747', '#93d378'], TEAL: Tone = ['#31695b', '#3a8170', '#60afa0'], GOLD: Tone = ['#b79241', '#cc9a3b', '#e3bd4b'], ROSE: Tone = ['#9f584e', '#cb6b5e', '#e2716d'];
const crown = (lobes: [number, number, number][], [d, b, l]: Tone) => <>
  <g fill={d}>{lobes.map(([x, y, r], i) => <path key={i} d={leaves(x + 4, y + 10, r * 1.02, r * 0.88, 19, i + 3)} />)}</g>
  <g fill={b}>{lobes.map(([x, y, r], i) => <path key={i} d={leaves(x - 3, y - 5, r * 0.92, r * 0.74, 17, i + 9)} />)}</g>
  <g fill={l} opacity=".8">{lobes.map(([x, y, r], i) => <path key={i} d={leaves(x - r * 0.24, y - r * 0.44, r * 0.5, r * 0.25, 12, i + 21)} />)}</g>
  <g fill="none" stroke={d} strokeWidth="2.5" strokeLinecap="round" opacity=".5">{lobes.map(([x, y, r], i) => <path key={i} d={`M${f(x + r * 0.2)} ${f(y + r * 0.2)}q5 7 12 1q5 7 12 0M${f(x - r * 0.5)} ${f(y + r * 0.34)}q5 7 12 0q5 7 12 0`} />)}</g>
</>;
const BARK = '#796f59', BARK2 = '#4f493d';
const trunk = <><path d="M-34 9Q-13-4-14-46Q-16-84-52-112L-43-121Q-13-104-5-90Q-2-118-9-150H6Q8-112 13-88Q26-106 48-126L57-117Q20-84 18-48Q17-8 38 9Q22 2 13 10Q2 0-8 10Q-19 2-34 9z" fill={BARK} /><path d="M13-88Q26-106 48-126L57-117Q20-84 18-48Q17-8 38 9Q22 2 13 10Q4-30 8-60Q9-76 13-88z" fill={BARK2} /><path d="M-7-24q-3-20 0-34M1-4q-2-12 0-20M0-70q3-10 1-20" stroke={BARK2} strokeWidth="3" fill="none" strokeLinecap="round" /></>;
const LOBES: [number, number, number][] = [[-62, -128, 48], [64, -130, 46], [2, -122, 48], [-34, -180, 50], [36, -186, 48]];
const tree = (p: Pos, tone = MANGO, fruit?: [string, string]) => at(p, <>{shadow(88)}{trunk}{crown(LOBES, tone)}{fruit && [[-78, -104], [-38, -132], [10, -100], [60, -106], [44, -156], [-16, -178], [-62, -158], [84, -134]].map(([x, y]) => <g key={x}><path d={`M${x} ${y - 14}v6`} stroke="#4f493d" strokeWidth="2.5" /><ellipse cx={x} cy={y} rx="9" ry="11" fill={fruit[1]} /><ellipse cx={x - 2} cy={y - 2} rx="6" ry="8" fill={fruit[0]} /></g>)}</>);
/** One layer of a fir tree, from x = r back to x = l, with a drooping edge. */
const tier = (y: number, r: number, h: number, l: number, curve = r) => { const n = Math.max(3, Math.round((r - l) / 17)), s = (r - l) / n; return `M0 ${f(y - 24 - h)}Q${f(curve * 0.3)} ${f(y - 46)} ${f(r)} ${f(y - 24)}${`q${f(-s * 0.3)} 11 ${f(-s * 0.55)} 11t${f(-s * 0.45)} -11`.repeat(n)}Q${f(l * 0.3)} ${f(y - 46)} 0 ${f(y - 24 - h)}z`; };
const pine = (p: Pos, snow = true) => at(p, <>{shadow(50)}<path d="M-8 6L-5-40H6L9 6z" fill="#4f493d" />{[[0, 66, 62], [-44, 54, 58], [-86, 42, 52], [-124, 29, 46]].map(([y, w, h]) => <g key={y}><path d={tier(y, w, h, -w)} fill="#355c72" /><path d={tier(y, w * 0.2, h, -w, w * 0.3)} fill="#33838b" />{snow && <path d={tier(y - h * 0.42, w * 0.46, h * 0.6, -w * 0.5)} fill="#f3fbff" />}</g>)}</>);

/** An old banyan with hanging roots and a swing. */
const banyan = <>{shadow(170, 6)}<path d="M-70 12Q-34-6-36-70Q-40-130-120-168L-108-184Q-40-160-18-128Q-14-170-34-214H-8Q4-176 8-134Q30-168 92-190L106-174Q44-140 42-72Q42-8 80 12Q46 2 34 13Q20 0 4 13Q-14 0-28 13Q-46 2-70 12z" fill={BARK} /><path d="M8-134Q30-168 92-190L106-174Q44-140 42-72Q42-8 80 12Q46 2 34 13Q20-30 20-74Q18-110 8-134z" fill={BARK2} />
  <path d="M-18-20q-6-40 0-70M4-10q-4-30 0-52M-6-96q4-14 2-30" stroke={BARK2} strokeWidth="4" fill="none" strokeLinecap="round" /><path d="M-86-150q-4 60 2 96M-72-150q2 50-2 78M70-150q4 60-2 112M-100-150q0 40-6 60" stroke={BARK2} strokeWidth="4" fill="none" strokeLinecap="round" />
  <g className="swing"><path d="M112-170V-34M152-170V-34" stroke="#e6d6a3" strokeWidth="4" /><path d="M102-38h60v10h-60z" fill="#d87261" /><path d="M102-31h60v5h-60z" fill="#9f584e" /></g>
  {crown([[-140, -186, 58], [146, -190, 60], [-66, -178, 62], [62, -184, 64], [-100, -240, 62], [0, -222, 66], [104, -248, 64], [-36, -284, 62], [44, -290, 60]], MANGO)}</>;
/** A garden fountain with a tiled basin. */
const fountain = <>{shadow(130, 8)}<path d="M-118-52Q0-84 118-52V-40Q0-12-118-40z" fill="#33838b" /><path d="M-104-52Q0-78 104-52Q0-28-104-52z" fill="#a4dcea" /><path d="M-62-54Q-20-64 20-62M10-46q34 0 60-6" stroke="#d7fafd" strokeWidth="4" fill="none" strokeLinecap="round" />
  <path d="M-11-50L-7-112H7L11-50Q0-44-11-50z" fill="#f5f1e5" /><path d="M1-112H7L11-50Q6-46 1-46z" fill="#e6d6a3" /><path d="M-54-124H54Q44-98 0-96T-54-124z" fill="#f5f1e5" /><path d="M12-97Q46-102 54-124H30Q28-106 12-97z" fill="#e6d6a3" /><ellipse cy="-124" rx="54" ry="9" fill="#a4dcea" /><path d="M-5-126L-3-156H3L5-126z" fill="#f5f1e5" />
  <g className="jet" fill="none" stroke="#d7fafd" strokeWidth="5" strokeLinecap="round"><path d="M0-158Q-6-196-30-190T-50-126M0-158Q6-196 30-190T50-126M0-158V-192M-54-120Q-66-100-68-58M54-120Q66-100 68-58" /></g>
  <path d="M-130-54L-118-58V-44Q0-16 118-44V-58L130-54V-2Q0 26-130-2z" fill="#f5f1e5" /><path d="M-130-54Q0-22 130-54V-44Q0-12-130-44z" fill="#e3d4a2" /><path d="M-122-34Q0-4 122-34V-8Q0 20-122-8z" fill="#335faf" />
  <g strokeLinejoin="round">{[-104, -70, -35, 0, 35, 70, 104].map((x) => { const y = -7 - (x * x) / 980; return <g key={x} transform={`translate(${x} ${y})`}><path d="M0-12L3.500-5 9-9 5-3.500 12 0 5 3.500 9 9 3.500 5 0 12-3.500 5-9 9-5 3.500-12 0-5-3.500-9-9-3.500-5z" fill="#fed65e" /><circle r="3.500" fill="#f5f1e5" /></g>; })}{[-87, -52, -17, 17, 52, 87].map((x) => { const y = -7 - (x * x) / 980; return <path key={x} d={`M${x} ${y - 7}l5 7-5 7-5-7z`} fill="#60afa0" />; })}</g></>;
const pond = (p: Pos) => at(p, <><path d="M-196 8C-190-40-90-58 10-56C130-54 206-28 200 10C192 52 90 62-10 60C-120 58-200 46-196 8z" fill="#b79241" /><path d="M-182 4C-174-36-84-50 10-48C122-46 190-24 186 8C178 42 84 52-10 50C-112 48-186 38-182 4z" fill="#33838b" /><path d="M-160-2C-146-34-76-42 8-40C102-38 160-22 160 0C150 24 70 32-14 30C-96 30-164 22-160-2z" fill="#51b3b7" /><path d="M-112-16Q-60-34 12-31Q-40-22-70-8Q-100-2-112-16z" fill="#a4dcea" /><g stroke="#d7fafd" strokeWidth="4" strokeLinecap="round"><path d="M20-14h56M-34 14h44M70 12h30" /></g>
  <g><path d="M-112 18a32 11 0 1062-3l-30 1z" fill="#3d8b3d" /><path d="M-110 15a30 9 0 1058-3l-28 1z" fill="#59a747" /><path d="M78-20a26 9 0 1052-2l-26 1z" fill="#59a747" /></g><g transform="translate(-84 8)">{[[-40, '#cb5e8b'], [40, '#cb5e8b'], [-20, '#e47fa9'], [20, '#e47fa9'], [0, '#eea2c4']].map(([r, c]) => <path key={r} d="M0 0Q-11-14 0-30Q11-14 0 0z" fill={c as string} transform={`rotate(${r})`} />)}</g>
  <g fill="none" stroke="#3d8b3d" strokeWidth="6" strokeLinecap="round"><path d="M150 6Q146-50 158-96M166 8Q172-40 190-72M140 4Q132-30 122-50" /></g><g stroke="#613c11" strokeWidth="13" strokeLinecap="round"><path d="M157-94l3-24M189-70l7-18" /></g></>);
const hive = (p: Pos) => at(p, <>{shadow(52, 6)}<path d="M-38-22H38v9H-38zM-30-13h8V8h-8zM22-13h8V8h-8z" fill="#613c11" />{[[-50, 48], [-76, 44], [-100, 34], [-120, 20]].map(([y, w]) => <g key={y}><rect x={-w} y={y} width={w * 2} height="29" rx="14.500" fill="#fed65e" /><path d={`M${w * 0.35} ${y}H${w - 14}q14 0 14 14.500t-14 14.500H${w * 0.2}q${w * 0.28}-14 ${w * 0.15}-29z`} fill="#d5940b" /><path d={`M${-w * 0.65} ${y + 8}h${w * 0.6}`} stroke="#f6d671" strokeWidth="5" strokeLinecap="round" /></g>)}<ellipse cy="-36" rx="12" ry="13" fill="#613c11" /></>);
export function bee(p: Pos) { return at(p, <><g fill="#f3fbff" stroke="#9cafab" strokeWidth="2"><ellipse cx="-4" cy="-20" rx="11" ry="17" transform="rotate(-18)" /><ellipse cx="10" cy="-18" rx="10" ry="15" transform="rotate(16)" /></g><ellipse rx="25" ry="17" fill="#fed65e" /><path d="M-23 6Q0 22 22 8Q16 17 0 17T-23 6z" fill="#ec9343" /><path d="M-9-16q6 16 0 32M4-17q6 17 0 34" stroke="#402632" strokeWidth="7" fill="none" /><circle cx="17" cy="-4" r="4" fill="#402632" /><path d="M14 5q5 4 8-1" stroke="#402632" strokeWidth="2.500" fill="none" strokeLinecap="round" /></>); }
const kiteArt = (a: string, b: string, c: string) => <g><path d="M0 60q-30 60 10 110t-10 110" stroke="#fff" strokeWidth="3" fill="none" opacity=".9" /><path d="M0-60L52 0 0 64-52 0z" fill={a} /><path d="M0-60V64L-52 0z" fill={b} /><path d="M0-26L22 0 0 26-22 0z" fill={c} /><path d="M0 60l-16 24h32z" fill={c} /></g>;
const cloudArt = <g><path d="M-78 18C-104 18-104-16-72-18Q-64-54-26-46Q-4-82 34-58Q62-58 62-28C98-28 102 18 76 18z" fill="#fff" /><path d="M-78 18C-98 18-101-2-90-10Q-60 8-24-2Q10 12 40-2Q66 8 91-8C97 2 92 18 76 18z" fill="#d7f0fa" /></g>;

const mountain = (x: number, y: number, h: number, w: number) => <g key={x} transform={`translate(${x} ${y})`}>
  <path d={`M${-w} 0L${-w * 0.52} ${-h * 0.46}L${-w * 0.4} ${-h * 0.42}L0 ${-h}L${w * 0.3} ${-h * 0.6}L${w * 0.42} ${-h * 0.62}L${w} 0z`} fill="#bfd2f3" /><path d={`M0 ${-h}L${w * 0.3} ${-h * 0.6}L${w * 0.42} ${-h * 0.62}L${w} 0H${w * 0.18}L${w * 0.02} ${-h * 0.34}L${w * 0.12} ${-h * 0.52}L${-w * 0.04} ${-h * 0.72}z`} fill="#9ebaeb" /><path d={`M${-w * 0.4} ${-h * 0.42}L${-w * 0.3} ${-h * 0.2}L${-w * 0.42} 0H${-w * 0.12}L${-w * 0.2} ${-h * 0.3}z`} fill="#adc3e5" />
  <path d={`M0 ${-h}L${-w * 0.24} ${-h * 0.65}l${w * 0.07} ${h * 0.03} ${w * 0.05} ${h * 0.09} ${w * 0.07} ${-h * 0.11} ${w * 0.05} ${h * 0.05}L${-w * 0.04} ${-h * 0.72}z`} fill="#ffffff" /><path d={`M0 ${-h}L${-w * 0.04} ${-h * 0.72}l${w * 0.07} ${h * 0.1} ${w * 0.07} ${-h * 0.06} ${w * 0.07} ${h * 0.08}L${w * 0.23} ${-h * 0.69}z`} fill="#d7f0fa" />
</g>;
/** Ground with a soft line and tufts of grass along its edge. */
function land(w: number, y: number, amp: number, phase: number, fill: string, edge: string, tufts = 0, lip = 7) {
  const h = (x: number) => y + Math.sin(x / 310 + phase) * amp + Math.sin(x / 121 + phase * 2) * amp * 0.28;
  let d = `M-20 ${f(h(-20))}`; for (let x = 20; x <= w + 40; x += 40) d += `L${x} ${f(h(x))}`;
  const r = rng(Math.round(y)), t = Array.from({ length: tufts }, (_, i) => { const x = ((i + r()) / tufts) * w, b = h(x) + 5, k = 0.7 + r() * 0.8; return `M${f(x - 13 * k)} ${f(b)}q${f(1 * k)} ${f(-9 * k)} ${f(-5 * k)} ${f(-15 * k)}q${f(9 * k)} ${f(3 * k)} ${f(11 * k)} ${f(10 * k)}q${f(1 * k)} ${f(-13 * k)} ${f(5 * k)} ${f(-19 * k)}q${f(5 * k)} ${f(9 * k)} ${f(4 * k)} ${f(18 * k)}q${f(4 * k)} ${f(-8 * k)} ${f(11 * k)} ${f(-9 * k)}q${f(-4 * k)} ${f(7 * k)} ${f(-3 * k)} ${f(15 * k)}z`; }).join('');
  return <g><path d={`${d}V920H-20z`} fill={edge} transform={`translate(0 ${-lip})`} /><path d={t} fill={edge} /><path d={`${d}V920H-20z`} fill={fill} /></g>;
}
/** Grass that hangs over the earth in little blades. */
const fringe = (w: number, y: number, fill: string, shade: string) => { const r = rng(5), h = (x: number) => y + Math.sin(x / 290) * 9 + Math.sin(x / 97) * 4; const top = (x: number) => y - 84 + Math.sin(x / 260 + 2) * 13; let d = `M-20 ${f(top(-20))}V${f(h(-20))}`, back = ''; for (let x = w + 20; x >= -20; x -= 40) back += `L${x} ${f(top(x))}`; for (let x = -20; x < w + 20; x += 15) { const k = 6 + r() * 13; d += `Q${f(x + 3)} ${f(h(x) + k * 0.5)} ${f(x + 5 + r() * 5)} ${f(h(x) + k)}Q${f(x + 11)} ${f(h(x) + k * 0.4)} ${x + 15} ${f(h(x + 15))}`; } return <><path d={`${d}z`} fill={shade} transform="translate(5 9)" /><path d={`${d}${back}z`} fill="#93d378" transform="translate(0 -7)" /><path d={`${d}${back}z`} fill={fill} /><path d={Array.from({ length: 90 }, (_, i) => `M${(i * 173) % w} ${f(y - 58 + ((i * 41) % 46))}q3-9 0-15m5 15q1-12 7-17m1 17q4-6 9-8`).join('')} stroke="#59a747" strokeWidth="3" strokeLinecap="round" fill="none" /></>; };
const rock = (p: Pos) => at(p, <><ellipse cx="6" cy="6" rx="66" ry="8" fill="#3d8b3d" opacity=".35" /><path d="M-62 6Q-66-26-44-40L-12-58Q14-62 34-42L60-12Q66 2 56 8z" fill="#9cafab" /><path d="M-44-40L-12-58Q14-62 34-42L12-32L-28-24z" fill="#b2c3bf" /><path d="M34-42L60-12Q66 2 56 8H16L12-32z" fill="#839591" /><path d="M-36-8l14 4M-8-20l10 3" stroke="#839591" strokeWidth="3" strokeLinecap="round" /></>);
const bush = (p: Pos, tone: Tone, dots?: string) => at(p, <><path d={leaves(0, -10, 112, 74, 27, 4)} fill={tone[0]} /><path d={leaves(-12, -18, 94, 58, 23, 8)} fill={tone[1]} /><path d={leaves(-28, -38, 52, 26, 14, 12)} fill={tone[2]} /><path d="M20-16q8 10 18 1q8 10 18 0M-60 6q8 10 18 1q8 10 18 0" fill="none" stroke={tone[0]} strokeWidth="3.5" strokeLinecap="round" opacity=".7" />{dots && [[-62, -30], [-24, -58], [18, -40], [58, -24], [-14, -18], [40, -62]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cy="-7" rx="5.5" ry="8" fill={dots} transform={`rotate(${r})`} />)}<circle r="4" fill="#f6d671" /></g>)}</>);
const agave = (p: Pos, c = ['#29656b', '#2c7077', '#33838b', '#60afa0']) => at(p, <>{[[-72, 0], [72, 0], [-46, 1], [48, 0], [-21, 2], [24, 1], [0, 2]].map(([r, k]) => <g key={r} transform={`rotate(${r})`}><path d="M-15 0Q-30-70 0-140Q30-70 15 0z" fill={c[k]} /><path d="M0-6Q15-70 0-140Q30-70 15 0z" fill="#29656b" opacity=".18" /><path d="M0-6Q-3-70 0-124" stroke={c[3]} strokeWidth="3" opacity=".55" /></g>)}</>);
const sunflower = (p: Pos, lean = 0) => at(p, <g transform={`rotate(${lean})`}><path d="M0-4Q8 60 0 130" stroke="#426953" strokeWidth="8" fill="none" strokeLinecap="round" /><path d="M4 62Q40 30 62 48Q44 78 4 74zM2 92Q-38 60-58 80Q-40 106 2 102z" fill="#4a914c" /><path d="M4 70Q34 48 62 48Q44 78 4 74z" fill="#426953" />{Array.from({ length: 14 }, (_, i) => <path key={i} d="M0 0Q-11-26 0-46Q11-26 0 0z" fill="#ec9343" transform={`rotate(${i * 25.7 + 12})`} />)}{Array.from({ length: 14 }, (_, i) => <path key={i} d="M0 0Q-10-22 0-40Q10-22 0 0z" fill="#f6d671" transform={`rotate(${i * 25.7})`} />)}<circle r="18" fill="#9f584e" /><circle cx="-3" cy="-3" r="12" fill="#cb6b5e" /><g fill="#9f584e"><circle cx="-7" cy="-6" r="2" /><circle cx="1" cy="-8" r="2" /><circle cx="-3" cy="1" r="2" /></g></g>);
const poppy = (p: Pos, [a, b]: [string, string]) => at(p, <><path d="M0 0Q4 24-2 56M1 30Q18 14 30 22Q20 38 1 38" stroke="#426953" strokeWidth="4" fill="#4a914c" strokeLinecap="round" strokeLinejoin="round" />{[0, 72, 144, 216, 288].map((r) => <path key={r} d="M0 0Q-17-10-11-23Q0-31 11-23Q17-10 0 0z" fill={b} transform={`rotate(${r})`} />)}{[36, 108, 180, 252, 324].map((r) => <path key={r} d="M0 0Q-9-8-6-15Q0-20 6-15Q9-8 0 0z" fill={a} transform={`rotate(${r})`} />)}<circle r="5.500" fill="#9f584e" /></>);
const weed = (p: Pos, flower?: string) => at(p, <><g fill="#7e9233">{[-78, -48, -18, 14, 44, 76].map((r) => <path key={r} d="M0 0Q-6-18 0-34Q6-18 0 0z" transform={`rotate(${r})`} />)}</g><path d="M0 0Q-6-18 0-34Q1-16 0 0z" fill="#94a54a" transform="rotate(-18)" />{flower && <><path d="M2-4q4-20 0-34" stroke="#7e9233" strokeWidth="3" fill="none" /><circle cx="2" cy="-42" r="8" fill={flower} /><circle cx="2" cy="-42" r="3" fill="#f5f1e5" /></>}</>);

/** A picture that stands in the world by itself. Touch it and it bounces. `deep` is how far back it stands: far things slide a little slower. */
const Sprite = ({ x, y, s = 1, w, h, cls = '', deep, children }: { x: number; y: number; s?: number; w: number; h: number; cls?: string; deep?: number; children: ReactNode }) => (
  <svg className={`sprite ${cls}`} data-x={deep && x} data-deep={deep} viewBox={`${-w / 2} ${-h} ${w} ${h + 20}`} style={{ left: `${((x - (w * s) / 2) / W) * 100}%`, top: `${((y - h * s) / 900) * 100}%`, width: `${((w * s) / W) * 100}%`, ['--base' as string]: `${(h / (h + 20)) * 100}%`, ['--lag' as string]: `${-(x % 700) / 100}s` }}
    onClick={(e: MouseEvent<SVGSVGElement>) => { const el = e.currentTarget; boing(); burstAt(el, 9, 240); el.classList.remove('poke'); void el.getBoundingClientRect(); el.classList.add('poke'); }}><g>{children}</g></svg>
);
type Mover = ['cloud' | 'kite' | 'kite2' | 'bee', left: number, top: number, width: number];
const Movers = ({ list }: { list: Mover[] }) => <>{list.map(([k, x, y, w], i) => (
  <svg key={i} className={`mover ${k}`} style={{ left: `${x}%`, top: `${y}%`, width: `${w}cqh`, animationDelay: `${-i * 1.7}s` }} viewBox={k === 'cloud' ? '-110 -80 220 100' : k === 'bee' ? '-32 -42 64 64' : '-60 -66 120 350'} aria-hidden="true">
    {k === 'cloud' ? cloudArt : k === 'bee' ? bee([0, 0]) : k === 'kite' ? kiteArt('#d87261', '#e2716d', '#fed65e') : kiteArt('#31695b', '#3a8170', '#ec9343')}
  </svg>))}</>;
/** A strip of the world, from y0 to y1, that slides at its own speed. */
const Layer = ({ speed, y0, y1, w = W, children, over }: { speed: number; y0: number; y1: number; w?: number; children: ReactNode; over?: ReactNode }) => (
  <div className="layer" data-speed={speed} style={{ aspectRatio: `${w}/900` } as CSSProperties}><svg viewBox={`0 ${y0} ${w} ${y1 - y0}`} style={{ top: `${y0 / 9}%`, height: `${(y1 - y0) / 9}%` }}>{children}</svg>{over}</div>
);
const farTrees = (y: number, step: number, size: number, round: string, round2: string, tall: string) => <g>{Array.from({ length: Math.ceil(W / step) }, (_, i) => { const x = i * step + ((i * 37) % 23), s = size + ((i * 29) % 17), b = y + Math.sin(x / 310 + 1) * 20; return i % 4 === 2 ? <path key={i} d={`M${x} ${f(b - s * 3.4)}L${f(x + s * 0.5)} ${f(b - s * 1.9)}h${f(-s * 0.2)}L${f(x + s * 0.75)} ${f(b - s * 0.8)}h${f(-s * 0.25)}L${f(x + s)} ${f(b + s * 0.4)}h${f(-s * 2)}L${f(x - s * 0.5)} ${f(b - s * 0.8)}h${f(-s * 0.25)}L${f(x - s * 0.3)} ${f(b - s * 1.9)}h${f(-s * 0.2)}z`} fill={tall} /> : <path key={i} d={leafy(x, b - s * 0.5, s * 1.35, s, 9, i)} fill={i % 2 ? round : round2} />; })}</g>;

/** Everything behind the road. */
export const Back = memo(() => <div className="layers" aria-hidden="true">
  <Layer speed={0.05} y0={60} y1={470}><path d={`M-20 470V300${Array.from({ length: 14 }, (_, i) => `L${i * 320 + 60} ${i % 3 === 1 ? 150 : 205}L${i * 320 + 150} 262L${i * 320 + 190} 250L${i * 320 + 250} 320`).join('')}V470z`} fill="#d3e4f7" /></Layer>
  <Layer speed={0.1} y0={40} y1={470} over={<Movers list={[['cloud', 3, 13, 27], ['cloud', 22, 8, 32], ['cloud', 43, 15, 25], ['cloud', 62, 9, 30], ['cloud', 82, 14, 26]]} />}>
    {[[60, 330, 380], [520, 270, 330], [1010, 370, 430], [1400, 260, 320], [1780, 395, 450], [2230, 300, 360], [2690, 380, 440], [3130, 290, 350], [3560, 390, 450], [3980, 310, 370]].map(([x, h, w]) => mountain(x, 470, h, w))}
  </Layer>
  <Layer speed={0.26} y0={330} y1={640}>{land(W, 424, 24, 1, '#93d378', '#93d378')}{farTrees(440, 54, 18, '#2e9586', '#2e9586', '#3a8170')}{land(W, 462, 16, 2.1, '#60afa0', '#60afa0')}</Layer>
  <Layer speed={0.52} y0={280} y1={640}>{farTrees(476, 118, 30, '#4ca27a', '#469270', '#2e9586')}{[[180, TEAL], [760, GOLD], [1180, TEAL], [1650, ROSE], [2080, TEAL], [2520, LIME], [2890, GOLD], [3300, TEAL], [3700, LIME]].map(([x, t]) => tree([x as number, 500, 0.72], t as Tone))}{land(W, 490, 12, 0.6, '#78d160', '#93d378', 40)}</Layer>
</div>);
const road = (() => { const p = [[-80, 640], ...SPOTS, [3230, 672], [FORT, 672], [FORT + 330, 672], [W + 80, 630]]; let d = `M${p[0]}`; for (let i = 0; i < p.length - 1; i++) { const m = (p[i][0] + p[i + 1][0]) / 2; d += `C${m} ${p[i][1]} ${m} ${p[i + 1][1]} ${p[i + 1]}`; } return d; })();
/** The ground you walk on, with the landmark of each lesson. */
export const World = memo(({ open }: { open: boolean }) => (<>
  <svg className="scene" viewBox={`0 0 ${W} 900`} aria-hidden="true">
    <path d={`M-20 540H${W + 20}V920H-20z`} fill="#cbac77" /><path d={`M-20 730Q400 700 900 742T1900 730T2900 742T${W + 20} 726V920H-20z`} fill="#c3aa73" />
    {fringe(W, 545, '#78d160', '#a18e71')}
    <g fill="#a18e71" opacity=".55">{Array.from({ length: 60 }, (_, i) => <ellipse key={i} cx={(i * 197) % 3180} cy={578 + ((i * 67) % 230)} rx={5 + (i % 4) * 3} ry={2 + (i % 2)} />)}</g>
    <path d={road} stroke="#a18e71" strokeWidth="126" fill="none" transform="translate(0 7)" /><path d={road} stroke="#b79241" strokeWidth="124" fill="none" /><path d={road} stroke="#f2d796" strokeWidth="112" fill="none" /><path d={road} stroke="#f2d796" strokeWidth="60" fill="none" /><path d={road} stroke="#ffffff" strokeWidth="14" strokeDasharray="1 31" strokeLinecap="round" fill="none" />
    {[[90, 800], [440, 566], [480, 772], [830, 580], [860, 806], [1215, 790], [1600, 572], [1560, 786], [1985, 790], [2000, 574], [2370, 786], [2740, 570], [2745, 790], [3120, 780], [3900, 780]].map(([x, y], i) => weed([x, y, 0.9 + (i % 3) * 0.2], i % 3 === 0 ? '#d87261' : i % 3 === 1 ? '#fed65e' : undefined))}
    {rock([560, 792, 0.42])}{rock([1270, 574, 0.4])}{rock([1905, 802, 0.45])}{rock([2460, 572, 0.38])}{rock([3080, 800, 0.5])}
  </svg>
  <Sprite x={420} y={526} s={1.1} w={250} h={240} cls="sway" deep={-0.05}>{tree(O, LIME, ['#ec9343', '#bd7a43'])}</Sprite>
  <Sprite x={130} y={548} s={1.72} w={250} h={240} cls="sway">{tree(O, MANGO, ['#fed65e', '#ec9343'])}</Sprite>
  <Sprite x={300} y={556} s={0.95} w={110} h={66}>{crate}</Sprite>
  <Sprite x={830} y={546} s={1.22} w={430} h={350} cls="sway slow">{banyan}</Sprite>
  <Sprite x={590} y={524} s={0.74} w={420} h={130}>{pond([0, -60])}</Sprite>
  <Sprite x={1218} y={524} s={1.42} w={260} h={250} deep={-0.05}>{wheel}</Sprite>
  <Sprite x={1030} y={548} s={1.2} w={280} h={270}>{tent}</Sprite>
  <Sprite x={1592} y={546} s={1.22} w={450} h={270}>{house}</Sprite><Sprite x={1752} y={566} s={0.72} w={270} h={200}>{fountain}</Sprite>
  <Sprite x={1892} y={526} s={1.25} w={150} h={230} deep={-0.05}>{pine(O)}</Sprite><Sprite x={2050} y={530} s={1.45} w={150} h={230} deep={-0.03}>{pine(O)}</Sprite><Sprite x={1945} y={552} s={1.85} w={150} h={230}>{pine(O)}</Sprite>
  <Sprite x={2300} y={526} s={1.45} w={250} h={240} cls="sway" deep={-0.05}>{tree(O, GOLD)}</Sprite><Sprite x={2150} y={546} s={0.95} w={120} h={130}>{hive(O)}</Sprite><Sprite x={2238} y={556} s={1.25} w={120} h={130}>{hive(O)}</Sprite>
  <Sprite x={2470} y={522} s={1.3} w={250} h={240} cls="sway" deep={-0.06}>{tree(O, TEAL)}</Sprite><Sprite x={2730} y={528} s={1.4} w={250} h={240} cls="sway" deep={-0.04}>{tree(O, ROSE)}</Sprite><Sprite x={2555} y={552} s={0.92} w={440} h={245}>{lanterns}</Sprite>
  <Sprite x={2985} y={540} s={1.02} w={470} h={220}>{train}</Sprite>
  <Sprite x={3270} y={528} s={1.3} w={150} h={230} deep={-0.06}>{pine(O)}</Sprite><Sprite x={3880} y={530} s={1.5} w={250} h={240} cls="sway" deep={-0.06}>{tree(O, MANGO, ['#fed65e', '#ec9343'])}</Sprite><Sprite x={3440} y={522} s={1.2} w={250} h={240} cls="sway" deep={-0.08}>{tree(O, TEAL)}</Sprite>
  <svg className="sprite still" viewBox="-430 -180 860 400" style={{ left: `${((FORT - 430) / W) * 100}%`, top: `${((655 - 180) / 900) * 100}%`, width: `${(860 / W) * 100}%` }}>{square}</svg>
  <Sprite x={FORT} y={648} s={1.06} w={700} h={360} deep={-0.028}>{fortBack}</Sprite><Sprite x={FORT} y={648} s={1.06} w={300} h={380} deep={-0.015}>{fortKeep}</Sprite><Sprite x={FORT} y={648} s={1.06} w={700} h={260}>{fortFront(open)}</Sprite>
  <Movers list={[['kite', 39.5, 15, 12], ['kite2', 44, 11, 9], ['bee', 58, 44, 7], ['bee', 63, 50, 6], ['bee', 60.5, 34, 5]]} />
</>));
/** Plants and stones close to us. They pass by fastest. */
export const Front = memo(() => { const w = W * NEAR; return <div className="layers front" aria-hidden="true"><Layer speed={NEAR} y0={740} y1={900} w={w}>
  {land(w, 852, 8, 1.2, '#68c15d', '#78d160', 110, 8)}
  {Array.from({ length: 12 }, (_, i) => { const x = i * 460; return <g key={i}>
    {i % 2 ? bush([x + 60, 898, 0.95], TEAL, '#e47fa9') : bush([x + 60, 900, 1], MANGO, '#ec9343')}
    {rock([x + 215, 892, 0.95])}{i % 3 === 0 && rock([x + 285, 896, 0.6])}
    {poppy([x + 152, 862, 0.8], ['#e2716d', '#db4745'])}{poppy([x + 306, 856, 0.7], ['#eea2c4', '#e47fa9'])}{poppy([x + 336, 866, 0.9], ['#f6d671', '#ec9343'])}
    {i % 2 ? agave([x + 420, 915, 0.85]) : <>{sunflower([x + 396, 834, 0.72], -5)}{sunflower([x + 446, 848, 0.6], 7)}</>}
  </g>; })}
</Layer></div>; });
