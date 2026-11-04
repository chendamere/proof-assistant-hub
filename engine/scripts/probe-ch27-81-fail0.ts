import { just, stepsFor, hypFor, fingerprint as fp } from './ch27-lab';
import fs from 'fs';

// Inline import of findMids by spawning clear2 is hard — re-test hop + unfold manually
const thm = 81;
const steps = stepsFor(thm, 'base', 0).map(fp);
const L = steps[0]!,
  R = steps[1]!;
console.log('direct', just(thm, L, R, null));

function split(expr: string): string[] {
  const s = fp(expr);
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
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');

// Try adjacent swaps
let cur = L;
const A0 = split(L);
console.log('L toks', A0.length, A0.map(kk).join(' ; '));
console.log('R toks', split(R).map(kk).join(' ; '));

for (let i = 0; i + 1 < A0.length; i++) {
  const n = A0.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  const h = just(thm, cur, join(n), null);
  if (h) console.log('swap', i, h, kk(A0[i]!), '<->', kk(A0[i + 1]!));
}

// unfold IsCpo
const p = A0[1]!.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
if (p) {
  const n = A0.slice();
  n.splice(1, 1, `${p[1]} \\nPc ${p[2]}`, `${p[2]} \\Pu`);
  console.log('unfold hop', just(thm, L, join(n), null));
}
