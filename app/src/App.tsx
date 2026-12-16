import { useEffect, useRef, useState } from 'react';
import { LESSONS, T } from './chapter';
import { load, save, type Save } from './store';
import { click, setSound } from './sound';
import { Defs, Markhor, Star } from './art';
import { SPOTS, W, World } from './Scene';
import { Icon } from './icons';
import Lesson from './Lesson';

export default function App() {
  const [data, setData] = useState<Save>(load);
  const [stop, setStop] = useState<number | null>(null);
  const [note, setNote] = useState('');
  const t = T[data.lang], got = Object.values(data.stars).reduce((a, b) => a + b, 0);
  const firstNew = LESSONS.findIndex((l) => !data.stars[l.id]);
  const all = firstNew < 0, here = all ? LESSONS.length - 1 : firstNew;
  const map = useRef<HTMLDivElement>(null);

  useEffect(() => {
    save(data); setSound(data.sound);
    document.documentElement.lang = data.lang;
    document.documentElement.dir = data.lang === 'ur' ? 'rtl' : 'ltr';
  }, [data]);
  useEffect(() => {
    const m = map.current;
    if (stop === null && m) m.scrollLeft = (SPOTS[here][0] / W) * m.scrollWidth - m.clientWidth / 2;
  }, [stop, here]);
  useEffect(() => {
    if (!note) return;
    const id = setTimeout(() => setNote(''), 3500);
    return () => clearTimeout(id);
  }, [note]);
  useEffect(() => { // the guide's eyes follow the pointer
    const on = (e: PointerEvent) => { const s = document.documentElement.style; s.setProperty('--lx', `${(e.clientX / innerWidth - 0.5) * 9}px`); s.setProperty('--ly', `${(e.clientY / innerHeight - 0.5) * 9}px`); };
    addEventListener('pointermove', on, { passive: true });
    return () => removeEventListener('pointermove', on);
  }, []);

  const controls = (
    <div className="controls">
      <button className="pill" lang={data.lang === 'en' ? 'ur' : 'en'} onClick={() => setData((d) => ({ ...d, lang: d.lang === 'en' ? 'ur' : 'en' }))}>{data.lang === 'en' ? 'اردو' : 'English'}</button>
      <button className="round" aria-label={t.sound} aria-pressed={data.sound} onClick={() => setData((d) => ({ ...d, sound: !d.sound }))}><Icon n={data.sound ? 'sound' : 'mute'} /></button>
    </div>
  );

  return (
    <><Defs />
      {stop === null ? (
        <main className="home">
          <header className="bar">
            <div className="brand"><b>ILM</b><h1><small>{t.chapter}</small>{t.name}</h1></div>
            <div className="total" role="img" aria-label={`${got} ${t.stars}`}><Star on /><span dir="ltr">{got}/{LESSONS.length * 3}</span></div>
            {controls}
          </header>
          <div className="map" ref={map} dir="ltr">
            <div className="world" style={{ aspectRatio: `${W}/900` }}><World />
              {LESSONS.map((l, k) => {
                const s = data.stars[l.id] ?? 0;
                return (
                  <button key={l.id} className={`stop ${s ? 'done' : k === here ? 'now' : ''}`} style={{ left: `${(SPOTS[k][0] / W) * 100}%`, top: `${SPOTS[k][1] / 9}%` }} onClick={() => { click(); setStop(k); }}>
                    {k === here && <span className="guide"><Markhor mood={all ? 'cheer' : 'happy'} /></span>}
                    <span className="stone">{k + 1}</span>
                    <span className="label" dir="auto" lang={data.lang}>{l.title[data.lang]}</span>
                    <span className="stars">{[1, 2, 3].map((n) => <Star key={n} on={n <= s} />)}</span>
                  </button>
                );
              })}
            </div>
          </div>
          {all && <div className="medal"><Star on /><b>{t.medal}</b></div>}
        </main>
      ) : (
        <Lesson key={stop} lesson={LESSONS[stop]} lang={data.lang} controls={controls} note={setNote}
          log={(a) => setData((d) => ({ ...d, log: [...d.log, a] }))}
          finish={(n) => setData((d) => ({ ...d, stars: { ...d.stars, [LESSONS[stop].id]: Math.max(n, d.stars[LESSONS[stop].id] ?? 0) } }))}
          toMap={() => setStop(null)} toNext={stop < LESSONS.length - 1 ? () => setStop(stop + 1) : undefined} />
      )}
      <div className={`note ${note ? 'show' : ''}`} role="status">{note}</div>
    </>
  );
}
