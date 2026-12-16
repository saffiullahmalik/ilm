import { useEffect, useRef } from 'react';
export type Tool = 'hand' | 'pen' | 'marker' | 'eraser';
export const INKS = ['#2b3a8c', '#d8344b', '#0f8f8d', '#3f9142', '#ef7d1a'];
/** `hits`: the objects this line goes around. */
export type Stroke = { tool: Tool; ink: string; pts: [number, number][]; hits?: number[] };
type Props = { tool: Tool; ink: string; dark: boolean; strokes: Stroke[]; add: (s: Stroke, px: [number, number][]) => void; label: string };
/** Whatever can be tapped under the drawing layer. */
const under = (x: number, y: number) => document.elementsFromPoint(x, y).map((e) => e.closest('.field button, .field [data-tap]')).find(Boolean);

/** Drawing layer over the question. Points are kept relative to the centre and width, so drawings survive a resize. */
export default function Pen({ tool, ink, dark, strokes, add, label }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const live = useRef<Stroke | null>(null);
  const raf = useRef(0);

  const draw = () => {
    raf.current = 0;
    const c = ref.current; if (!c) return;
    const r = c.getBoundingClientRect(), d = devicePixelRatio || 1, g = c.getContext('2d')!;
    const w = Math.round(r.width * d), h = Math.round(r.height * d);
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); g.translate(w / 2, h / 2); g.lineCap = g.lineJoin = 'round';
    for (const s of live.current ? [...strokes, live.current] : strokes) {
      g.globalCompositeOperation = s.tool === 'eraser' ? 'destination-out' : 'source-over';
      g.globalAlpha = s.tool === 'marker' ? 0.38 : 1;
      g.strokeStyle = dark && s.ink === INKS[0] ? '#ffffff' : s.ink;
      g.lineWidth = { hand: 0, pen: 5, marker: 22, eraser: 34 }[s.tool] * d;
      g.beginPath();
      const p = s.pts.map(([x, y]) => [x * w, y * w]);
      g.moveTo(p[0][0], p[0][1]);
      if (p.length === 1) g.lineTo(p[0][0] + 0.1, p[0][1]);
      for (let i = 1; i < p.length; i++) g.quadraticCurveTo(p[i - 1][0], p[i - 1][1], (p[i - 1][0] + p[i][0]) / 2, (p[i - 1][1] + p[i][1]) / 2);
      if (p.length > 1) g.lineTo(p[p.length - 1][0], p[p.length - 1][1]);
      g.stroke();
    }
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  };
  const ask = () => { if (!raf.current) raf.current = requestAnimationFrame(draw); };
  const latest = useRef(draw); latest.current = draw;
  useEffect(() => { draw(); });
  useEffect(() => { const ro = new ResizeObserver(() => latest.current()); ro.observe(ref.current!); return () => { ro.disconnect(); cancelAnimationFrame(raf.current); raf.current = 0; }; }, []);

  const point = (e: PointerEvent | React.PointerEvent): [number, number] => {
    const r = ref.current!.getBoundingClientRect();
    return [(e.clientX - r.left - r.width / 2) / r.width, (e.clientY - r.top - r.height / 2) / r.width];
  };
  const end = () => {
    const s = live.current; if (!s) return;
    live.current = null;
    const r = ref.current!.getBoundingClientRect();
    const px = s.pts.map(([x, y]): [number, number] => [x * r.width + r.left + r.width / 2, y * r.width + r.top + r.height / 2]);
    // A short touch with a pen is a tap on the thing below, not a dot of ink.
    const target = s.tool !== 'eraser' && px.every(([x, y]) => Math.hypot(x - px[0][0], y - px[0][1]) < 9) && under(...px[0]);
    if (target) { ask(); target.dispatchEvent(new MouseEvent('click', { bubbles: true })); } else add(s, px);
  };
  return (
    <canvas ref={ref} className={`pen ${tool}`} aria-label={label}
      onPointerDown={(e) => { if (!e.isPrimary || live.current) return; e.currentTarget.setPointerCapture(e.pointerId); live.current = { tool, ink, pts: [point(e)] }; ask(); }}
      onPointerMove={(e) => { if (!live.current || !e.isPrimary) return; const more = e.nativeEvent.getCoalescedEvents?.() ?? []; (more.length ? more : [e.nativeEvent]).forEach((x) => live.current!.pts.push(point(x))); ask(); }}
      onPointerUp={(e) => e.isPrimary && end()} onPointerCancel={end} />
  );
}
