import { useEffect, useRef, useState } from 'react';
import { LESSONS, T, type Art } from './chapter';
import { load, PER_LEVEL, points, save, type Save } from './store';
import { click, setSound } from './sound';
import { ArtOf, Defs, Markhor, Star } from './art';
import { SPOTS, W, World } from './Scene';
import { Icon, NavArt } from './icons';
import Lesson from './Lesson';

// An eight-pointed star, as on Multan and Lahore tiles.
const STAR8 = 'M50 4L63.500 17.400H82.500V36.500L96 50L82.500 63.500V82.500H63.500L50 96L36.500 82.500H17.500V63.500L4 50L17.500 36.500V17.400H36.500z';
const Stone = ({ n }: { n: number }) => <span className="stone"><svg viewBox="-4 -4 108 120" aria-hidden="true"><path className="s3" d={STAR8} transform="translate(0 11)" /><path className="s1" d={STAR8} /><circle cx="50" cy="50" r="31" className="s2" /><path d="M27 41A25 25 0 0148 25" className="s4" /></svg><b>{n}</b></span>;
const PRIZE: Art[] = ['mango', 'turtle', 'butterfly', 'apple', 'rabbit', 'star', 'bird', 'marble'];
const Rosette = ({ art, won }: { art: Art; won: boolean }) => <span className="rosette"><svg viewBox="0 0 100 118" aria-hidden="true"><path d="M30 70L22 116l15-8 11 10 6-40zM70 70l8 46-15-8-11 10-6-40z" fill={won ? '#d8344b' : '#cdbfa6'} /><path d={STAR8} fill={won ? '#e79a14' : '#d9ccb4'} strokeWidth="6" strokeLinejoin="round" stroke={won ? '#fbc02d' : '#e9dfcb'} /><circle cx="50" cy="50" r="30" fill={won ? '#fff6e3' : '#f3ecdd'} /></svg><i><ArtOf kind={art} /></i></span>;

