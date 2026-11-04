import { just, hypFor } from './ch27-lab.ts';
const hyp = hypFor(55, 3);
const tests = [
  [
    'drop Rcpoj at end with Rcpoi before',
    ',IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),',
    ',IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1),',
  ],
  [
    'drop tilde end',
    ',IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),',
    ',\\sim, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1),',
  ],
  [
    'adjacent drop with Rcpoi after',
    ',IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1),',
    ',\\sim, IsCpo(j;r_2), Rcpo(i;r_1),',
  ],
  [
    'adjacent drop Rcpoj last',
    ',IsCpo(j;r_2), Rcpo(i;r_1), Rcpo(j;r_2),',
    ',\\sim, IsCpo(j;r_2), Rcpo(i;r_1),',
  ],
  [
    'swap Rcpos then drop',
    ',IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1),',
    ',IsCpo(j;r_2), Rcpo(i;r_1), Rcpo(j;r_2),',
  ],
  [
    'rcpo52 adjacent only',
    ',IsCpo(j;r_2), Rcpo(j;r_2),',
    ',\\sim, IsCpo(j;r_2),',
  ],
  // Move Rcpoi left past IsCi via long journey then drop Rcpoj
  [
    'drop Rcpoi adjacent IsCi',
    ',IsCpo(i;r_1), Rcpo(i;r_1), IsCpo(j;r_2), Rcpo(j;r_2),',
    ',\\sim, IsCpo(i;r_1), IsCpo(j;r_2), Rcpo(j;r_2),',
  ],
];
for (const [n, a, b] of tests) console.log(n, just(55, a, b, hyp) ?? 'FAIL');
