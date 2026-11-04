import { just, ensure, checkPath, fingerprint } from './ch25-lab';

const probes: [string, string, string][] = [
  ['Pe past t0Oa', ',t \\Pe t_0,t_0 \\Oa j_1,', ',t_0 \\Oa j_1,t \\Pe t_0,'],
  ['t0Oa past Pe', ',t_0 \\Oa j_1,t \\Pe t_0,', ',t \\Pe t_0,t_0 \\Oa j_1,'],
  ['Pe past tOa', ',t \\Pe t_0,t \\Oa j_1,', ',t \\Oa j_1,t \\Pe t_0,'],
  ['tOa past Pe', ',t \\Oa j_1,t \\Pe t_0,', ',t \\Pe t_0,t \\Oa j_1,'],
  // With nPu bridge
  ['Pe nPu Oa reorder multipath', ',t \\Pe t_0,t \\nPu,t \\Oa j_1,', ',t \\nPu,t \\Pe t_0,t \\Oa j_1,'],
];
for (const [lab, a, b] of probes) console.log(lab, just(12, a, b) ?? 'FAIL');

// Reach Ins(j2), t Oa j1 via: t Pe, Ins j2, t0 Oa — expand Ins, move t0 Oa left past Oa j2 (derived), 
// transfer Oa j2 to t0 as well, then reverse-transfer in order using Pe|t0 Oa carefully with nPu fold

// t Pe, Ins, t0 Oa j1
// => t Pe, t nPu, t Oa j2, t0 Oa j1
// => t Pe, t nPu, t0 Oa j1, t Oa j2  (swap)
// => t Pe, t0 Oa j1, t nPu, t Oa j2  (t0Oa past nPu)
// => t Pe, t Oa j1, t nPu, t Oa j2  (transfer) — wrong, both on t in j1,j2 order

// => t Pe, t nPu, t Oa j2, t0 Oa j1
// => t Pe, t nPu, t0 Oa j2, t0 Oa j1 (transfer j2)
// Now: need to get Ins(j2) folded and t Oa j1.
// Reverse transfer j1 only: need Pe|t0 Oa j1 with j2 not in the way as t0 Oa j2 between.
// Reorder: t Pe, t nPu, t0 Oa j1, t0 Oa j2 — can't swap same-subj t0 Oas.

// UNLESS we fold t0 Oa j2 with t0 nPu into Ins(t0;j2)!
console.log('\nfold on t0');
console.log(
  'fold t0',
  just(12, ',t_0 \\nPu,t_0 \\Oa j_2,', ',Ins(t_0;j_2),') ?? 'FAIL'
);

const p = [
  ',t \\Pe t_0,t \\nPu,t \\Oa j_2,t_0 \\Oa j_1,',
  ',t \\Pe t_0,t \\nPu,t_0 \\Oa j_2,t_0 \\Oa j_1,',
  // duplex/transfer nPu to t0
  ',t \\Pe t_0,t \\nPu,t \\nPu,t_0 \\Oa j_2,t_0 \\Oa j_1,',
  ',t \\nPu,t \\Pe t_0,t \\nPu,t_0 \\Oa j_2,t_0 \\Oa j_1,',
  ',t \\nPu,t \\Pe t_0,t_0 \\nPu,t_0 \\Oa j_2,t_0 \\Oa j_1,',
  // fold Ins(t0;j2)
  ',t \\nPu,t \\Pe t_0,Ins(t_0;j_2),t_0 \\Oa j_1,',
  // now Pe|t0... Ins(t0) blocks Pe to t0 Oa j1?
  ',t \\nPu,t \\Pe t_0,t_0 \\Oa j_1,Ins(t_0;j_2),',
  ',t \\nPu,t \\Pe t_0,t \\Oa j_1,Ins(t_0;j_2),',
  // fold t's nPu Oa j1
  ',t \\Pe t_0,Ins(t;j_1),Ins(t_0;j_2),',
].map(ensure);
console.log('fold t0 path');
const f = checkPath(12, p);
console.log(f < 0 ? 'OK' : 'broke ' + f);
if (f >= 0) {
  console.log('L', fingerprint(p[f]!));
  console.log('R', fingerprint(p[f + 1]!));
}

// If we get Ins(t;j1), Ins(t0;j2) with Pe, can we swap using Pe-linked axiom and transfer back?
console.log(
  'swap Ins via Pe?',
  just(
    12,
    ',t \\nPu,t_0 \\nPu,t \\Pe t_0,Ins(t;j_1),Ins(t_0;j_2),',
    ',t \\nPu,t_0 \\nPu,t \\Pe t_0,Ins(t_0;j_2),Ins(t;j_1),'
  ) ?? 'FAIL'
);
