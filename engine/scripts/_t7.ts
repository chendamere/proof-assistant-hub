import { just, hypFor } from './ch27-lab.ts';
const h = hypFor(55, 3);
// Can P move past Rcpoj when Rcpoi follows?
const tests = [
  ['inPc past Rcpoj Rcpoi', ',i \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),', ',Rcpo(j;r_2), i \\nPc r_2, Rcpo(i;r_1),'],
  ['inPc past Rcpoj only at end', ',i \\nPc r_2, Rcpo(j;r_2),', ',Rcpo(j;r_2), i \\nPc r_2,'],
  ['inPc past both Rcpos', ',i \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),', ',Rcpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2,'],
  // After hyp before reverse: In Pn, IsCi, IsCj, P, Rcpoj, Rcpoi
  [
    'from hyp: move inPc past Rcpoj',
    ',\\In \\Pn i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
    ',\\In \\Pn i, IsCpo(i;r_1), IsCpo(j;r_2), j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\nPc r_2, Rcpo(i;r_1),',
  ],
];
for (const [n, a, b] of tests) console.log(n, just(55, a, b, h) ?? 'FAIL');

// NEW STRATEGY: before nsiin, put P after Rcpos
// State before nsiin from p3d: i nPu, Cpo, r1 On, In, i On, IsCi, IsCj, P, Rcpoi, Rcpoj
const pre =
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),';
console.log(
  '\npre nsiin inPc past Rcpoi',
  just(
    55,
    pre,
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), i \\nPc r_2, Rcpo(j;r_2),',
    h
  ) ?? 'FAIL'
);
console.log(
  'pre: inPc past Rcpoi bare-ish',
  just(
    55,
    ',IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),',
    ',IsCpo(j;r_2), j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), i \\nPc r_2, Rcpo(j;r_2),',
    h
  ) ?? 'FAIL'
);
console.log(
  'inPc past Rcpoi alone',
  just(55, ',i \\nPc r_2, Rcpo(i;r_1),', ',Rcpo(i;r_1), i \\nPc r_2,', h) ?? 'FAIL'
);
