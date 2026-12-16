import { useEffect, useRef, type ReactNode } from 'react';
import { Back, FORT, Front, SPOTS, W, World } from './Scene';

/** The sliding world. Drag it, roll the mouse wheel, swipe it or use the little map. */
export default function MapView({ here, open, done, name, children }: { here: number; open: boolean; done: boolean[]; name: string; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null), map = useRef<HTMLDivElement>(null), pane = useRef<HTMLElement>(null);
  const push = useRef(0), raf = useRef(0);

  useEffect(() => {
    const m = map.current!, layers = [...box.current!.querySelectorAll<HTMLElement>('.layer')];
    const things = [...m.querySelectorAll<SVGElement>('[data-deep]')].map((el) => ({ el, x: Number(el.dataset.x) / W, deep: Number(el.dataset.deep) }));
    let wide = 0, seen = 0;
    const place = () => {
      const left = m.scrollLeft;
      for (const { el, x, deep } of things) { const off = x * wide - left - seen / 2; if (Math.abs(off) < seen * 1.2) el.style.translate = `${(off * deep).toFixed(1)}px`; }
      for (const l of layers) l.style.transform = `translate3d(${-left * Number(l.dataset.speed)}px,0,0)`;
      if (pane.current) { pane.current.style.left = `${(left / wide) * 100}%`; pane.current.style.width = `${(seen / wide) * 100}%`; }
    };
    const glide = () => { m.scrollLeft += push.current; push.current *= 0.92; raf.current = Math.abs(push.current) > 0.4 ? requestAnimationFrame(glide) : 0; };
    const go = () => { if (!raf.current) raf.current = requestAnimationFrame(glide); };
    const wheel = (e: WheelEvent) => { if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return; e.preventDefault(); push.current += e.deltaY * (e.deltaMode ? 30 : 1) * 0.1; go(); };
    // Touch screens already swipe; this gives the mouse the same feel.
    let x = 0, moved = 0, held = false;
    const down = (e: PointerEvent) => { push.current = 0; if (e.pointerType !== 'mouse' || e.button) return; held = true; x = e.clientX; moved = 0; };
    const move = (e: PointerEvent) => { if (!held) return; const d = x - e.clientX; x = e.clientX; moved += Math.abs(d); if (moved > 6) { m.classList.add('held'); m.scrollLeft += d; push.current = push.current * 0.6 + d * 0.4; } };
    const up = () => { if (!held) return; held = false; if (moved > 6) go(); setTimeout(() => { m.classList.remove('held'); moved = 0; }); };
    const click = (e: Event) => { if (moved > 6) { e.stopPropagation(); e.preventDefault(); moved = 0; } };
    const size = new ResizeObserver(() => { wide = m.scrollWidth; seen = m.clientWidth; place(); }); size.observe(m);
    m.addEventListener('scroll', place, { passive: true }); m.addEventListener('wheel', wheel, { passive: false });
    m.addEventListener('pointerdown', down); addEventListener('pointermove', move); addEventListener('pointerup', up); m.addEventListener('click', click, true);
    m.scrollLeft = (SPOTS[here][0] / W) * m.scrollWidth - m.clientWidth / 2;
    return () => { size.disconnect(); cancelAnimationFrame(raf.current); raf.current = 0; removeEventListener('pointermove', move); removeEventListener('pointerup', up); };
  }, [here]);
  const jump = (part: number) => { const m = map.current!; push.current = 0; m.scrollTo({ left: part * m.scrollWidth - m.clientWidth / 2, behavior: 'smooth' }); };
  const pts = SPOTS.map(([x, y]) => [(x / W) * 300, (y - 590) * 0.17 + 10]);

  return (
    <div className="mapbox" ref={box} dir="ltr">
      <Back />
      <div className="map" ref={map}><div className="world" style={{ aspectRatio: `${W}/900` }}><World open={open} />{children}</div></div>
      <Front />
      <button className="mini-map" aria-label={name} onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); jump((e.clientX - r.left) / r.width); }}>
        <svg viewBox="0 0 300 38" aria-hidden="true"><polyline points={[...pts, [(FORT / W) * 300, 20]].join(' ')} fill="none" stroke="#ffffff" strokeWidth="4" strokeLinejoin="round" />{pts.map(([x, y], k) => <circle key={k} cx={x} cy={y} r={k === here ? 8 : 6} fill={done[k] ? '#2db372' : k === here ? '#fed65e' : '#a3a3a3'} stroke="#ffffff" strokeWidth="2.5" />)}<g transform={`translate(${(FORT / W) * 300 - 281} 0)`}><path d="M268 32V14l6-6 7-6 7 6 6 6v18z" fill={open ? '#fed65e' : '#e5e5e5'} stroke="#ffffff" strokeWidth="2.5" strokeLinejoin="round" /><path d="M276 32V22q5-8 10 0v10z" fill="#ffffff" /></g></svg>
        <i ref={pane} />
      </button>
    </div>
  );
}
