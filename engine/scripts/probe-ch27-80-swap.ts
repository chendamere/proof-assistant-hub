import { just, fingerprint as fp, ensure, stepsFor, hypFor } from './ch27-lab';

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

function hop(thm: number, a: string, b: string, hyp: any) {
  return just(thm, a, b, hyp);
}

const steps = stepsFor(80, 'base');
const L = steps[0]!,
  R = steps[1]!;
console.log('direct', hop(80, L, R, null));
const A = split(L);
let any = 0;
for (let i = 0; i + 1 < A.length; i++) {
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  const j = hop(80, L, join(n), null);
  if (j) {
    any++;
    console.log('swap', i, j);
  }
}
console.log('working swaps', any, 'of', A.length - 1);

// Diff L vs R
const B = split(R);
console.log('L', A.map(kk).join(' | '));
console.log('R', B.map(kk).join(' | '));
