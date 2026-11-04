import { just, fingerprint as fp, ensure, stepsFor } from './ch27-lab';
import { matchesIndependentItemReorder, matchesDerivedBbTransition as der } from '../src/inferenceRules/caseFocus';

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

const steps = stepsFor(80, 'base');
const L = steps[0]!;
const A = split(L);
console.log('A', A.map(kk));

// Try unfold IsCpo(r_1;r) -> r_1 nPc r, r Pu  (def) or -> r_1 nPc r (property)
const iIs = A.findIndex((x) => kk(x) === 'IsCpo(r_1;r)');
const candidates = [
  ['r_1 \\nPc r', 'r \\Pu'],
  ['r_1 \\nPc r'],
  ['r_1 \\nPs r', 'r \\Pu'],
];
for (const c of candidates) {
  const n = A.slice();
  n.splice(iIs, 1, ...c);
  const next = join(n);
  const j = just(80, L, next, null);
  console.log('unfold', c.map(kk).join('+'), j ?? 'FAIL', 'derived', der(L, next), 'ind', matchesIndependentItemReorder(ensure(L), ensure(next)));
}

// Try fold reverse from a modified state
// From L, swap Pu past IsCpo first
{
  const n = A.slice();
  [n[0], n[1]] = [n[1]!, n[0]!];
  const mid = join(n);
  console.log('swap0', just(80, L, mid, null));
  // unfold
  const B = split(mid);
  const i = B.findIndex((x) => kk(x) === 'IsCpo(r_1;r)');
  for (const c of candidates) {
    const n2 = B.slice();
    n2.splice(i, 1, ...c);
    const next = join(n2);
    console.log(' after unfold', c.map(kk).join('+'), just(80, mid, next, null) ?? 'FAIL');
  }
}

// Check: can we do the full L->R via derived?
console.log('direct derived', der(L, steps[1]!));
console.log('direct ind', matchesIndependentItemReorder(ensure(L), ensure(steps[1]!)));
console.log('direct just', just(80, L, steps[1]!, null));

// What if we only reorder the fact prefix leaving IsCpo in place then... 
// Target has IsCpo at index 3. 
// Alternative mid: Pu, Pc, r10Pu, IsCpo, ... — IsCpo crossed Pc.
const alt1 = join(['r_1 \\Pu', 'r_1 \\Pc r_10', 'r_10 \\Pu', 'IsCpo(r_1;r)', 'Cpo(r)', 'r \\On', 'Rcpo(r_1;r)', 'Cpo(r_10)', 'r_10 \\On', 'r_1 \\On']);
console.log('L->alt1', just(80, L, alt1, null) ?? 'FAIL', 'der', der(L, alt1), 'ind', matchesIndependentItemReorder(ensure(L), ensure(alt1)));
console.log('alt1->R', just(80, alt1, steps[1]!, null) ?? 'FAIL');
