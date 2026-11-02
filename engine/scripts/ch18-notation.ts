/** Notation helpers for ch18 fills. */
export type It = string | string[];
const flat = (items: It[]): string[] => items.flatMap((x) => (Array.isArray(x) ? x : [x])).filter((x) => x !== '');
/** expression: , a, b, c, */
export const E = (...items: It[]) => ', ' + flat(items).join(', ') + (flat(items).length ? ',' : '');
/** Bb with arms given as item lists; empty arm becomes {,} */
export const Bb = (cond: string, A: It[], B: It[]) =>
  String.raw`\Bb{if(${cond})}{${E(...A)}}{${E(...B)}}`.replace(/\{, ,\}/g, '{,}');
export const Bbe = Bb;

const r = String.raw;
export const IPs = r`\In \Ps i`;
export const IPn = r`\In \Pn i`;
export const inP = r`i \nPu`;
export const jnP = r`j \nPu`;
export const iOn = r`i \On`;
export const jOn = r`j \On`;
export const RC = 'Rc(i;j)';
export const jP = r`j \Pu`;
export const iP = r`i \Pu`;

export type Fill = { thm: number; part: 'then' | 'base' | 'flat'; k: number; mids: string[]; proof?: number; note?: string };

/** insertion-sort style adjacent swap path from `from` to `to` (items may repeat; first match used). */
export function swapStates(from: string[], to: string[]): string[][] {
  const cur = [...from];
  const states = [[...cur]];
  for (let t = 0; t < to.length; t++) {
    let p = cur.indexOf(to[t]!, t);
    if (p < 0) throw new Error('swapStates: missing ' + to[t]);
    while (p > t) {
      [cur[p - 1], cur[p]] = [cur[p]!, cur[p - 1]!];
      states.push([...cur]);
      p--;
    }
  }
  return states;
}
/** mids (exclusive of both ends) of a swap path rendered with ctx */
export function permMids(ctx: (arm: string[]) => string, from: string[], to: string[]): string[] {
  const st = swapStates(from, to);
  return st.slice(1, st.length - 1).map(ctx);
}
