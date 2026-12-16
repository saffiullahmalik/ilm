import { memo } from 'react';
import type { Art, Theme } from './chapter';
import { ArtOf } from './art';
import { Tiles, type Motif } from './Tiles';
// The room a lesson happens in: a tiled wall, a wooden table and a few things on it. Quiet colours, so the board stays the star.
const LOOK: Record<Theme, [wall: string, line: string, deep: string, trim: string, toy: Art]> = {
  orchard: ['#e3bd4b', '#f2d796', '#d8a300', '#b79241', 'mango'], pond: ['#0059a9', '#4390cd', '#0e3571', '#00b1dc', 'turtle'], fair: ['#cb6b5e', '#e2716d', '#9f584e', '#e6d6a3', 'butterfly'], hills: ['#61b96f', '#93d378', '#558f6e', '#3a7f62', 'apple'],
  snow: ['#9ebaeb', '#d7f0fa', '#6f87b3', '#335faf', 'rabbit'], bees: ['#cc9a3b', '#fed65e', '#b79241', '#825016', 'bird'], night: ['#335faf', '#6f87b3', '#23467e', '#193366', 'star'], rail: ['#60afa0', '#a4dcea', '#3a8170', '#31695b', 'marble'],
};
/** Every lesson has its own tessellation. */
const MOTIF: Record<Theme, Motif> = { orchard: ['octagons', 67.5, 118], pond: ['hexagons', 60, 92], fair: ['twelves', 60, 168], hills: ['trihex', 60, 120], snow: ['great', 60, 210], bees: ['rhombi', 55, 138], night: ['twelves', 75, 168], rail: ['octagons', 52, 118] };
export const Room = memo(({ theme }: { theme: Theme }) => {
  const [wall, line, deep, trim, toy] = LOOK[theme];
  return (
    <div className="room" style={{ background: wall }} aria-hidden="true">
      <div className="wall"><Tiles id={theme} motif={MOTIF[theme]} line={line} deep={deep} /></div>
      <div className="sun" />
      <svg className="bunting" viewBox="0 0 1600 120" preserveAspectRatio="xMidYMin slice">{[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${k * 400} 0)`}><path d="M0 12Q200 92 400 12" fill="none" stroke="#ffffff" strokeWidth="4" />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const t = (i + 0.5) / 8, x = t * 400, y = 12 + 160 * t * (1 - t); return <g key={i} transform={`translate(${x} ${y}) rotate(${(0.5 - t) * 34})`}><path d="M-17 0H17L0 38z" fill={['#ffde3f', '#db4745', '#ffffff', '#00b1dc'][(i + k) % 4]} /><path d="M0 0H17L0 38z" fill="#613c11" opacity=".14" /></g>; })}</g>)}</svg>
      <div className="frieze" style={{ ['--a' as string]: trim, ['--b' as string]: wall }} /><div className="table" />
      <svg className="prop left" viewBox="0 0 200 250">
        <ellipse cx="100" cy="240" rx="88" ry="10" fill="#613c11" opacity=".45" />
        <g strokeLinejoin="round"><path d="M62 130L46 26l9-16 12 13 16 104z" fill="#ffde3f" /><path d="M46 26l9-16 12 13-10 5z" fill="#e3d4a2" /><path d="M52 15l3-5 4 4z" fill="#2a2d4b" /><path d="M57 26l10-3 16 104-10 2z" fill="#d5940b" />
          <path d="M88 130L92 14l11-14 10 15-2 115z" fill="#ef5a2c" /><path d="M92 14l11-14 10 15-11 5z" fill="#e3d4a2" /><path d="M99 5l4-5 4 6z" fill="#2a2d4b" /><path d="M103 18l10-3-2 115h-10z" fill="#9c1c27" />
          <path d="M112 130L138 34l14-9 5 16-26 92z" fill="#3ab24b" /><path d="M138 34l14-9 5 16-11-1z" fill="#e3d4a2" /><path d="M147 28l5-3 2 6z" fill="#2a2d4b" /><path d="M146 40l11 1-26 92-10-2z" fill="#2c913f" /></g>
        <path d="M40 122H160Q172 160 154 222Q150 240 130 240H70Q50 240 46 222Q28 160 40 122z" fill="#ffffff" /><path d="M136 122h24Q172 160 154 222Q150 240 130 240H104Q140 210 136 122z" fill="#dbe1e5" /><path d="M34 114H166v16H34z" fill="#0e59a5" /><path d="M138 114h28v16h-28z" fill="#0e3571" />
        <g fill="none" stroke="#0e59a5" strokeWidth="5" strokeLinecap="round"><path d="M41 146Q56 160 71 146T101 146T131 146T160 146M50 222H150" /></g><g fill="#0e59a5">{[0, 60, 120, 180, 240, 300].map((r) => <path key={r} d="M100 186Q88 172 100 158Q112 172 100 186z" transform={`rotate(${r} 100 186)`} />)}<path d="M52 178l8 9-8 9-5-9zM148 178l6 9-6 9-8-9z" /></g><circle cx="100" cy="186" r="6" fill="#ffde3f" />
      </svg>
      <div className="prop right"><span className="toy"><ArtOf kind={toy} /></span><svg viewBox="0 0 240 150">
        <ellipse cx="120" cy="142" rx="112" ry="8" fill="#613c11" opacity=".45" />
        <path d="M18 100H214q12 20 0 40H18q-14-20 0-40z" fill="#0e59a5" /><path d="M32 108H220q-8 12 0 24H32q-8-12 0-24z" fill="#e3d4a2" /><path d="M34 116H214M34 124H214" stroke="#c99150" strokeWidth="2" /><path d="M18 132H214v8H18z" fill="#0e3571" />
        <path d="M40 58H200q12 21 0 42H40q-12-21 0-42z" fill="#ef5a2c" /><path d="M30 67H190q8 12 0 24H30q-8-12 0-24z" fill="#e3d4a2" /><path d="M34 75H186M34 83H186" stroke="#c99150" strokeWidth="2" /><path d="M34 92H200v8H36z" fill="#9c1c27" />
        <path d="M44 22H186q10 18 0 36H44q-12-18 0-36z" fill="#2db372" /><path d="M56 30H192q-7 10 0 20H56q-7-10 0-20z" fill="#e3d4a2" /><path d="M58 37H186M58 44H186" stroke="#c99150" strokeWidth="2" /><path d="M44 51H186v7H44z" fill="#009768" />
      </svg></div>
    </div>
  );
});
