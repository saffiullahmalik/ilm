import { memo } from 'react';
// Our guide: a young markhor with corkscrew horns, a shaggy beard and a blue waistcoat.
// Every part that moves is its own group; style.css holds the movements.
const n1 = (v: number) => v.toFixed(1);
/** A horn that twists like a corkscrew while it grows up and outwards. */
const horn = (() => {
  const mid = (t: number) => { const c = Math.sin(t * Math.PI * 3.6 + 0.5) * 8 * (1 - t * 0.5); return [100 - 46 * t - 16 * t * t + c * 0.9, 74 - 96 * t + c * 0.42] as const; };
  const half = (t: number) => 18 * (1 - t) ** 0.8 + 1.5, N = 48, L: string[] = [], R: string[] = [], M: string[] = [];
  for (let i = 0; i <= N; i++) { const t = i / N, [x, y] = mid(t), h = half(t); L.push(`${n1(x - h * 0.86)} ${n1(y - h * 0.5)}`); R.unshift(`${n1(x + h * 0.86)} ${n1(y + h * 0.5)}`); M.push(`${n1(x + h * 0.25)} ${n1(y + h * 0.15)}`); }
  const ribs = Array.from({ length: 6 }, (_, i) => { const t = 0.1 + i * 0.14, [x, y] = mid(t), h = half(t); return `M${n1(x - h * 0.84)} ${n1(y - h * 0.72)}Q${n1(x + h * 0.35)} ${n1(y - h * 0.55)} ${n1(x + h * 0.84)} ${n1(y + h * 0.72)}`; }).join('');
  return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={`M${L.join('L')}L${R.join('L')}z`} fill="#a98f66" stroke="#a98f66" strokeWidth="2" /><path d={`M${M.join('L')}L${R.join('L')}z`} fill="#806945" /><path d={ribs} stroke="#5c4a2f" strokeWidth="4" /><path d={ribs} transform="translate(-1.5 -4)" stroke="#d3bd92" strokeWidth="2.4" /></g>;
})();
const FUR = '#eeb078', LIT = '#f9cb98', DARK = '#c98850', CREAM = '#fff3dc', HOOF = '#4f4032';
const hoof = (x: number, y: number, r = 0) => <g transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-11-5Q0-10 11-5L12 9Q6 14 1 9V2H-1V9Q-6 14-12 9z" fill={HOOF} /><path d="M-8-4Q-3-7 1-6V1H-9z" fill="#7a6650" /></g>;
/** An arm, drawn hanging from its shoulder. The bend at the elbow is its own joint. */
const arm = (side: 'l' | 'r') => { const s = side === 'l' ? -1 : 1, x = 120 + s * 37; return <g className={`arm ${side}`}><path d={`M${x} 226L${x + s * 13} 254`} stroke={s < 0 ? FUR : DARK} strokeWidth="18" strokeLinecap="round" /><g className="fore"><path d={`M${x + s * 13} 254L${x + s * 13} 276`} stroke={s < 0 ? FUR : DARK} strokeWidth="16" strokeLinecap="round" />{hoof(x + s * 13, 285)}</g><path d={`M${x - s * 2} 222L${x + s * 7} 241`} stroke={s < 0 ? '#4370c1' : '#23467e'} strokeWidth="23" strokeLinecap="round" /><path d={`M${x - s * 5} ${252}L${x + s * 18} ${241}`} stroke="#fed65e" strokeWidth="4.500" strokeLinecap="round" /></g>; };
const ear = <g className="ear"><path d="M84 108Q58 84 24 98Q34 126 80 126z" fill={FUR} /><path d="M78 112Q58 98 36 103Q46 118 78 120z" fill="#f2a08c" /><path d="M24 98Q34 126 80 126L79 121Q44 120 24 98z" fill={DARK} /></g>;
const eye = (x: number) => <g><ellipse cx={x} cy="116" rx="16" ry="18.500" fill="#fff" /><g className="pupils"><ellipse cx={x + (x < 120 ? 2 : -2)} cy="118" rx="11" ry="13" fill="#3b2415" /><ellipse cx={x + (x < 120 ? 2 : -2)} cy="123" rx="7.500" ry="6.500" fill="#8a5426" /><circle cx={x + (x < 120 ? 6 : 2)} cy="111.500" r="4.600" fill="#fff" /><circle cx={x + (x < 120 ? -2 : -6)} cy="123" r="2.200" fill="#fff" /></g></g>;

