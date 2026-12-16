import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { T, starsFor, type Lang, type Lesson as L } from './chapter';
import type { Attempt } from './store';
import { Markhor, Star } from './art';
import { Scene } from './Scene';
import { Icon } from './icons';
import Pen, { INKS, type Stroke, type Tool } from './Pen';
import View, { Die } from './Views';
import { burstAt, celebrate } from './fx';
import { boing, click, fanfare, pop, right, say, soft } from './sound';

type Phase = 'ask' | 'retry' | 'show' | 'right';
type Props = { lesson: L; lang: Lang; controls: ReactNode; note: (s: string) => void; log: (a: Attempt) => void; finish: (stars: number) => void; toMap: () => void; toNext?: () => void };
const newSeed = () => Math.floor(Math.random() * 2 ** 31);
const PAPERS = ['plain', 'dots', 'squares', 'night'];

export default function Lesson({ lesson, lang, controls, note, log, finish, toMap, toNext }: Props) {
  const t = T[lang], total = lesson.qs.length;
  const [seed, setSeed] = useState(newSeed);
  const [i, setI] = useState(0);
  const done = i >= total, q = lesson.qs[Math.min(i, total - 1)];
  const [taps, setTaps] = useState<number[]>([]);
  const [vals, setVals] = useState<string[]>(() => q.answers.map(() => ''));
  const [active, setActive] = useState(0);
  const [phase, setPhase] = useState<Phase>('ask');
  const [msg, setMsg] = useState('');
  const [tries, setTries] = useState(0);
  const [first, setFirst] = useState<boolean[]>([]);
  const penFirst = q.kind === 'count' && !!q.pen;
  const [tool, setTool] = useState<Tool>('hand');
  const [ink, setInk] = useState(1);
  const [paper, setPaper] = useState(0);
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const started = useRef(Date.now());
  const field = useRef<HTMLDivElement>(null), go = useRef<HTMLButtonElement>(null), big = useRef<HTMLDivElement>(null);
  const [wide, setWide] = useState(true);
  const open = phase === 'ask' || phase === 'retry';
  const ok = vals.map((v, k) => v !== '' && Number(v) === q.answers[k]);
  const inline = q.kind === 'chart' || q.kind === 'honey' || q.kind === 'cards';
  const tip = t.hint[penFirst ? 'pen' : q.kind];
  const correct = first.filter(Boolean).length;

  useEffect(() => {
    if (!field.current) return;
    const ro = new ResizeObserver(([e]) => setWide(e.contentRect.width > e.contentRect.height * 1.25));
    ro.observe(field.current);
    return () => ro.disconnect();
  }, [done, i, seed]); // each question has a new board
  useEffect(() => {
    if (done) return;
    started.current = Date.now(); setTool(penFirst ? 'pen' : 'hand');
    say(q.ask[lang], lang);
  }, [i, seed, lang]); // eslint-disable-line react-hooks/exhaustive-deps

  // Worked solution: count the objects one at a time.
  const steps = phase !== 'show' || penFirst ? 0 : q.kind === 'count' ? q.n : q.kind === 'hop' ? q.add : q.kind === 'strips' && q.b === undefined ? Math.ceil(q.a / (q.frame ? 5 : 10)) : 0;
  const counting = taps.length < steps;
  useEffect(() => {
    if (!counting) return;
    const id = setTimeout(() => { setTaps((x) => [...x, x.length]); pop(taps.length + 1); }, q.kind === 'count' ? 260 : 600);
    return () => clearTimeout(id);
  }, [counting, taps, q]);

  const tap = (k: number, el?: Element) => {
    if (!open) return;
    if (taps.includes(k) && q.kind !== 'hop') { setTaps(taps.filter((x) => x !== k)); click(); return; }
    const n = q.kind === 'dice' ? taps.filter((x) => q.dice[x] === q.dice[k]).length + 1 : taps.length + 1;
    setTaps([...taps, k]);
    if (el) burstAt(el, 7, 170);
    if (q.kind === 'hop') boing(); else { pop(n); if (q.kind !== 'strips') say(String(n), lang); }
  };
  const pick = (k: number) => { if (open && !(phase === 'retry' && ok[k])) { setActive(k); click(); } };
  const nextEmpty = (v: string[], from: number) => { for (let d = 1; d <= v.length; d++) { const k = (from + d) % v.length; if (!v[k]) return k; } return from; };
  const press = (d: string) => {
    if (!open) return;
    click(); if (phase === 'retry') setPhase('ask');
    const v = [...vals]; v[active] = (v[active] + d).replace(/^0+(?=\d)/, '').slice(0, 3); setVals(v);
    if ((q.kind === 'chart' || q.kind === 'honey') && v[active].length === 2) setActive(nextEmpty(v, active));
  };
  const del = () => {
    if (!open) return;
    click(); const v = [...vals]; let k = active;
    if (!v[k] && k > 0) k--;
    v[k] = v[k].slice(0, -1); setActive(k); setVals(v);
  };
  const full = vals.every(Boolean);

  const check = () => {
    if (!full) return;
    const good = ok.every(Boolean);
    log({ at: new Date().toISOString(), stop: lesson.id, from: q.from, answers: vals.map(Number), attempt: tries + 1, taps: taps.length, drew: strokes.length > 0, ms: Date.now() - started.current, correct: good });
    if (!tries) setFirst((f) => [...f, good]);
    setTries(tries + 1);
    if (good) {
      const m = `${t.praise[i % t.praise.length]} ${q.why[lang]}`;
      setPhase('right'); setMsg(m); right(); say(m, lang); burstAt(go.current, 36, 480);
    } else if (!tries) {
      const m = vals.length > 1 && ok.some(Boolean) ? t.some : Math.abs(Number(vals[0]) - q.answers[0]) === 1 && vals.length === 1 ? t.close : tip;
      setPhase('retry'); setMsg(m); soft(); say(m, lang);
      const v = vals.map((x, k) => (ok[k] ? x : '')); setVals(v); setActive(v.findIndex((x) => !x)); if (q.kind !== 'hop') setTaps([]);
    } else {
      const m = `${t.look} ${q.why[lang]}`;
      setPhase('show'); setVals(q.answers.map(String)); setTaps([]); setMsg(m); soft(); say(m, lang);
    }
  };
  const start = (k: number) => {
    const n = lesson.qs[Math.min(k, total - 1)];
    setI(k); setVals(n.answers.map(() => '')); setActive(0); setTaps([]); setPhase('ask'); setMsg(''); setTries(0); setStrokes([]);
  };
  const next = () => {
    start(i + 1);
    if (i + 1 === total) { finish(starsFor(correct, total)); fanfare(); celebrate(); say(lesson.goal[lang], lang); }
  };
  const main = open ? check : next, blocked = open ? !full : counting;

  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (done || e.ctrlKey || e.metaKey || e.altKey) return;
      if (/^\d$/.test(e.key)) press(e.key);
      else if (e.key === 'Backspace') del();
      else if (e.key === 'Enter' && !(e.target as HTMLElement).closest?.('button') && !blocked) main();
    };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  });

  if (done) {
    const stars = starsFor(correct, total);
    return (
      <main className="lesson finish"><Scene theme={lesson.theme} />
        <div className="result">
          <Markhor mood="cheer" />
          <div className="big" ref={big} role="img" aria-label={`${stars} ${t.stars}`}>{[1, 2, 3].map((k) => <Star key={k} on={k <= stars} />)}</div>
          <h2>{lesson.goal[lang]}</h2><p>{t.first(correct, total)}</p>
          <div className="actions">
            {toNext && <button className="btn go" onClick={toNext}>{t.nextStop}</button>}
            <button className={`btn ${toNext ? '' : 'go'}`} onClick={toMap}>{t.map}</button>
            <button className="btn" onClick={() => { setSeed(newSeed()); setFirst([]); start(0); }}>{t.replay}</button>
          </div>
        </div>
      </main>
    );
  }

  const slot = (k: number, extra = '') => (
    <button key={k} dir="ltr" className={`slot ${extra} ${open && active === k ? 'active' : ''} ${phase === 'show' ? 'shown' : phase === 'right' || (tries > 0 && ok[k]) ? 'ok' : ''} ${phase === 'retry' && !ok[k] ? 'bad' : ''}`} aria-label={vals[k] || '?'} onClick={() => pick(k)}>
      {vals[k] ? <span key={vals[k]}>{vals[k]}</span> : <em>?</em>}
    </button>
  );
  const tools: [Tool, string][] = [['hand', t.hand], ['pen', t.penT], ['marker', t.marker], ['eraser', t.eraser]];

  return (
    <main className={`lesson ${phase}`}><Scene theme={lesson.theme} />
      <header className="bar">
        <button className="round" aria-label={t.back} onClick={toMap}><span className="flip"><Icon n="back" /></span></button>
        <div className="progress"><b>{lesson.title[lang]}</b><ol aria-label={`${i + 1} / ${total}`}>{lesson.qs.map((_, k) => <li key={k} className={k < first.length ? (first[k] ? 'ok' : 'tried') : k === i ? 'now' : ''} />)}</ol></div>
        {controls}
      </header>
      <div className="tools" role="toolbar" aria-label={t.tools}>
        {tools.map(([id, name]) => <button key={id} className={`tool ${id}`} aria-label={name} title={name} aria-pressed={tool === id} onClick={() => { setTool(id); click(); }}><Icon n={id as 'pen'} /></button>)}
        <button className="tool ink" aria-label={t.colour} title={t.colour} onClick={() => { setInk((ink + 1) % INKS.length); if (tool === 'hand' || tool === 'eraser') setTool('pen'); click(); }}><i style={{ background: INKS[ink] === 'ink' ? (paper === 3 ? '#fff' : '#1f2a55') : INKS[ink] }} /></button>
        <button className="tool" aria-label={t.undo} title={t.undo} disabled={!strokes.length} onClick={() => { setStrokes(strokes.slice(0, -1)); click(); }}><Icon n="undo" /></button>
        <button className="tool" aria-label={t.clear} title={t.clear} disabled={!strokes.length} onClick={() => { setStrokes([]); click(); }}><Icon n="clear" /></button>
        <button className="tool paperbtn" aria-label={t.paper} title={t.paper} onClick={() => { setPaper((paper + 1) % PAPERS.length); click(); }}><Icon n="paper" /></button>
      </div>
      <section className={`board ${PAPERS[paper]}`} key={`${seed}-${i}`}>
        <div className="prompt"><button className="round speak" aria-label={t.listen} onClick={() => { if (!say(msg || `${q.ask[lang]} ${tip}`, lang)) note(t.noVoice); }}><Icon n="sound" /></button><h2>{q.ask[lang]}</h2></div>
        <div className="stage" dir="ltr">
          <div className="field" ref={field}><View q={q} wide={wide} seed={seed + i} taps={taps} tap={tap} pick={pick} slot={slot} solved={phase === 'right' || (phase === 'show' && !counting)} /></div>
          <Pen tool={tool} ink={INKS[ink]} dark={paper === 3} strokes={strokes} add={(s) => setStrokes((x) => [...x, s])} label={t.tools} />
        </div>
        <div className={`say ${phase}`} aria-live="polite"><Markhor mood={phase === 'right' ? 'cheer' : phase === 'ask' ? 'happy' : 'think'} /><p key={msg}>{msg || tip}</p></div>
      </section>
      <section className="tray">
        {!inline && <div className="slots">{vals.map((_, k) => <div key={k} className="labelled">{q.kind === 'dice' && <i className="mini"><Die n={q.faces[k]} /></i>}{q.kind === 'strips' && q.b !== undefined && <i className={`dot ${k ? 'b' : 'a'}`} role="img" aria-label={k ? t.blue : t.pink} />}{slot(k)}</div>)}</div>}
        <div className="pad" dir="ltr">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].map((d) => <button key={d} className="key" disabled={!open} onClick={() => press(d)}>{d}</button>)}
          <button className="key del" aria-label={t.del} disabled={!open} onClick={del}><Icon n="del" /></button>
          <button ref={go} className={`btn go ${!blocked ? 'ready' : ''}`} disabled={blocked} aria-label={open ? t.check : t.next} onClick={main}><Icon n={open ? 'check' : 'next'} /><span>{open ? t.check : t.next}</span></button>
        </div>
      </section>
    </main>
  );
}
