const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const paths = {
  hand: <path {...p} d="M8 12V5.500a1.5 1.5 0 013 0V11m0-1V4a1.5 1.5 0 013 0v7m0-5a1.5 1.5 0 013 0v7c0 5-2.5 8-6.5 8S6 18.5 4 14.500a1.6 1.6 0 012.7-1.600L8 14.5" />,
  pen: <path {...p} d="M4 20l1.2-4.500L16 4.700a2 2 0 013 0l.3.300a2 2 0 010 3L8.5 18.800zM14 7l3 3" />,
  marker: <path {...p} d="M9 14l7.5-9.5 4 3.500L13 17H9.500zM9.5 17L6 20.500h5M3 20.500h1" />,
  eraser: <path {...p} d="M8.5 19.500L3.8 15a1.8 1.8 0 010-2.500L12 4.300a1.8 1.8 0 012.5 0l5 5a1.8 1.8 0 010 2.500l-7.7 7.700zM8 8.500l7.5 7.500M8.5 19.500H20" />,
  undo: <path {...p} d="M8.5 5L4 9.5 8.5 14M4.5 9.500H14a5 5 0 010 10h-3" />,
  clear: <path {...p} d="M4 7h16M9.5 7V4.500h5V7M6.5 7l1 13h9l1-13M10 11v5.500M14 11v5.5" />,
  paper: <><rect {...p} x="4" y="4" width="16" height="16" rx="3" /><path {...p} strokeWidth="1.6" d="M4 9.300h16M4 14.700h16M9.3 4v16M14.7 4v16" /></>,
  back: <path {...p} strokeWidth="3.5" d="M15 4l-8 8 8 8" />,
  sound: <><path d="M4 9v6h4l6 5V4L8 9z" fill="currentColor" /><path {...p} d="M17.5 8q3 4 0 8" /></>,
  mute: <><path d="M4 9v6h4l6 5V4L8 9z" fill="currentColor" /><path {...p} d="M17 9.500l5 5M22 9.500l-5 5" /></>,
  del: <path {...p} d="M9 5h10a2 2 0 012 2v10a2 2 0 01-2 2H9l-6-7zM11.5 9.500l5 5M16.5 9.500l-5 5" />,
  check: <path {...p} strokeWidth="4" d="M5 13l5 5L20 6.5" />,
  next: <path {...p} strokeWidth="4" d="M5 12h13M12.5 6l6 6-6 6" />,
};
export const Icon = ({ n }: { n: keyof typeof paths }) => <svg viewBox="0 0 24 24" aria-hidden="true">{paths[n]}</svg>;

/** Desk tools, drawn as real things. The pen and marker show the chosen colour. */
export const ToolArt = ({ n, ink }: { n: 'hand' | 'pen' | 'marker' | 'eraser'; ink: string }) => (
  <svg viewBox="0 0 48 48" aria-hidden="true">{{
    hand: <><path d="M17 27V10a4 4 0 018 0v11l10 2.500q5 1.500 4.500 7L38 37q-1.500 7-8 7h-5q-4 0-7-4l-7.500-9.500q-2-3 .5-4.500t4.500 0z" fill="#dc9f72" stroke="#85472a" strokeWidth="2.4" strokeLinejoin="round" /><path d="M25 21v6M31 23v5" stroke="#85472a" strokeWidth="2" strokeLinecap="round" /><path d="M11 10q1-6 6-8M31 10q-1-5-5-8" stroke="#fbc02d" strokeWidth="3" fill="none" strokeLinecap="round" /></>,
    pen: <><path d="M6 42l3.500-11L33 7.500l7.500 7.500L17 38.500z" fill={ink} /><path d="M13.500 35L36.800 11.200l3.700 3.800L17 38.500z" fill="#000" opacity=".22" /><path d="M6 42l3.500-11 7.500 7.500z" fill="#f3d3a4" /><path d="M6 42l1.500-4.800 3.300 3.300z" fill={ink} /><path d="M30 10.500l7.500 7.500 4-4q2-2 0-4L38 6.500q-2-2-4 0z" fill="#fff6e3" /><path d="M30 10.500l7.500 7.500" stroke="#fbc02d" strokeWidth="3.500" /></>,
    marker: <><path d="M15 26L32 6l11 9.500L26 35.500z" fill="#fbc02d" /><path d="M21 31L38 11l5 4.500L26 35.500z" fill="#e79a14" /><path d="M15 26l11 9.500-4 4H15.500L11 35z" fill="#fff6e3" /><path d="M11 35l4.500 4.500L12 43H5z" fill={ink} /></>,
    eraser: <><path d="M7 29L25 9q2-2 4.500 0L41 19q2 2 0 4.500L24 42h-8L7 34q-2-2 0-5z" fill="#2b5fa8" /><path d="M7 29l7-7.500L30.500 36 24 42h-8L7 34q-2-2 0-5z" fill="#f06a95" /><path d="M14 21.500L30.500 36l3-3L17 18.200z" fill="#fff6e3" /></>,
  }[n]}</svg>
);
export const NavArt = ({ n }: { n: 'map' | 'medal' }) => (
  <svg viewBox="0 0 48 48" aria-hidden="true">{n === 'map'
    ? <><path d="M4 12l13-6 14 6 13-6v30l-13 6-14-6-13 6z" fill="#fff6e3" /><path d="M17 6l14 6v30l-14-6z" fill="#a9d68a" /><path d="M31 12l13-6v30l-13 6z" fill="#8bd0d2" /><path d="M9 33q6-8 13-5t15-9" fill="none" stroke="#d8344b" strokeWidth="3" strokeDasharray="4 4.500" strokeLinecap="round" /><path d="M37 21q-7-7 0-12 7 5 0 12z" fill="#d8344b" /></>
    : <><path d="M14 4h9l4 15-8 4zM34 4h-9l-4 15 8 4z" fill="#d8344b" /><path d="M34 4h-9l-2 7.500 6 11.500z" fill="#a81f3f" /><circle cx="24" cy="31" r="14" fill="#e79a14" /><circle cx="24" cy="30" r="13" fill="#fbc02d" /><path d="M24 21l2.800 5.800 6.300.8-4.600 4.400 1.200 6.300L24 35.200l-5.700 3.100 1.200-6.300-4.600-4.400 6.300-.8z" fill="#fff6e3" /></>}</svg>
);
