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

// Reconstruct the hard fail from earlier clearer progress by simulating from original
const steps = stepsFor(80, 'base');
// Original fail 25: nPc transfer
const L =
  ',r_1 \\Pc r_10,r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,IsCpo(r_1;r),r_1 \\nPc r,Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\nPu,r_1 \\On,Rcpo(r_1;r),';
const R =
  ',r_1 \\Pc r_10,r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,IsCpo(r_1;r),r_10 \\nPc r,Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\nPu,r_1 \\On,Rcpo(r_1;r),';
console.log('direct nPc', just(80, L, R, null));

// Try: add IsCpo(r_10;r) via rcpo-7 (Ps + IsCpo(r_1))
{
  const A = split(L);
  // ensure Ps adjacent to IsCpo?
  const n = A.slice();
  // add IsCpo(r_10;r) after IsCpo(r_1;r)
  const i = n.findIndex((x) => kk(x) === 'IsCpo(r_1;r)');
  n.splice(i + 1, 0, 'IsCpo(r_10;r)');
  console.log('add IsCpo(r10)', just(80, L, join(n), null) ?? 'FAIL');
  if (just(80, L, join(n), null)) {
    const mid = join(n);
    // add r_10 nPc via rcpo-1 sim
    const B = split(mid);
    const j = B.findIndex((x) => kk(x) === 'IsCpo(r_10;r)');
    B.splice(j + 1, 0, 'r_10 \\nPc r');
    console.log('add r10 nPc', just(80, mid, join(B), null) ?? 'FAIL');
    // drop r_1 nPc
    const C = split(join(B));
    const k = C.findIndex((x) => kk(x) === 'r_1\\nPcr');
    C.splice(k, 1);
    console.log('drop r1 nPc', just(80, join(B), join(C), null) ?? 'FAIL');
    // drop IsCpo(r10)
    const D = split(join(C));
    const m = D.findIndex((x) => kk(x) === 'IsCpo(r_10;r)');
    D.splice(m, 1);
    console.log('drop IsCpo r10', just(80, join(C), join(D), null) ?? 'FAIL');
    console.log('to R?', fp(join(D)) === fp(R), just(80, join(D), R, null));
  }
}

// Try Ps adjacent for rcpo-7
{
  let cur = L;
  const A = split(cur);
  // move Ps next to IsCpo: currently Pc,Pu,Pu,Ps,IsCpo
  // want Ps, IsCpo adjacent - already are!
  const n = A.slice();
  const i = n.findIndex((x) => kk(x) === 'IsCpo(r_1;r)');
  n[i] = 'IsCpo(r_10;r)'; // replace via rcpo-7?
  console.log('IsCpo r1->r10', just(80, L, join(n), null) ?? 'FAIL');
}

// Drop Ps hard case
const L2 =
  ',r_1 \\Pc r_10,r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,IsCpo(r_1;r),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';
const R2 =
  ',r_1 \\Pc r_10,r_1 \\Pu,r_10 \\Pu,IsCpo(r_1;r),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';
console.log('\ndrop Ps direct', just(80, L2, R2, null));
// 193rev: drop Pc when Ps present
{
  const A = split(L2);
  const iPc = A.findIndex((x) => kk(x) === 'r_1\\Pcr_10');
  const n = A.slice();
  n.splice(iPc, 1);
  console.log('drop Pc', just(80, L2, join(n), null) ?? 'FAIL');
  if (just(80, L2, join(n), null)) {
    // need Pu Pu Ps consecutive for 196
    let cur = join(n);
    // bubble
    const B = split(cur);
    // order should be r1Pu, r10Pu, Ps, IsCpo,...
    const want = join([
      'r_1 \\Pu',
      'r_10 \\Pu',
      'r_1 \\Ps r_10',
      'IsCpo(r_1;r)',
      'Cpo(r_10)',
      'r_10 \\On',
      'Rcpo(r_1;r)',
    ]);
    console.log('to PuPuPs', just(80, cur, want, null) ?? 'FAIL');
    if (just(80, cur, want, null) || fp(cur) === fp(want)) {
      if (fp(cur) !== fp(want)) cur = want;
      const C = split(cur);
      const iPs = C.findIndex((x) => kk(x) === 'r_1\\Psr_10');
      C[iPs] = 'r_1 \\Pc r_10';
      console.log('196', just(80, cur, join(C), null) ?? 'FAIL');
      console.log('match R2', fp(join(C)) === fp(R2));
    }
  }
}

// then fail: gradual In past nPu — sample from 80 then
const then = stepsFor(80, 'then');
const hyp = hypFor(80, 0);
console.log('\n--- then fails sample ---');
for (let i = 0; i + 1 < then.length; i++) {
  if (just(80, then[i]!, then[i + 1]!, hyp)) continue;
  const A = split(then[i]!);
  const B = split(then[i + 1]!);
  console.log('FAIL', i);
  console.log(' L', A.map(kk).join('|'));
  console.log(' R', B.map(kk).join('|'));
  if (i > 5) break;
}
