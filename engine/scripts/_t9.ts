import { just, hypFor } from './ch27-lab.ts';
const h = hypFor(55, 3);
const tests = [
  ['IsCj past inPc bare', ',IsCpo(j;r_2), i \\nPc r_2,', ',i \\nPc r_2, IsCpo(j;r_2),'],
  ['IsCj past inPc +Rcpoj', ',IsCpo(j;r_2), i \\nPc r_2, Rcpo(j;r_2),', ',i \\nPc r_2, IsCpo(j;r_2), Rcpo(j;r_2),'],
  ['IsCj past jnPc', ',IsCpo(j;r_2), j \\nPc r_1,', ',j \\nPc r_1, IsCpo(j;r_2),'],
  ['IsCj past r1nPc', ',IsCpo(j;r_2), r_1 \\nPc r_2,', ',r_1 \\nPc r_2, IsCpo(j;r_2),'],
  ['IsCj past P all', ',IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,', ',i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, IsCpo(j;r_2),'],
  // Drop Cpo via reverse unfold temporarily? 
  [
    'fold early without IsCj dance',
    ',i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), IsCpo(j;r_2), Rcpo(j;r_2),',
    ',i \\nPu, Rcpo(i;r_1), IsCpo(j;r_2), Rcpo(j;r_2),',
  ],
  [
    'fold early P after',
    ',i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2),',
    ',i \\nPu, Rcpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2),',
  ],
];
for (const [n, a, b] of tests) console.log(n, just(55, a, b, h) ?? 'FAIL');
