import { memo, type ReactElement } from 'react';
import type { Art } from './chapter';
// All artwork is original and drawn in code, so it stays sharp on any screen.
const G = (id: string, a: string, b: string, c: string) => (
  <radialGradient key={id} id={`g-${id}`} cx=".35" cy=".28" r=".85"><stop offset="0" stopColor={a} /><stop offset=".5" stopColor={b} /><stop offset="1" stopColor={c} /></radialGradient>
);
const L = (id: string, a: string, b: string) => <linearGradient key={id} id={`l-${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>;
/** Shared colours, placed once in the page. */
export const Defs = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true"><defs>
    {G('mango', '#fff08a', '#ffbe1a', '#f2701d')}{G('orange', '#ffd08a', '#ff8f1f', '#e2540a')}{G('red', '#ff9d8f', '#f2364a', '#b30f3a')}{G('pom', '#ff9ac0', '#e0285f', '#96104a')}
    {G('leaf', '#b6f26b', '#4cc250', '#15873f')}{G('blue', '#a5ecff', '#2fa8f5', '#1560cf')}{G('purple', '#e6b8ff', '#a054f0', '#5f23b8')}{G('pink', '#ffc9e3', '#ff5fa8', '#d02479')}
    {G('gold', '#fff6b0', '#ffcf24', '#f09000')}{G('shell', '#ffd58a', '#c97a34', '#7d3f17')}{G('green', '#d3f989', '#6dcf3f', '#24933b')}{G('rabbit', '#ffffff', '#f1e6f5', '#c3add6')}{G('teal', '#b0fff0', '#1fcdb4', '#078577')}
    {G('horn', '#d79a62', '#9a6234', '#5a3214')}{G('fur', '#ffe0a8', '#eeac60', '#c47729')}{G('skin', '#ffe3c2', '#f3b987', '#d18a55')}{G('tree', '#b9ee5e', '#4fbf48', '#17813f')}{G('tree2', '#8fe0a0', '#27a567', '#0c6450')}
    {L('trunk', '#b47a48', '#6d3f1f')}{L('stone', '#ffffff', '#dbe6f5')}
  </defs></svg>
);
const eye = (x: number, y: number, r = 5) => <><circle cx={x} cy={y} r={r} fill="#fff" /><circle cx={x + r * 0.2} cy={y + r * 0.1} r={r * 0.62} fill="#1f2a55" /><circle cx={x + r * 0.4} cy={y - r * 0.2} r={r * 0.22} fill="#fff" /></>;
const shine = (d: string) => <path d={d} stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".65" fill="none" />;
const stalk = <><path d="M50 28q-1-11 5-18" stroke="#7a4b23" strokeWidth="5" fill="none" strokeLinecap="round" /><path d="M54 20q10-18 32-9-9 18-32 9z" fill="url(#g-leaf)" /><path d="M58 18q12-5 22-5" stroke="#d9ffb0" strokeWidth="1.8" fill="none" /></>;
const shapes: Record<Art, ReactElement> = {
  mango: <><path d="M64 20c18 4 27 22 22 41-6 22-26 36-46 34-14-1-27-9-35-19 10 0 14-6 17-16 6-22 20-44 42-40z" fill="url(#g-mango)" /><path d="M70 22c14 7 20 23 15 40-4 14-14 24-26 30 10-20 18-44 11-70z" fill="#f0402c" opacity=".45" /><path d="M8 77q12 12 30 15-16-9-20-19-4 4-10 4z" fill="#8fc63a" opacity=".7" />{shine('M36 50c3-8 8-14 15-17')}<path d="M64 22q0-8 5-13" stroke="#7a4b23" strokeWidth="5" fill="none" strokeLinecap="round" /><path d="M66 14Q50 0 30 10q12 16 36 4z" fill="url(#g-leaf)" /></>,
  orange: <><circle cx="50" cy="58" r="36" fill="url(#g-orange)" /><g fill="#c94a05" opacity=".5">{[[62, 72], [48, 80], [72, 56], [56, 62], [38, 70]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.8" />)}</g>{shine('M26 50c3-9 8-13 15-16')}{stalk}</>,
  apple: <><path d="M50 32c14-12 38-4 36 24-2 22-18 38-28 36-5-1-11-1-16 0-10 2-26-14-28-36-2-28 22-36 36-24z" fill="url(#g-red)" />{shine('M25 52c1-8 5-13 11-15')}{stalk}</>,
  pomegranate: <><path d="M36 30l-5-20 12 8 7-12 7 12 12-8-5 20z" fill="url(#g-pom)" /><circle cx="50" cy="58" r="35" fill="url(#g-pom)" /><path d="M54 40c20 2 26 20 17 37-16-3-24-18-17-37z" fill="#ffe3ea" /><g fill="url(#g-red)">{[[62, 51], [70, 59], [61, 63], [68, 70]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4.6" />)}</g>{shine('M23 56c1-8 5-13 11-16')}</>,
  butterfly: <><g className="wings"><g fill="url(#g-purple)"><path d="M48 46C40 12 6 8 6 32c0 18 22 24 42 18zM52 46C60 12 94 8 94 32c0 18-22 24-42 18z" /></g><g fill="url(#g-pink)"><path d="M48 50C20 50 10 66 22 80c12 10 24-6 26-26zM52 50c28 0 38 16 26 30-12 10-24-6-26-26z" /></g><g fill="#ffe14d"><circle cx="24" cy="30" r="7" /><circle cx="76" cy="30" r="7" /></g><g fill="#fff" opacity=".85"><circle cx="30" cy="68" r="4" /><circle cx="70" cy="68" r="4" /><circle cx="15" cy="36" r="3" /><circle cx="85" cy="36" r="3" /></g></g><rect x="46" y="30" width="8" height="50" rx="4" fill="#3b2470" /><path d="M48 31q-3-14-13-18M52 31q3-14 13-18" stroke="#3b2470" strokeWidth="3" fill="none" strokeLinecap="round" /><circle cx="34" cy="12" r="3" fill="#3b2470" /><circle cx="66" cy="12" r="3" fill="#3b2470" /></>,
  fish: <><path d="M74 50l22-20q-6 20 0 40z" fill="url(#g-orange)" /><path d="M40 28q14-20 28-4z" fill="url(#g-orange)" /><ellipse cx="44" cy="50" rx="38" ry="26" fill="url(#g-orange)" /><path d="M36 26q10 24 0 48l12 1q12-24 0-50zM64 29q8 20 0 42l8-6q6-15 0-30z" fill="#fff" opacity=".92" /><path d="M44 58q12 8 18-4-8-8-18 4z" fill="#e2540a" opacity=".7" />{eye(22, 45, 6.5)}<path d="M9 57q6 4 11 1" stroke="#a83c05" strokeWidth="2.6" fill="none" strokeLinecap="round" />{shine('M27 34q8-5 14-4')}</>,
  balloon: <><path d="M50 78q8 8 0 14t2 8" stroke="#8b6bb8" strokeWidth="2.5" fill="none" /><path d="M50 4c22 0 33 16 33 33 0 20-18 38-33 41C35 75 17 57 17 37 17 20 28 4 50 4z" fill="url(#g-pink)" /><path d="M44 76h12l-6-7z" fill="#d02479" /><ellipse cx="36" cy="24" rx="7" ry="11" fill="#fff" opacity=".7" transform="rotate(28 36 24)" /></>,
  star: <><path d="M50 5l13.5 28 31 4.2-22.7 21.5 5.7 30.600L50 74.3 22.5 89.300l5.7-30.600L5.5 37.200l31-4.200z" fill="url(#g-gold)" stroke="#f59a00" strokeWidth="4" strokeLinejoin="round" />{eye(41, 47, 5)}{eye(59, 47, 5)}<path d="M43 58q7 7 14 0" stroke="#a85400" strokeWidth="3" fill="none" strokeLinecap="round" /></>,
  turtle: <><g fill="url(#g-green)"><ellipse cx="26" cy="76" rx="10" ry="8" /><ellipse cx="62" cy="77" rx="10" ry="8" /><path d="M8 68q-8 2-8 6 8 2 14-2z" /><circle cx="83" cy="48" r="15" /><path d="M68 70q12-2 16-14l-10-6z" /></g><path d="M10 70C10 34 28 22 44 22s34 14 34 48q-34 10-68 0z" fill="url(#g-shell)" /><g fill="#ffcf7d" opacity=".75"><path d="M36 34h16l6 12-14 10-14-10zM15 52l11-2 8 12-5 8-16-3zM73 52l-11-2-9 12 5 8 17-3z" /></g>{eye(87, 44, 5)}<path d="M88 55q5 1 8-2" stroke="#136b2c" strokeWidth="2.5" fill="none" strokeLinecap="round" /></>,
  bird: <><path d="M18 50L0 36l6 28z" fill="#1560cf" /><path d="M42 80v13M54 80v13" stroke="#f08a00" strokeWidth="4" strokeLinecap="round" /><path d="M12 54c4-22 30-30 46-24 2-14 32-18 34 6 2 30-20 46-44 46-18 0-34-10-36-28z" fill="url(#g-blue)" /><path d="M40 78c20 2 38-8 44-26-14-4-32 4-44 26z" fill="#e6fbff" opacity=".9" /><path d="M90 32l10 6-11 6z" fill="#ffa21a" />{eye(78, 34, 6)}<path d="M22 48c16-10 32 0 34 14-16 8-32 2-34-14z" fill="#1560cf" /><path d="M70 14q2-8 8-10M76 14q4-6 10-6" stroke="#1560cf" strokeWidth="3.5" strokeLinecap="round" fill="none" /></>,
  frog: <><path d="M14 84c-12-12 2-32 16-26M86 84c12-12-2-32-16-26" fill="url(#g-green)" /><ellipse cx="50" cy="66" rx="32" ry="24" fill="url(#g-green)" /><ellipse cx="50" cy="74" rx="20" ry="14" fill="#f4ffc9" /><ellipse cx="50" cy="42" rx="32" ry="22" fill="url(#g-green)" /><circle cx="30" cy="24" r="13" fill="url(#g-green)" /><circle cx="70" cy="24" r="13" fill="url(#g-green)" />{eye(31, 23, 8.5)}{eye(69, 23, 8.5)}<path d="M32 46q18 16 36 0" stroke="#136b2c" strokeWidth="3.5" fill="none" strokeLinecap="round" /><g fill="#ff7a9a" opacity=".6"><circle cx="25" cy="45" r="5" /><circle cx="75" cy="45" r="5" /></g><path d="M20 89h18M62 89h18" stroke="#24933b" strokeWidth="7" strokeLinecap="round" /></>,
  kite: <><path d="M50 76q-12 8 0 12t-4 12" stroke="#8b6bb8" strokeWidth="2.5" fill="none" /><path d="M50 4L86 40 50 78 14 40z" fill="url(#g-teal)" /><path d="M50 4l36 36H50z" fill="#ffd029" /><path d="M50 78L14 40h36z" fill="#ff5fa8" /><path d="M50 4v74M14 40h72" stroke="#fff" strokeWidth="3" /><path d="M40 92l10-4-2 9zM60 84l-10 4 8 5z" fill="#ff5fa8" /></>,
  rabbit: <><g fill="url(#g-rabbit)"><ellipse cx="38" cy="22" rx="9" ry="22" transform="rotate(-8 38 22)" /><ellipse cx="62" cy="22" rx="9" ry="22" transform="rotate(8 62 22)" /><ellipse cx="50" cy="76" rx="25" ry="20" /><circle cx="50" cy="50" r="24" /></g><g fill="#ff9fc4"><ellipse cx="38" cy="22" rx="4" ry="14" transform="rotate(-8 38 22)" /><ellipse cx="62" cy="22" rx="4" ry="14" transform="rotate(8 62 22)" /><ellipse cx="50" cy="55" rx="4" ry="3" /></g>{eye(40, 47, 5.5)}{eye(60, 47, 5.5)}<path d="M44 61q6 5 12 0" stroke="#8a5f9e" strokeWidth="2.5" fill="none" strokeLinecap="round" /></>,
  marble: <><circle cx="50" cy="50" r="38" fill="url(#g-teal)" /><path d="M22 62C34 34 62 74 80 38c8 24-10 48-30 48-12 0-22-8-28-24z" fill="#ffd029" opacity=".85" /><path d="M20 48c20-18 36 14 58-18" stroke="#ff5fa8" strokeWidth="8" fill="none" opacity=".85" /><ellipse cx="36" cy="28" rx="11" ry="7" fill="#fff" opacity=".85" transform="rotate(-30 36 28)" /></>,
};
export const ArtOf = memo(({ kind }: { kind: Art }) => <svg viewBox="0 0 100 100" aria-hidden="true">{shapes[kind]}</svg>);

export const Star = ({ on }: { on: boolean }) => <svg viewBox="0 0 100 96" className={`star ${on ? 'on' : ''}`} aria-hidden="true"><path d="M50 5l13.5 28 31 4.2-22.7 21.5 5.7 30.600L50 74.3 22.5 89.300l5.7-30.600L5.5 37.200l31-4.200z" fill={on ? 'url(#g-gold)' : '#cfd9ea'} stroke={on ? '#f08a00' : '#b4c2d8'} strokeWidth="6" strokeLinejoin="round" /></svg>;

/** One hand with 0–5 fingers up; each finger can be tapped. */
export function Hand({ up, flip, on, tap }: { up: number; flip?: boolean; on: (k: number) => number; tap: (k: number) => void }) {
  const f = [[34, 92, -14, 66], [58, 80, -5, 82], [84, 80, 4, 78], [108, 92, 13, 60], [22, 142, -58, 54]];
  return (
    <svg viewBox="0 0 150 220" className="hand">
      <g transform={flip ? 'translate(150 0) scale(-1 1)' : undefined}>
        <path d="M44 178h56v42H44z" fill="url(#g-teal)" /><path d="M38 172h68v16H38z" rx="8" fill="#fff" />
        <path d="M26 100q44-22 92 0 8 44-12 78H42q-22-34-16-78z" fill="url(#g-skin)" />
        {f.map(([x, y, r, len], k) => k < up ? (
          <g key={k} transform={`translate(${x} ${y}) rotate(${r})`} className={`finger ${on(k) ? 'on' : ''}`} onClick={() => tap(k)}>
            <rect x="-12" y={-len} width="24" height={len + 26} rx="12" fill="url(#g-skin)" /><rect x="-7" y={5 - len} width="14" height="15" rx="7" fill="#ffd9d9" />
            {on(k) > 0 && <g transform={`rotate(${-r}) ${flip ? 'scale(-1 1)' : ''}`}><circle cy={-len * 0.45} r="13" fill="#2455e0" /><text y={-len * 0.45 + 6} textAnchor="middle" fontSize="18" fontWeight="700" fill="#fff">{on(k)}</text></g>}
          </g>
        ) : k < 4 ? <rect key={k} x={x - 12} y={y + 2} width="25" height="34" rx="12" fill="#e5a06d" stroke="#c98150" strokeWidth="2" /> : <rect key={k} x="34" y="136" width="54" height="23" rx="11" fill="#e5a06d" stroke="#c98150" strokeWidth="2" />)}
      </g>
    </svg>
  );
}

/** Guide: a young markhor. Eyes follow the pointer through --lx / --ly. */
export const Markhor = memo(({ mood = 'happy' }: { mood?: 'happy' | 'cheer' | 'think' }) => {
  const horn = <g><path d="M84 64C64 52 72 40 60 30 48 20 52 8 40 0c26 2 28 14 36 24 10 12 8 20 24 34z" fill="url(#g-horn)" /><path d="M80 51l12-9M70 37l14-10M61 21l13-9" stroke="#4a2810" strokeWidth="3.5" strokeLinecap="round" opacity=".7" /></g>;
  return (
    <svg viewBox="0 0 220 260" className={`markhor ${mood}`} aria-hidden="true">
      <path d="M62 260c-8-62 10-96 48-96s56 34 48 96z" fill="url(#g-fur)" /><path d="M84 260c-6-42 6-68 26-68s32 26 26 68z" fill="#fff0d2" />
      {mood === 'cheer' ? <g stroke="#e09a4c" strokeWidth="19" strokeLinecap="round"><path d="M72 206L36 160M148 206l36-46" /><path d="M36 160l-3-4M184 160l3-4" stroke="#4a2810" /></g>
        : <g stroke="#e09a4c" strokeWidth="19" strokeLinecap="round"><path d="M72 206l-16 34" /><path className="wave" d={mood === 'think' ? 'M148 208l8-34' : 'M148 206l34-26'} /></g>}
      <path d="M68 178q42 26 84 0l5 18q-47 26-94 0z" fill="url(#g-teal)" /><path d="M132 194l18 36-21-7-9 15-5-36z" fill="#0aa08d" />
      {horn}<g transform="translate(220 0) scale(-1 1)">{horn}</g>
      <path d="M58 92Q16 76 10 98q20 24 52 14zM162 92q42-16 48 6-20 24-52 14z" fill="url(#g-fur)" /><path d="M50 98q-20-6-28 2 12 9 30 5zM170 98q20-6 28 2-12 9-30 5z" fill="#ffb3a6" />
      <path d="M52 98c0-36 24-52 58-52s58 16 58 52c0 44-20 80-58 80S52 142 52 98z" fill="url(#g-fur)" />
      <path d="M74 138c0-20 14-28 36-28s36 8 36 28c0 24-14 38-36 38s-36-14-36-38z" fill="#fff0d2" /><path d="M94 170q16 40 32 0z" fill="url(#g-horn)" />
      <path d="M88 56q22-24 44 0-6 18-22 18T88 56z" fill="url(#g-horn)" />
      <g className="eyes"><ellipse cx="85" cy="98" rx="15" ry="17" fill="#fff" /><ellipse cx="135" cy="98" rx="15" ry="17" fill="#fff" /><g className="pupils"><circle cx="87" cy="100" r="10" fill="#2d1a10" /><circle cx="133" cy="100" r="10" fill="#2d1a10" /><circle cx="91" cy="95" r="3.6" fill="#fff" /><circle cx="137" cy="95" r="3.6" fill="#fff" /></g></g>
      <path d="M101 125q9-7 18 0-2 9-9 9t-9-9z" fill="#5a3214" />
      {mood === 'think' ? <path d="M101 150q9-5 18 0" stroke="#5a3214" strokeWidth="4" fill="none" strokeLinecap="round" /> : <><path d="M92 142q18 24 36 0z" fill="#a52a3a" stroke="#5a3214" strokeWidth="3" strokeLinejoin="round" /><path d="M102 152q8-4 16 0-8 8-16 0z" fill="#ff8fa3" /></>}
      <g fill="#ff7a6b" opacity=".4"><circle cx="66" cy="124" r="10" /><circle cx="154" cy="124" r="10" /></g>
    </svg>
  );
});
