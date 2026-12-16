// Honeycomb of 3 + 4 + 3 cells. A puzzle is a path through all ten cells, with some numbers hidden.
export const HEX = [[1, 0], [2, 0], [3, 0], [0.5, 1], [1.5, 1], [2.5, 1], [3.5, 1], [1, 2], [2, 2], [3, 2]].map(([x, r]) => ({ x, y: r * 0.866 }));
export const touching = (a: number, b: number) => Math.abs(Math.hypot(HEX[a].x - HEX[b].x, HEX[a].y - HEX[b].y) - 1) < 0.01;
/** All paths that fit: given[cell] = step 0–9, or undefined when the number is hidden. */
export function solve(given: (number | undefined)[], limit = Infinity): number[][] {
  const at: (number | undefined)[] = Array(10).fill(undefined);
  given.forEach((s, c) => { if (s !== undefined) at[s] = c; });
  const found: number[][] = [], path: number[] = [];
  const go = () => {
    if (found.length >= limit) return;
    if (path.length === 10) { found.push([...path]); return; }
    for (let c = 0; c < 10; c++) {
      if (path.includes(c) || (path.length && !touching(path[path.length - 1], c))) continue;
      if (at[path.length] !== undefined ? at[path.length] !== c : given[c] !== undefined) continue;
      path.push(c); go(); path.pop();
    }
  };
  go();
  return found;
}
