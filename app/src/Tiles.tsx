import { memo } from 'react';
// Patterns in the style of Islamic Golden Age tilework, built by the "polygons in contact" method:
// cover the plane with regular polygons, then grow a star inside each one from the middle of its sides.
// Because neighbours share those middles, every line runs on into the next star.
type Poly = [sides: number, x: number, y: number, normal: number];
type Net = { a: number; square?: boolean; polys: Poly[] };
const R3 = Math.sqrt(3), rad = Math.PI / 180;
const apothem = (n: number) => 0.5 / Math.tan(Math.PI / n); // for sides of length 1
const polar = (d: number, deg: number): [number, number] => [d * Math.cos(deg * rad), d * Math.sin(deg * rad)];
const round = (n: number, d: number, dirs: number[], normal: (deg: number) => number): Poly[] => dirs.map((g) => [n, ...polar(d, g), normal(g)]);
/** One repeat of each tiling: polygons around one lattice point, `a` apart. */
const NETS: Record<string, Net> = {
  octagons: (() => { const a = 1 + Math.SQRT2; return { a, square: true, polys: [[8, 0, 0, 0], [4, a / 2, a / 2, 45]] as Poly[] }; })(),
  hexagons: { a: R3, polys: [[6, 0, 0, 0]] },
  trihex: { a: 2, polys: [[6, 0, 0, 30], ...round(3, 2 / R3, [30, 90], (g) => g + 180)] },
  twelves: (() => { const a = 2 + R3; return { a, polys: [[12, 0, 0, 0], ...round(3, a / R3, [30, 90], (g) => g + 180)] as Poly[] }; })(),
  great: (() => { const a = 3 + R3; return { a, polys: [[12, 0, 0, 0], ...round(4, a / 2, [0, 60, 120], (g) => g), ...round(6, a / R3, [30, 90], (g) => g)] as Poly[] }; })(),
  rhombi: (() => { const a = 1 + R3; return { a, polys: [[6, 0, 0, 0], ...round(4, a / 2, [0, 60, 120], (g) => g), ...round(3, a / R3, [30, 90], (g) => g)] as Poly[] }; })(),
};
/** The star inside one polygon. `angle` is how steeply its lines leave the sides. */
export function star(n: number, normal: number, angle: number): [number, number][] {
  const p = apothem(n), t = Math.tan(Math.PI / n), k = (p * t) / (Math.cos(angle * rad) + t * Math.sin(angle * rad));
  const inner = Math.hypot(p - k * Math.sin(angle * rad), k * Math.cos(angle * rad));
  return Array.from({ length: n }, (_, i) => [polar(p, normal + (i * 360) / n), polar(inner, normal + ((i + 0.5) * 360) / n)]).flat();
}
export type Motif = [net: keyof typeof NETS, angle: number, size: number];
type Props = { id: string; motif: Motif; line: string; deep: string; glow?: string };
export const Tiles = memo(({ id, motif: [net, angle, size], line, deep, glow = line }: Props) => {
  const { a, square, polys } = NETS[net], w = size, h = square ? size : size * R3, u = size / a;
  const spots: [number, number][] = [];
  for (let i = -1; i <= 2; i++) for (let j = -1; j <= 2; j++) { spots.push([i * w, j * h]); if (!square) spots.push([(i + 0.5) * w, (j + 0.5) * h]); }
  const big = Math.max(...polys.map((p) => p[0]));
  const path = (pick: (n: number) => boolean, scale = 1) => polys.filter(([n]) => pick(n)).flatMap(([n, x, y, g]) => spots.map(([sx, sy]) => {
    const cx = sx + x * u, cy = sy + y * u, reach = apothem(n) * u + 4;
    return cx < -reach || cy < -reach || cx > w + reach || cy > h + reach ? '' : 'M' + star(n, g, angle).map(([px, py]) => `${(cx + px * u * scale).toFixed(1)} ${(cy + py * u * scale).toFixed(1)}`).join('L') + 'z';
  })).join('');
  return (
    <svg className="tiles" width="100%" height="100%" aria-hidden="true"><defs><pattern id={`t-${id}`} width={w} height={h} patternUnits="userSpaceOnUse">
      <path d={path((n) => n === big)} fill={deep} /><path d={path((n) => n !== big)} fill={glow} opacity=".42" />
      <path d={path((n) => n === big, 0.5)} fill={glow} opacity=".5" />
      <path d={path(() => true)} fill="none" stroke={line} strokeWidth={size / 48} strokeLinejoin="round" />
    </pattern></defs><rect width="100%" height="100%" fill={`url(#t-${id})`} /></svg>
  );
});
