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
