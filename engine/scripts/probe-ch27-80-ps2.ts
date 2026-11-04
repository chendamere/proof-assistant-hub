import { just, ensure, stepsFor, fingerprint as fp } from './ch27-lab';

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

const s = stepsFor(80, 'base');
const L = s[1]!,
  R = s[2]!;

// Path: unfold? or use 196 with both Pu present: actually 196 is
// i Pu, j Pu, i Ps j  <=>  i Pu, j Pu, i Pc j
// So reverse should work: Pc -> Ps when both Pu present!
// Why did 196rev fail? Maybe need Ps and Pc to be the ONLY change and order of Pu matters

const A = split(L);
// Ensure order: r1 Pu, r10 Pu, r1 Pc adjacent for 196?
console.log('try reorder then 196rev');
// Target for 196rev left: ..., r1 Pu, r10 Pu, r1 Pc ... or r1 Pu, r10 Pu, r1 Ps
const orders = [
  ['r_1 \\Pc r_10', 'r_1 \\Pu', 'r_10 \\Pu', 'IsCpo(r_1;r)', 'Cpo(r)', 'r \\On', 'Rcpo(r_1;r)', 'Cpo(r_10)', 'r_10 \\On', 'r_1 \\On'],
  ['r_1 \\Pu', 'r_10 \\Pu', 'r_1 \\Pc r_10', 'IsCpo(r_1;r)', 'Cpo(r)', 'r \\On', 'Rcpo(r_1;r)', 'Cpo(r_10)', 'r_10 \\On', 'r_1 \\On'],
  ['r_1 \\Pu', 'r_10 \\Pu', 'r_1 \\Pc r_10', 'r_1 \\Ps r_10', 'IsCpo(r_1;r)', 'Cpo(r)', 'r \\On', 'Rcpo(r_1;r)', 'Cpo(r_10)', 'r_10 \\On', 'r_1 \\On'],
];
for (const o of orders) {
  console.log('to', o.slice(0, 4).map(kk).join('|'), just(80, L, join(o), null) ?? 'FAIL');
}

// From L via unfold IsCpo, then 196?
{
  const n = A.slice();
  const i = n.findIndex((x) => kk(x).startsWith('IsCpo'));
  n.splice(i, 1, 'r_1 \\nPc r', 'r \\Pu');
  const U = join(n);
  console.log('unfold', just(80, L, U, null));
  const B = split(U);
  // replace Pc with Ps
  const iPc = B.findIndex((x) => kk(x) === 'r_1\\Pcr_10');
  const B2 = B.slice();
  B2[iPc] = 'r_1 \\Ps r_10';
  console.log('U Pc->Ps', just(80, U, join(B2), null) ?? 'FAIL');
}

// Direct: maybe need BOTH Ps and Pc via 193 from Ps-only
// Get Ps-only via 196rev when Pus are adjacent to Pc
{
  // Bubble to r1Pu, r10Pu, r1Pc, IsCpo, ...
  let cur = L;
  const want = join([
    'r_1 \\Pu',
    'r_10 \\Pu',
    'r_1 \\Pc r_10',
    'IsCpo(r_1;r)',
    'Cpo(r)',
    'r \\On',
    'Rcpo(r_1;r)',
    'Cpo(r_10)',
    'r_10 \\On',
    'r_1 \\On',
  ]);
  console.log('L->want', just(80, L, want, null) ?? 'FAIL', 'ind?', 'see');
  // try stepwise bubble
  const path = [L];
  // swap Pc right past Pus? Currently Pc, Pu, Pu. Want Pu, Pu, Pc
  // swap0 Pc<->Pu
  {
    const a = split(cur);
    [a[0], a[1]] = [a[1]!, a[0]!];
    const n = join(a);
    console.log('swap0', just(80, cur, n, null));
    if (just(80, cur, n, null)) {
      cur = n;
      path.push(cur);
    }
  }
  {
    const a = split(cur);
    // now Pu, Pc, Pu, IsCpo - swap Pc with second Pu
    const i = a.findIndex((x) => kk(x) === 'r_1\\Pcr_10');
    [a[i], a[i + 1]] = [a[i + 1]!, a[i]!];
    const n = join(a);
    console.log('swap Pc right', just(80, cur, n, null));
    if (just(80, cur, n, null)) cur = n;
  }
  console.log('cur', split(cur).map(kk));
  // Now try 196rev: replace Pc with Ps
  {
    const a = split(cur);
    const i = a.findIndex((x) => kk(x) === 'r_1\\Pcr_10');
    a[i] = 'r_1 \\Ps r_10';
    const n = join(a);
    console.log('196rev now', just(80, cur, n, null) ?? 'FAIL');
    if (just(80, cur, n, null)) {
      cur = n;
      // add Pc back via 193
      const b = split(cur);
      const iPs = b.findIndex((x) => kk(x) === 'r_1\\Psr_10');
      b.splice(iPs + 1, 0, 'r_1 \\Pc r_10');
      console.log('add Pc after Ps', just(80, cur, join(b), null) ?? 'FAIL');
      b.splice(iPs + 1, 1);
      b.splice(iPs, 0, 'r_1 \\Pc r_10');
      console.log('add Pc before Ps', just(80, cur, join(b), null) ?? 'FAIL');
    }
  }
}
