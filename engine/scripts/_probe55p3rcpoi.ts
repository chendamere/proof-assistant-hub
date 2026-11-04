import { just, hypFor } from './ch27-lab.ts';
const hyp = hypFor(55, 3);
const tests = [
  ['Rcpoi past iOn', ',i \\On, Rcpo(i;r_1),', ',Rcpo(i;r_1), i \\On,'],
  ['Rcpoi past Rcpoj', ',Rcpo(j;r_2), Rcpo(i;r_1),', ',Rcpo(i;r_1), Rcpo(j;r_2),'],
  ['Rcpoi past r1nPc', ',r_1 \\nPc r_2, Rcpo(i;r_1),', ',Rcpo(i;r_1), r_1 \\nPc r_2,'],
  ['Rcpoi past IsCj', ',IsCpo(j;r_2), Rcpo(i;r_1),', ',Rcpo(i;r_1), IsCpo(j;r_2),'],
  ['Rcpoi past Cpo', ',Cpo(r_1), r_1 \\On, Rcpo(i;r_1),', ',Rcpo(i;r_1), Cpo(r_1), r_1 \\On,'],
  // fold with Rcpoj after Rcpoi
  [
    'fold with Rcpoj after',
    ',i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),',
    ',i \\nPu, Rcpo(i;r_1), Rcpo(j;r_2),',
  ],
  [
    'fold with Rcpoj before',
    ',i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(j;r_2), Rcpo(i;r_1),',
    ',i \\nPu, Rcpo(j;r_2), Rcpo(i;r_1),',
  ],
  [
    'fold with IsCj Rcpoj before trio',
    ',IsCpo(j;r_2), Rcpo(j;r_2), i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),',
    ',IsCpo(j;r_2), Rcpo(j;r_2), i \\nPu, Rcpo(i;r_1),',
  ],
];
for (const [n, a, b] of tests) console.log(n, just(55, a, b, hyp) ?? 'FAIL');