export default function App() {
  const [data, setData] = useState<Save>(load);
  const [stop, setStop] = useState<number | null>(null);
  const [note, setNote] = useState('');
  const [page, setPage] = useState<'map' | 'medals'>('map');
  const [gain, setGain] = useState({ n: 0, id: 0 });
  const t = T[data.lang], got = Object.values(data.stars).reduce((a, b) => a + b, 0);
  const firstNew = LESSONS.findIndex((l) => !data.stars[l.id]);
  const all = firstNew < 0, here = all ? LESSONS.length - 1 : firstNew;
  const level = Math.floor(data.xp / PER_LEVEL) + 1, part = data.xp % PER_LEVEL;
  const map = useRef<HTMLDivElement>(null);

  useEffect(() => {
    save(data); setSound(data.sound);
    document.documentElement.lang = data.lang;
    document.documentElement.dir = data.lang === 'ur' ? 'rtl' : 'ltr';
  }, [data]);
  useEffect(() => {
    const m = map.current;
    if (stop === null && m) m.scrollLeft = (SPOTS[here][0] / W) * m.scrollWidth - m.clientWidth / 2;
  }, [stop, here, page]);
  useEffect(() => { // an ordinary mouse wheel moves along the road
    const m = map.current; if (!m) return;
    const on = (e: WheelEvent) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { e.preventDefault(); m.scrollLeft += e.deltaY * (e.deltaMode ? 30 : 1); } };
    m.addEventListener('wheel', on, { passive: false });
    return () => m.removeEventListener('wheel', on);
  }, [stop, page]);
  const slide = (d: number) => { click(); map.current?.scrollBy({ left: d * map.current.clientWidth * 0.7, behavior: 'smooth' }); };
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

  const langButton = <button className="pill" lang={data.lang === 'en' ? 'ur' : 'en'} onClick={() => setData((d) => ({ ...d, lang: d.lang === 'en' ? 'ur' : 'en' }))}>{data.lang === 'en' ? 'اردو' : 'English'}</button>;
  const soundButton = <button className="round" aria-label={t.sound} aria-pressed={data.sound} onClick={() => setData((d) => ({ ...d, sound: !d.sound }))}><Icon n={data.sound ? 'sound' : 'mute'} /></button>;
  const score = (
    <div className="score" role="img" aria-label={`${t.level} ${level}, ${data.xp} XP`}>
      <b className="lvl"><small>{t.level}</small>{level}</b>
      <span className="xp"><i style={{ width: `${(part / PER_LEVEL) * 100}%` }} /><em dir="ltr">{data.xp} XP</em></span>
      {gain.n > 0 && <span key={gain.id} className="gain" dir="ltr">+{gain.n}</span>}
    </div>
  );
  const controls = <>{score}<div className="controls">{langButton}{soundButton}</div></>;

  return (
    <><Defs />
      {stop === null ? (
        <main className="home">
          <nav className="side">
            <div className="logo"><b>ILM</b><small lang="en">I Love Math</small></div>
            {(['map', 'medals'] as const).map((p) => <button key={p} className="nav" aria-current={page === p ? 'page' : undefined} onClick={() => { click(); setPage(p); }}><NavArt n={p === 'map' ? 'map' : 'medal'} /><span>{p === 'map' ? t.map : t.medals}</span></button>)}
            <div className="sets">{langButton}{soundButton}</div>
          </nav>
          <div className="view">
            <header className="top">
              <div className="name"><small>{t.chapter}</small><h1>{t.name}</h1></div>
              <div className="total" role="img" aria-label={`${got} ${t.stars}`}><Star on /><span dir="ltr">{got}/{LESSONS.length * 3}</span></div>
              {score}
            </header>
            {page === 'map' ? <>
              <div className="map" ref={map} dir="ltr">
                <div className="world" style={{ aspectRatio: `${W}/900` }}><World />
                  {LESSONS.map((l, k) => {
                    const s = data.stars[l.id] ?? 0;
                    return (
                      <button key={l.id} className={`stop ${s ? 'done' : k === here ? 'now' : ''}`} style={{ left: `${(SPOTS[k][0] / W) * 100}%`, top: `${SPOTS[k][1] / 9}%` }} onClick={() => { click(); setStop(k); }}>
                        {k === here && <span className="guide"><Markhor mood={all ? 'cheer' : 'happy'} /></span>}
                        <Stone n={k + 1} />
                        <span className="label" dir="auto" lang={data.lang}>{l.title[data.lang]}</span>
                        <span className="stars">{[1, 2, 3].map((n) => <Star key={n} on={n <= s} />)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <button className="round go-l" aria-label={t.left} onClick={() => slide(-1)}><Icon n="back" /></button><button className="round go-r" aria-label={t.right} onClick={() => slide(1)}><Icon n="back" /></button>
              {all && <div className="medal"><Star on /><b>{t.medal}</b></div>}
            </> : (
              <div className="medals">{LESSONS.map((l, k) => {
                const s = data.stars[l.id] ?? 0;
                return <button key={l.id} className={`award ${s ? 'won' : ''}`} onClick={() => { click(); setStop(k); }}><Rosette art={PRIZE[k]} won={s > 0} /><b>{l.title[data.lang]}</b><span className="stars">{[1, 2, 3].map((n) => <Star key={n} on={n <= s} />)}</span></button>;
              })}</div>
            )}
          </div>
        </main>
      ) : (
        <Lesson key={stop} lesson={LESSONS[stop]} lang={data.lang} controls={controls} note={setNote}
          log={(a) => { const n = points(a); setData((d) => ({ ...d, log: [...d.log, a], xp: d.xp + n })); if (n) setGain((g) => ({ n, id: g.id + 1 })); if (part + n >= PER_LEVEL) setNote(`${t.level} ${level + 1}!`); }}
          finish={(n) => setData((d) => ({ ...d, stars: { ...d.stars, [LESSONS[stop].id]: Math.max(n, d.stars[LESSONS[stop].id] ?? 0) } }))}
          toMap={() => { setGain({ n: 0, id: 0 }); setStop(null); }} toNext={stop < LESSONS.length - 1 ? () => setStop(stop + 1) : undefined} />
      )}
      <div className={`note ${note ? 'show' : ''}`} role="status">{note}</div>
    </>
  );
}
