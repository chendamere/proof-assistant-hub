import { just, hypFor } from './ch27-lab.ts';
const h = hypFor(55, 3);
const tests = [
  [
    'fold P between IsCj Rcpoj',
    ',IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),',
    ',IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\nPu, Rcpo(i;r_1),',
  ],
  [
    'fold IsCj P after Rcpoi Rcpoj before',
    ',IsCpo(j;r_2), Rcpo(j;r_2), i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),',
    ',IsCpo(j;r_2), Rcpo(j;r_2), i \\nPu, Rcpo(i;r_1),',
  ],
  // Move unfold block right past IsCj P Rcpoj: 
  // from i nPu, Cpo, r On, IsCj, P, Rcpoj, i On, Rcpoi
  // to IsCj, P, Rcpoj, i nPu, Cpo, r On, i On, Rcpoi
  [
    'Cpo past IsCj',
    ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1),',
    ',i \\nPu, IsCpo(j;r_2), Cpo(r_1), r_1 \\On, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1),',
  ],
];
for (const [n, a, b] of tests) console.log(n, just(55, a, b, h) ?? 'FAIL');
