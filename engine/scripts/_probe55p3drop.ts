import { just, hypFor } from './ch27-lab.ts';
const hyp = hypFor(55, 3);
const tests = [
  ['absorb inPc', ',IsCpo(j;r_2), i \\nPc r_2,', ',IsCpo(j;r_2),'],
  ['absorb tilde', ',IsCpo(j;r_2), i \\nPc r_2,', ',\\sim, IsCpo(j;r_2),'],
  ['rcpo1 style', ',IsCpo(j;r_2),', ',\\sim, j \\nPc r_2,'],
  ['rcpo1 i', ',IsCpo(j;r_2),', ',\\sim, i \\nPc r_2,'],
  [
    'P past Rcpoj via derived multi?',
    ',IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2),',
    ',IsCpo(j;r_2), Rcpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
  ],
  [
    'r1nPc past Rcpoj alone',
    ',r_1 \\nPc r_2, Rcpo(j;r_2),',
    ',Rcpo(j;r_2), r_1 \\nPc r_2,',
  ],
  [
    'jnPc past Rcpoj',
    ',j \\nPc r_1, Rcpo(j;r_2),',
    ',Rcpo(j;r_2), j \\nPc r_1,',
  ],
  [
    'inPc past Rcpoj',
    ',i \\nPc r_2, Rcpo(j;r_2),',
    ',Rcpo(j;r_2), i \\nPc r_2,',
  ],
];
for (const [n, a, b] of tests) console.log(n, just(55, a, b, hyp) ?? 'FAIL');