/** `bust` shows only the head and shoulders, for small places. */
export const Markhor = memo(({ mood = 'happy', bust }: { mood?: 'happy' | 'cheer' | 'think'; bust?: boolean }) => (
  <svg viewBox={bust ? '14 -30 212 244' : '10 -34 220 380'} className={`markhor ${mood}${bust ? ' bust' : ''}`} aria-hidden="true">
    {!bust && <ellipse className="ground" cx="122" cy="339" rx="58" ry="8" fill="#4f4032" opacity=".28" />}
    <g className="whole">
      {!bust && <><g className="tail"><path d="M152 286Q182 284 184 262Q198 284 176 298Q164 304 150 300z" fill={DARK} /></g>
        <path d="M84 280H119L117 326H92z" fill={FUR} /><path d="M121 280H156L148 326H123z" fill={DARK} /><path d="M90 310H118V318H91zM122 310H151L150 318H122z" fill={CREAM} />{hoof(105, 328)}{hoof(136, 328)}</>}
      <g className="body">
        <path d="M90 198Q68 240 78 296Q98 312 120 312T162 296Q172 240 150 198z" fill={FUR} /><path d="M100 204Q90 250 98 303Q120 312 142 303Q150 250 140 204z" fill={CREAM} />
        <path d="M91 200Q66 236 74 288Q88 298 104 300Q99 250 108 212z" fill="#335faf" /><path d="M149 200Q174 236 166 288Q152 298 136 300Q141 250 132 212z" fill="#23467e" /><path d="M108 212Q99 250 104 300M132 212Q141 250 136 300" stroke="#fed65e" strokeWidth="4.500" fill="none" strokeLinecap="round" /><path d="M74 284Q88 294 104 296M166 284Q152 294 136 296" stroke="#fed65e" strokeWidth="4" fill="none" />
        <path d="M88 252l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#fed65e" /><g fill="#fed65e"><circle cx="97" cy="238" r="2.600" /><circle cx="144" cy="250" r="2.600" /><circle cx="145" cy="268" r="2.600" /></g>
        {arm('l')}{mood !== 'think' && arm('r')}
      </g>
      <g className="head">
        {horn}<g transform="translate(240 0) scale(-1 1)">{horn}</g>{ear}<g transform="translate(240 0) scale(-1 1)">{ear}</g>
        <g className="beard"><path d="M88 172Q84 204 96 216L100 206 108 232 114 218 121 246 127 218 134 232 139 206 146 214Q156 200 152 172z" fill="#e6d0a4" /><path d="M94 172Q92 198 100 206L104 196 111 220 116 206 121 230 126 206 131 220 136 196 141 204Q148 194 146 172z" fill={CREAM} /></g>
        <path d="M68 108C66 74 90 56 120 56S174 74 172 108C171 134 160 146 156 164C152 188 138 198 120 198S88 188 84 164C80 146 69 134 68 108z" fill={FUR} />
        <path d="M146 62C164 72 173 88 172 108C171 134 160 146 156 164C152 188 138 198 120 198C142 190 148 168 150 150C156 120 160 90 146 62z" fill={DARK} opacity=".75" /><path d="M76 98Q78 70 106 63" stroke={LIT} strokeWidth="9" strokeLinecap="round" fill="none" />
        <path d="M120 78Q108 104 109 130Q90 138 89 164C91 186 106 195 120 195S149 186 151 164Q150 138 131 130Q132 104 120 78z" fill={CREAM} /><path d="M151 164C149 186 136 195 120 195C137 188 143 170 141 140Q150 150 151 164z" fill="#ecd6ab" />
        <path d="M92 64Q96 44 112 50Q114 34 126 44Q140 38 142 54Q154 54 150 68Q140 64 134 78Q126 70 120 86Q112 70 104 78Q102 64 92 64z" fill="#8a5a30" /><path d="M100 60Q106 50 114 58M124 52Q134 50 134 62" stroke="#b98250" strokeWidth="4" strokeLinecap="round" fill="none" />
        <g className="eyes">{eye(95)}{eye(145)}</g>
        <g className="brows" stroke="#8a5a30" strokeWidth="5.500" strokeLinecap="round" fill="none"><path d="M80 92Q90 84 103 90" /><path d={mood === 'think' ? 'M137 84Q148 74 161 83' : 'M137 90Q150 84 160 92'} /></g>
        <path d="M101 149Q103 140 112 142Q120 145 128 142Q137 140 139 149Q136 157 127 156L120 163 113 156Q104 157 101 149z" fill="#b5705a" /><path d="M105 149.500Q110 145 114 150.500M135 149.500Q130 145 126 150.500" stroke="#5a3522" strokeWidth="4" fill="none" strokeLinecap="round" />
        {mood === 'think' ? <path d="M110 177Q120 171 131 176" stroke="#5a3522" strokeWidth="4" fill="none" strokeLinecap="round" /> : mood === 'cheer' ? <><path d="M100 167Q120 174 140 167Q138 191 120 191T100 167z" fill="#8c2434" /><path d="M108 183Q120 173 132 183Q127 191 120 191T108 183z" fill="#f28a94" /><path d="M105 169Q120 174 135 169L133 174Q120 178 107 174z" fill="#fff" /></> : <><path d="M120 162V168M102 168Q111 178 120 169Q129 178 138 168" stroke="#5a3522" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M110 175.500Q120 169 130 175.500Q127 185 120 185T110 175.500z" fill="#c24a55" /></>}
        <g fill="#ee7f6b" opacity=".42"><ellipse cx="88" cy="144" rx="8" ry="7" /><ellipse cx="152" cy="144" rx="8" ry="7" /></g>
      </g>
      {mood === 'think' && <g className="chin"><path d="M158 226L174 250" stroke={DARK} strokeWidth="18" strokeLinecap="round" /><path d="M174 250L142 214" stroke={DARK} strokeWidth="16" strokeLinecap="round" />{hoof(137, 207, 130)}<path d="M155 222L165 239" stroke="#23467e" strokeWidth="23" strokeLinecap="round" /></g>}
    </g>
  </svg>
));
