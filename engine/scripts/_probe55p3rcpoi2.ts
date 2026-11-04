import { just, hypFor } from './ch27-lab.ts';
const hyp = hypFor(55, 3);
const tests = [
  ['Rcpoi past r1On', ',r_1 \\On, Rcpo(i;r_1),', ',Rcpo(i;r_1), r_1 \\On,'],
  ['Rcpoi past nPu', ',i \\nPu, Rcpo(i;r_1),', ',Rcpo(i;r_1), i \\nPu,'],
  ['Rcpoi past IsCi', ',IsCpo(i;r_1), Rcpo(i;r_1),', ',Rcpo(i;r_1), IsCpo(i;r_1),'],
  ['iOn past Rcpoi', ',i \\On, Rcpo(i;r_1),', ',Rcpo(i;r_1), i \\On,'],
  ['iOn past Rcpoi rev', ',Rcpo(i;r_1), i \\On,', ',i \\On, Rcpo(i;r_1),'],
  // Make IsCj Rcpoj adjacent by moving P right when Rcpoi is left of IsCj
  [
    'r1nPc past Rcpoj no Rcpoi after',
    ',IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On,',
    ',IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, Rcpo(j;r_2), r_1 \\nPc r_2, i \\On,',
  ],
  [
    'all P past Rcpoj no Rcpoi',
    ',IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2),',
    ',IsCpo(j;r_2), Rcpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
  ],
];
for (const [n, a, b] of tests) console.log(n, just(55, a, b, hyp) ?? 'FAIL');
