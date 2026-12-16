// One full-screen canvas for sparkles and confetti. It only runs while something is moving.
type P = { x: number; y: number; vx: number; vy: number; r: number; a: number; va: number; life: number; max: number; c: string; s: number };
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
let cv: HTMLCanvasElement | undefined, g: CanvasRenderingContext2D, ps: P[] = [], raf = 0, last = 0;
const COLORS = ['#e47fa9', '#fed65e', '#4390cd', '#36a647', '#9c4095', '#ef5a2c'];
function frame(t: number) {
  const dt = Math.min(0.04, (t - last) / 1000 || 0.016); last = t;
  const d = devicePixelRatio || 1;
  if (cv!.width !== innerWidth * d || cv!.height !== innerHeight * d) { cv!.width = innerWidth * d; cv!.height = innerHeight * d; }
  g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, innerWidth, innerHeight);
  ps = ps.filter((p) => (p.life -= dt) > 0 && p.y < innerHeight + 40);
  for (const p of ps) {
    p.vy += 900 * dt; p.vx *= 0.985; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.va * dt;
    g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.globalAlpha = Math.min(1, (p.life / p.max) * 2); g.fillStyle = p.c;
    if (p.s === 0) { g.beginPath(); g.arc(0, 0, p.r, 0, 7); g.fill(); }
    else if (p.s === 1) g.fillRect(-p.r, -p.r * 0.6 * Math.cos(p.a * 2), p.r * 2, p.r * 1.2 * Math.cos(p.a * 2));
    else { g.beginPath(); for (let i = 0; i < 10; i++) { const q = i % 2 ? p.r * 0.5 : p.r * 1.3; g.lineTo(Math.cos(i * 0.628) * q, Math.sin(i * 0.628) * q); } g.fill(); }
    g.restore();
  }
  raf = ps.length ? requestAnimationFrame(frame) : 0;
  if (!raf) g.clearRect(0, 0, innerWidth, innerHeight);
}
export function burst(x: number, y: number, n = 12, power = 260) {
  if (still()) return;
  if (!cv) { cv = document.createElement('canvas'); cv.className = 'fx'; cv.setAttribute('aria-hidden', 'true'); document.body.append(cv); g = cv.getContext('2d')!; }
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.283, v = power * (0.4 + Math.random() * 0.8), life = 0.6 + Math.random() * (power > 400 ? 1.8 : 0.4);
    ps.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - power * 0.5, r: power > 400 ? 5 + Math.random() * 6 : 3 + Math.random() * 4, a, va: Math.random() * 10 - 5, life, max: life, c: COLORS[i % 6], s: i % 3 });
  }
  if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
}
export const burstAt = (el: Element | null, n?: number, power?: number) => { if (el) { const r = el.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, n, power); } };
export const celebrate = () => [0, 250, 550].forEach((ms, i) => setTimeout(() => burst(innerWidth * [0.25, 0.75, 0.5][i], innerHeight * 0.4, 60, 620), ms));
