import { memo, type ReactElement } from 'react';
import type { Art } from './chapter';
// All artwork is original and drawn in code, so it stays sharp on any screen.
// One small palette, and every colour has three flat tones (light, middle, shade) lit from the top left.
const G = (id: string, a: string, b: string, c: string) => (
  <radialGradient key={id} id={`g-${id}`} cx=".36" cy=".3" r=".78"><stop offset=".3" stopColor={a} /><stop offset=".36" stopColor={b} /><stop offset=".76" stopColor={b} /><stop offset=".82" stopColor={c} /></radialGradient>
);
/** Shared colours, placed once in the page. */
export const Defs = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true"><defs>
    {G('mango', '#ffde3f', '#fdc13a', '#ec9343')}{G('orange', '#fdc388', '#ec9343', '#ef5a2c')}{G('red', '#e2716d', '#ee1e43', '#9c1c27')}{G('pom', '#e47fa9', '#cb5e8b', '#9c4095')}
    {G('leaf', '#81c790', '#36a647', '#2c913f')}{G('blue', '#83c5ec', '#4390cd', '#0e59a5')}{G('purple', '#d4c0dd', '#9c4095', '#762f8e')}{G('pink', '#eea2c4', '#e47fa9', '#cb5e8b')}
    {G('gold', '#ffde3f', '#fed65e', '#d5940b')}{G('shell', '#df9e74', '#bd7a43', '#975c22')}{G('green', '#93d378', '#59a747', '#3d8b3d')}{G('rabbit', '#ffffff', '#f5f1e5', '#d4c0dd')}{G('teal', '#93d5d7', '#51b3b7', '#33838b')}
    {G('horn', '#a18e71', '#796f59', '#4f493d')}{G('fur', '#fdc388', '#f0b070', '#bd7a43')}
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
  butterfly: <><g className="wings"><g fill="url(#g-purple)"><path d="M48 46C40 12 6 8 6 32c0 18 22 24 42 18zM52 46C60 12 94 8 94 32c0 18-22 24-42 18z" /></g><g fill="url(#g-pink)"><path d="M48 50C20 50 10 66 22 80c12 10 24-6 26-26zM52 50c28 0 38 16 26 30-12 10-24-6-26-26z" /></g><g fill="#ffe14d"><circle cx="24" cy="30" r="7" /><circle cx="76" cy="30" r="7" /></g><g fill="#fff" opacity=".85"><circle cx="30" cy="68" r="4" /><circle cx="70" cy="68" r="4" /><circle cx="15" cy="36" r="3" /><circle cx="85" cy="36" r="3" /></g></g><rect x="46" y="30" width="8" height="50" rx="4" fill="#33285f" /><path d="M48 31q-3-14-13-18M52 31q3-14 13-18" stroke="#33285f" strokeWidth="3" fill="none" strokeLinecap="round" /><circle cx="34" cy="12" r="3" fill="#33285f" /><circle cx="66" cy="12" r="3" fill="#33285f" /></>,
  fish: <><path d="M74 50l22-20q-6 20 0 40z" fill="url(#g-orange)" /><path d="M40 28q14-20 28-4z" fill="url(#g-orange)" /><ellipse cx="44" cy="50" rx="38" ry="26" fill="url(#g-orange)" /><path d="M36 26q10 24 0 48l12 1q12-24 0-50zM64 29q8 20 0 42l8-6q6-15 0-30z" fill="#fff" opacity=".92" /><path d="M44 58q12 8 18-4-8-8-18 4z" fill="#e2540a" opacity=".7" />{eye(22, 45, 6.5)}<path d="M9 57q6 4 11 1" stroke="#a83c05" strokeWidth="2.6" fill="none" strokeLinecap="round" />{shine('M27 34q8-5 14-4')}</>,
  balloon: <><path d="M50 78q8 8 0 14t2 8" stroke="#8b6bb8" strokeWidth="2.5" fill="none" /><path d="M50 4c22 0 33 16 33 33 0 20-18 38-33 41C35 75 17 57 17 37 17 20 28 4 50 4z" fill="url(#g-pink)" /><path d="M44 76h12l-6-7z" fill="#cb5e8b" /><ellipse cx="36" cy="24" rx="7" ry="11" fill="#fff" opacity=".7" transform="rotate(28 36 24)" /></>,
  star: <><path d="M50 5l13.5 28 31 4.2-22.7 21.5 5.7 30.600L50 74.3 22.5 89.300l5.7-30.600L5.5 37.200l31-4.200z" fill="url(#g-gold)" stroke="#f59a00" strokeWidth="4" strokeLinejoin="round" />{eye(41, 47, 5)}{eye(59, 47, 5)}<path d="M43 58q7 7 14 0" stroke="#a85400" strokeWidth="3" fill="none" strokeLinecap="round" /></>,
  turtle: <><g fill="url(#g-green)"><ellipse cx="26" cy="76" rx="10" ry="8" /><ellipse cx="62" cy="77" rx="10" ry="8" /><path d="M8 68q-8 2-8 6 8 2 14-2z" /><circle cx="83" cy="48" r="15" /><path d="M68 70q12-2 16-14l-10-6z" /></g><path d="M10 70C10 34 28 22 44 22s34 14 34 48q-34 10-68 0z" fill="url(#g-shell)" /><g fill="#ffcf7d" opacity=".75"><path d="M36 34h16l6 12-14 10-14-10zM15 52l11-2 8 12-5 8-16-3zM73 52l-11-2-9 12 5 8 17-3z" /></g>{eye(87, 44, 5)}<path d="M88 55q5 1 8-2" stroke="#136b2c" strokeWidth="2.5" fill="none" strokeLinecap="round" /></>,
  bird: <><path d="M18 50L0 36l6 28z" fill="#0e59a5" /><path d="M42 80v13M54 80v13" stroke="#f08a00" strokeWidth="4" strokeLinecap="round" /><path d="M12 54c4-22 30-30 46-24 2-14 32-18 34 6 2 30-20 46-44 46-18 0-34-10-36-28z" fill="url(#g-blue)" /><path d="M40 78c20 2 38-8 44-26-14-4-32 4-44 26z" fill="#e6fbff" opacity=".9" /><path d="M90 32l10 6-11 6z" fill="#ffa21a" />{eye(78, 34, 6)}<path d="M22 48c16-10 32 0 34 14-16 8-32 2-34-14z" fill="#0e59a5" /><path d="M70 14q2-8 8-10M76 14q4-6 10-6" stroke="#0e59a5" strokeWidth="3.5" strokeLinecap="round" fill="none" /></>,
  frog: <><path d="M14 84c-12-12 2-32 16-26M86 84c12-12-2-32-16-26" fill="url(#g-green)" /><ellipse cx="50" cy="66" rx="32" ry="24" fill="url(#g-green)" /><ellipse cx="50" cy="74" rx="20" ry="14" fill="#f4ffc9" /><ellipse cx="50" cy="42" rx="32" ry="22" fill="url(#g-green)" /><circle cx="30" cy="24" r="13" fill="url(#g-green)" /><circle cx="70" cy="24" r="13" fill="url(#g-green)" />{eye(31, 23, 8.5)}{eye(69, 23, 8.5)}<path d="M32 46q18 16 36 0" stroke="#136b2c" strokeWidth="3.5" fill="none" strokeLinecap="round" /><g fill="#ff7a9a" opacity=".6"><circle cx="25" cy="45" r="5" /><circle cx="75" cy="45" r="5" /></g><path d="M20 89h18M62 89h18" stroke="#24933b" strokeWidth="7" strokeLinecap="round" /></>,
  kite: <><path d="M50 76q-12 8 0 12t-4 12" stroke="#8b6bb8" strokeWidth="2.5" fill="none" /><path d="M50 4L86 40 50 78 14 40z" fill="url(#g-teal)" /><path d="M50 4l36 36H50z" fill="#ffde3f" /><path d="M50 78L14 40h36z" fill="#e47fa9" /><path d="M50 4v74M14 40h72" stroke="#fff" strokeWidth="3" /><path d="M40 92l10-4-2 9zM60 84l-10 4 8 5z" fill="#e47fa9" /></>,
  rabbit: <><g fill="url(#g-rabbit)"><ellipse cx="38" cy="22" rx="9" ry="22" transform="rotate(-8 38 22)" /><ellipse cx="62" cy="22" rx="9" ry="22" transform="rotate(8 62 22)" /><ellipse cx="50" cy="76" rx="25" ry="20" /><circle cx="50" cy="50" r="24" /></g><g fill="#ff9fc4"><ellipse cx="38" cy="22" rx="4" ry="14" transform="rotate(-8 38 22)" /><ellipse cx="62" cy="22" rx="4" ry="14" transform="rotate(8 62 22)" /><ellipse cx="50" cy="55" rx="4" ry="3" /></g>{eye(40, 47, 5.5)}{eye(60, 47, 5.5)}<path d="M44 61q6 5 12 0" stroke="#8a5f9e" strokeWidth="2.5" fill="none" strokeLinecap="round" /></>,
  marble: <><circle cx="50" cy="50" r="38" fill="url(#g-teal)" /><path d="M22 62C34 34 62 74 80 38c8 24-10 48-30 48-12 0-22-8-28-24z" fill="#ffde3f" opacity=".85" /><path d="M20 48c20-18 36 14 58-18" stroke="#e47fa9" strokeWidth="8" fill="none" opacity=".85" /><ellipse cx="36" cy="28" rx="11" ry="7" fill="#fff" opacity=".85" transform="rotate(-30 36 28)" /></>,
};
export const ArtOf = memo(({ kind }: { kind: Art }) => <svg viewBox="0 0 100 100" aria-hidden="true">{shapes[kind]}</svg>);

