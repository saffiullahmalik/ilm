import { memo } from 'react';
import type { Art, Theme } from './chapter';
import { ArtOf } from './art';
import { Tiles, type Motif } from './Tiles';
// The room a lesson happens in: a tiled wall, a wooden table and a few things on it. Quiet colours, so the board stays the star.
const LOOK: Record<Theme, [wall: string, line: string, deep: string, toy: Art]> = {
  orchard: ['#26999a', '#6fcabd', '#12707a', 'mango'], pond: ['#3a8cc4', '#83c0e2', '#22659a', 'turtle'], fair: ['#dd5a68', '#f49a98', '#a83852', 'butterfly'], hills: ['#5aa866', '#9ad293', '#357d54', 'apple'],
  snow: ['#7488cf', '#aebdec', '#5062a6', 'rabbit'], bees: ['#eda03a', '#ffcd78', '#bd6d20', 'bird'], night: ['#54489a', '#8b7fd0', '#372f70', 'star'], rail: ['#d8734d', '#f2a982', '#a04e35', 'marble'],
};
/** Every lesson has its own tessellation. */
const MOTIF: Record<Theme, Motif> = { orchard: ['octagons', 67.5, 118], pond: ['hexagons', 60, 92], fair: ['twelves', 60, 168], hills: ['trihex', 60, 120], snow: ['great', 60, 210], bees: ['rhombi', 55, 138], night: ['twelves', 75, 168], rail: ['octagons', 52, 118] };
export const Room = memo(({ theme }: { theme: Theme }) => {
  const [wall, line, deep, toy] = LOOK[theme];
  return (
    <div className="room" style={{ background: wall }} aria-hidden="true">
      <div className="wall"><Tiles id={theme} motif={MOTIF[theme]} line={line} deep={deep} /></div>
      <div className="sun" />
      <svg className="bunting" viewBox="0 0 1600 120" preserveAspectRatio="xMidYMin slice">{[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${k * 400} 0)`}><path d="M0 12Q200 92 400 12" fill="none" stroke="#fff1d6" strokeWidth="4" />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const t = (i + 0.5) / 8, x = t * 400, y = 12 + 160 * t * (1 - t); return <g key={i} transform={`translate(${x} ${y}) rotate(${(0.5 - t) * 34})`}><path d="M-17 0H17L0 38z" fill={['#fbc02d', '#e5604d', '#fff1d6', '#2f9f9a'][(i + k) % 4]} /><path d="M0 0H17L0 38z" fill="#5b2a1c" opacity=".14" /></g>; })}</g>)}</svg>
      <div className="frieze" style={{ ['--a' as string]: deep, ['--b' as string]: line }} /><div className="table" />
      <svg className="prop left" viewBox="0 0 200 250">
        <ellipse cx="100" cy="240" rx="88" ry="10" fill="#4a2716" opacity=".45" />
        <g strokeLinejoin="round"><path d="M62 130L46 26l9-16 12 13 16 104z" fill="#fbc02d" /><path d="M46 26l9-16 12 13-10 5z" fill="#f3d3a4" /><path d="M52 15l3-5 4 4z" fill="#33285f" /><path d="M57 26l10-3 16 104-10 2z" fill="#e08c16" />
          <path d="M88 130L92 14l11-14 10 15-2 115z" fill="#d8344b" /><path d="M92 14l11-14 10 15-11 5z" fill="#f3d3a4" /><path d="M99 5l4-5 4 6z" fill="#33285f" /><path d="M103 18l10-3-2 115h-10z" fill="#a81f3f" />
          <path d="M112 130L138 34l14-9 5 16-26 92z" fill="#63ad4c" /><path d="M138 34l14-9 5 16-11-1z" fill="#f3d3a4" /><path d="M147 28l5-3 2 6z" fill="#33285f" /><path d="M146 40l11 1-26 92-10-2z" fill="#3b8445" /></g>
        <path d="M40 122H160Q172 160 154 222Q150 240 130 240H70Q50 240 46 222Q28 160 40 122z" fill="#f7f3ea" /><path d="M136 122h24Q172 160 154 222Q150 240 130 240H104Q140 210 136 122z" fill="#d5dbe6" /><path d="M34 114H166v16H34z" fill="#2b5fa8" /><path d="M138 114h28v16h-28z" fill="#1d447f" />
        <g fill="none" stroke="#2b5fa8" strokeWidth="5" strokeLinecap="round"><path d="M41 146Q56 160 71 146T101 146T131 146T160 146M50 222H150" /></g><g fill="#2b5fa8">{[0, 60, 120, 180, 240, 300].map((r) => <path key={r} d="M100 186Q88 172 100 158Q112 172 100 186z" transform={`rotate(${r} 100 186)`} />)}<path d="M52 178l8 9-8 9-5-9zM148 178l6 9-6 9-8-9z" /></g><circle cx="100" cy="186" r="6" fill="#fbc02d" />
      </svg>
      <div className="prop right"><span className="toy"><ArtOf kind={toy} /></span><svg viewBox="0 0 240 150">
        <ellipse cx="120" cy="142" rx="112" ry="8" fill="#4a2716" opacity=".45" />
        <path d="M18 100H214q12 20 0 40H18q-14-20 0-40z" fill="#2b3a8c" /><path d="M32 108H220q-8 12 0 24H32q-8-12 0-24z" fill="#fff6e3" /><path d="M34 116H214M34 124H214" stroke="#d9c8a4" strokeWidth="2" /><path d="M18 132H214v8H18z" fill="#1f2b6b" />
        <path d="M40 58H200q12 21 0 42H40q-12-21 0-42z" fill="#d8344b" /><path d="M30 67H190q8 12 0 24H30q-8-12 0-24z" fill="#fff6e3" /><path d="M34 75H186M34 83H186" stroke="#d9c8a4" strokeWidth="2" /><path d="M34 92H200v8H36z" fill="#a81f3f" />
        <path d="M44 22H186q10 18 0 36H44q-12-18 0-36z" fill="#159a98" /><path d="M56 30H192q-7 10 0 20H56q-7-10 0-20z" fill="#fff6e3" /><path d="M58 37H186M58 44H186" stroke="#d9c8a4" strokeWidth="2" /><path d="M44 51H186v7H44z" fill="#0c7078" />
      </svg></div>
    </div>
  );
});
