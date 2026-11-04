/**
 * Probe fail 0->1 of thm 82 then: gradual In/IsCpo past nPu.
 */
import { just, hypFor, fingerprint as fp, ensure, stepsFor } from './ch27-lab';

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

const thm = 82;
const hyp = hypFor(thm, 0);
const steps = stepsFor(thm, 'then');
const L = steps[0]!;
const R = steps[1]!;
console.log('L', fp(L));
console.log('R', fp(R));
console.log('direct', just(thm, L, R, hyp));

let cur = L;
function go(next: string, label: string) {
  const h = just(thm, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) {
    console.log('  tried', fp(next).slice(0, 120));
    return false;
  }
  cur = fp(next);
  return true;
}

// Pattern 1: Gradual In/IsCpo past nPu
// Start: i_1 nPu, In Ps i, IsCpo(i_1), IsCpo(i_2), ...
// Want: In Ps i_1, IsCpo(i_1), IsCpo(i_2), ..., i_1 nPu, ...

// First: rename In Ps i -> In Ps i_1?
{
  const A = split(cur);
  console.log('tokens', A.map(kk));
  const i = A.findIndex((x) => /\\In/.test(x));
  console.log('In tok', A[i]);
}

// Try: swap nPu past In first? Or rename first?
{
  const A = split(cur);
  // rename i -> i_1 in In
  const n = A.slice();
  const i = n.findIndex((x) => kk(x) === kk('\\In \\Ps i'));
  if (i >= 0) {
    n[i] = '\\In \\Ps i_1';
    go(join(n), 'rename In Ps i -> i_1');
  }
}

// Now: i_1 nPu, In Ps i_1, IsCpo(i_1), ...
// rcpo-13: swap IsCpo past nPu? Pattern says: rcpo-13 then IsCpo↔nPu then In past nPu
// Actually: "Gradual In/IsCpo past nPu (rcpo-13 then IsCpo↔nPu then In past nPu)"
// So move In and IsCpo past nPu to the left of nPu... wait nPu is already leftmost.
// Target has In leftmost and nPu before Rcpo.
// So: bubble nPu right past In and IsCpos.

{
  console.log('cur tokens', split(cur).map(kk));
  // swap adjacent: nPu <-> In
  const A = split(cur);
  const n = A.slice();
  [n[0], n[1]] = [n[1]!, n[0]!];
  go(join(n), 'nPu <-> In');
}
{
  // now: In, nPu, IsCpo(i_1), ...
  // IsCpo ↔ nPu
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('i_1 \\nPu'));
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  go(join(n), 'nPu <-> IsCpo(i_1)');
}
{
  // In, IsCpo(i_1), nPu, IsCpo(i_2), ...
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('i_1 \\nPu'));
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  go(join(n), 'nPu <-> IsCpo(i_2)');
}

// Continue bubbling nPu right until before Rcpo
{
  let guard = 0;
  while (guard++ < 30) {
    const A = split(cur);
    const i = A.findIndex((x) => kk(x) === kk('i_1 \\nPu'));
    if (i < 0) break;
    if (i + 1 >= A.length) break;
    if (/^Rcpo/.test(A[i + 1]!)) {
      console.log('nPu next to Rcpo — done bubbling');
      break;
    }
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    if (!go(join(n), `bubble nPu past ${kk(A[i + 1]!)}`)) break;
  }
}
console.log('reached target?', fp(cur) === fp(R));
console.log('cur', fp(cur));
console.log('R  ', fp(R));