export const Star = ({ on }: { on: boolean }) => <svg viewBox="0 0 100 96" className={`star ${on ? 'on' : ''}`} aria-hidden="true"><path d="M50 5l13.5 28 31 4.2-22.7 21.5 5.7 30.600L50 74.3 22.5 89.300l5.7-30.600L5.5 37.200l31-4.200z" fill={on ? 'url(#g-gold)' : '#e5e5e5'} stroke={on ? '#d5940b' : '#b5b5b5'} strokeWidth="6" strokeLinejoin="round" /></svg>;

// The palm side of a hand. Numbers: base x, base y, lean, length, half width. Index, middle, ring, little, thumb.
const FINGERS = [[62, 142, -9, 88, 13.5], [89, 133, -2.5, 102, 14], [117, 135, 4.5, 94, 13.5], [143, 148, 13, 70, 12], [54, 206, -44, 88, 14.5]];
const SKIN = { base: '#dc9f72', light: '#ebb88e', shade: '#c48357', line: '#85472a', nail: '#f9d9c6' };
const fingerPath = (len: number, w: number) => `M${-w} 8C${-w - 1} ${-len * 0.3} ${-w * 0.86} ${-len * 0.45} ${-w * 0.9} ${w - len}C${-w * 0.86} ${-len - w * 0.28} ${w * 0.86} ${-len - w * 0.28} ${w * 0.9} ${w - len}C${w * 0.86} ${-len * 0.45} ${w + 1} ${-len * 0.3} ${w} 8Q${w * 0.9} 25 0 25Q${-w * 0.9} 25 ${-w} 8z`;
const PALM = 'M76 256C74 246 66 240 57 232C48 220 46 206 46 190C44 170 46 152 49 138Q62 124 76 130Q90 118 104 128Q118 118 132 132Q148 132 156 146C160 178 152 214 138 256z';
/** One hand with 0–5 fingers up; each finger can be tapped. */
export function Hand({ up, flip, on, tap }: { up: number; flip?: boolean; on: (k: number) => number; tap: (k: number) => void }) {
  const raised = FINGERS.map((f, k) => ({ f, k })).filter(({ k }) => k < up), down = FINGERS.map((f, k) => ({ f, k })).filter(({ k }) => k >= up && k < 4);
  const ink = { stroke: SKIN.line, strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
  return (
    <svg viewBox="0 0 200 310" className="hand">
      <g transform={flip ? 'translate(200 0) scale(-1 1)' : undefined}>
        {/* Sleeve with an embroidered cuff */}
        <path d="M62 272h90l10 40H52z" fill="#4390cd" stroke="#193366" strokeWidth="3" strokeLinejoin="round" /><path d="M126 272h26l10 40h-30z" fill="#0e59a5" />
        {/* Outline first, skin on top: the parts join into one hand */}
        <g fill={SKIN.line} stroke={SKIN.line} strokeWidth="6" strokeLinejoin="round"><path d={PALM} />{raised.map(({ f: [x, y, r, len, w], k }) => <path key={k} d={fingerPath(len, w)} transform={`translate(${x} ${y}) rotate(${r})`} />)}</g>
        <path d={PALM} fill={SKIN.base} />
        {raised.map(({ f: [x, y, r, len, w], k }) => (
          <g key={k} transform={`translate(${x} ${y}) rotate(${r})`} className={`finger ${on(k) ? 'on' : ''}`} data-tap onClick={() => tap(k)}>
            <path className="skin" d={fingerPath(len, w)} fill={SKIN.base} />
            <path d={`M${w * 0.95} ${-len * 0.04}C${w * 0.55} ${-len * 0.3} ${w * 0.3} ${-len * 0.5} ${w * 0.42} ${-len + w * 0.2}Q${w * 0.9} ${w * 0.5 - len} ${w * 0.9} ${w - len}C${w * 0.86} ${-len * 0.45} ${w} ${-len * 0.3} ${w * 0.95} ${-len * 0.04}z`} fill={SKIN.shade} opacity=".55" />
            <ellipse cx={-w * 0.2} cy={w * 0.95 - len} rx={w * 0.5} ry={w * 0.62} fill={SKIN.light} />
            <g fill="none" stroke={SKIN.line} strokeWidth="2" strokeLinecap="round" opacity=".6"><path d={`M${-w * 0.55} ${-len * 0.62}q${w * 0.55} 4 ${w * 1.1} 0`} />{k < 4 && <path d={`M${-w * 0.6} ${-len * 0.3}q${w * 0.6} 4 ${w * 1.2} 0`} />}</g>
          </g>
        ))}
        <path d="M156 146C160 178 152 214 138 256H118C138 226 148 188 156 146z" fill={SKIN.shade} opacity=".5" />
        <path d="M54 176C76 176 92 200 88 238Q80 244 74 240C66 226 50 216 50 194z" fill={SKIN.light} opacity=".75" />
        <g fill="none" stroke={SKIN.line} strokeWidth="2.4" strokeLinecap="round" opacity=".55"><path d="M56 172C84 172 98 200 90 240" />{up >= 4 && <><path d="M58 168Q92 166 132 192" /><path d="M86 152Q110 166 148 160" /></>}</g>
        {/* Folded fingers curl towards us, so their nails show */}
        {down.map(({ f: [x, y, , , w], k }) => (
          <g key={k} transform={`translate(${x} ${y + 4})`}>
            <path d={`M${-w} 2C${-w} ${-20} ${w} ${-20} ${w} 2V30C${w} 48 ${-w} 48 ${-w} 30z`} fill={SKIN.base} {...ink} /><path d={`M${w * 0.35} -13Q${w - 1.5} -10 ${w - 1.5} 2V30Q${w - 2} 41 ${w * 0.2} 43Q${w * 0.6} 20 ${w * 0.35} -13z`} fill={SKIN.shade} opacity=".55" />
            <ellipse cx={-w * 0.2} cy="-3" rx={w * 0.5} ry="6" fill={SKIN.light} /><path d={`M${-w * 0.55} 12q${w * 0.55} 4 ${w * 1.1} 0`} fill="none" {...ink} strokeWidth="2" opacity=".6" />
            <path d={`M${-w * 0.5} 26Q0 20 ${w * 0.5} 26V33Q0 45 ${-w * 0.5} 33z`} fill={SKIN.nail} stroke={SKIN.line} strokeWidth="1.6" />
          </g>
        ))}
        {up < 5 && <g>
          <path d="M50 190C62 176 82 182 98 184C112 178 128 172 137 180C145 190 137 203 122 206C106 212 92 220 78 226C60 228 44 208 50 190z" fill={SKIN.base} {...ink} /><path d="M54 208C66 220 78 218 90 211C104 204 124 204 138 190Q138 202 122 204.500C106 210 92 218 78 224.500Q60 224 54 208z" fill={SKIN.shade} opacity=".6" />
          <path d="M118 182Q131 176 134.500 184Q136 193 123 197Q116 191 118 182z" fill={SKIN.nail} stroke={SKIN.line} strokeWidth="1.6" /><path d="M96 190q4 5 2 11" fill="none" {...ink} strokeWidth="2" opacity=".6" />
        </g>}
        <path d="M60 250Q106 262 152 250l3 25Q106 288 57 275z" fill="#ffffff" stroke="#193366" strokeWidth="3" strokeLinejoin="round" /><path d="M66 266l8-8 8 10 8-9 8 10 8-9 8 9 8-10 8 9 8-10 8 8" fill="none" stroke="#db4745" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        {raised.map(({ f: [x, y, r, len], k }) => on(k) > 0 && <g key={k} className="fnum" transform={`translate(${x} ${y}) rotate(${r}) translate(0 ${-len * 0.5}) rotate(${-r}) ${flip ? 'scale(-1 1)' : ''}`}><circle r="14" fill="#0e59a5" stroke="#fff" strokeWidth="2.5" /><text y="6.5" textAnchor="middle" fontSize="19" fontWeight="700" fill="#fff">{on(k)}</text></g>)}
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
      {mood === 'cheer' ? <g stroke="#bd7a43" strokeWidth="19" strokeLinecap="round"><path d="M72 206L36 160M148 206l36-46" /><path d="M36 160l-3-4M184 160l3-4" stroke="#4a2810" /></g>
        : <g stroke="#bd7a43" strokeWidth="19" strokeLinecap="round"><path d="M72 206l-16 34" /><path className="wave" d={mood === 'think' ? 'M148 208l8-34' : 'M148 206l34-26'} /></g>}
      <path d="M68 178q42 26 84 0l5 18q-47 26-94 0z" fill="url(#g-teal)" /><path d="M132 194l18 36-21-7-9 15-5-36z" fill="#33838b" />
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
