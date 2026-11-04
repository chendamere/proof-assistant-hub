import { just, ensure, fingerprint as fp, stepsFor, hypFor } from './ch27-lab';

function split(expr: string): string[] {
  const s = ensure(expr);
  const items: string[] = [];
  let depth = 0,
    start = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '{') depth++;
    else if (s[i] === '}') depth--;
    else if (s[i] === ',' && depth === 0) {
      const p = s.slice(start, i).trim();
      if (p) items.push(p);
      start = i + 1;
    }
  }
  const t = s.slice(start).trim();
  if (t) items.push(t);
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');

const then = stepsFor(80, 'then');
const hyp = hypFor(80, 0);
const L = then[1]!,
  R = then[2]!;

let cur = L;
function go(next: string, lab: string) {
  const j = just(80, cur, next, hyp);
  console.log(lab, j ?? 'FAIL');
  if (!j) throw new Error(lab);
  cur = fp(next);
}
function swap(i: number, lab?: string) {
  const A = split(cur);
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  go(join(n), lab || `swap${i} ${kk(A[i]!)}<->${kk(A[i + 1]!)}`);
}

// L: nPu, In, IsCpo, nPc, Pc, ...
// 1. nPu past In (next-order-21)
swap(0);
// 2. IsCpo past nPu (like thm27)
swap(1); // nPu <-> IsCpo — earlier FAIL from other side; try IsCpo left
// Actually cur is In, nPu, IsCpo — swap 1 is nPu<->IsCpo
console.log('after', split(cur).map(kk).join('|'));
