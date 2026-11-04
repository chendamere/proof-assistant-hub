import { just, hypFor } from './ch27-lab.ts';
const h = hypFor(55, 3);
const tests = [
  ['bare jnPc', ',j \\nPc r_1, Rcpo(j;r_2),', ',Rcpo(j;r_2), j \\nPc r_1,'],
  ['+IsCj', ',IsCpo(j;r_2), j \\nPc r_1, Rcpo(j;r_2),', ',IsCpo(j;r_2), Rcpo(j;r_2), j \\nPc r_1,'],
  ['+inPc', ',i \\nPc r_2, j \\nPc r_1, Rcpo(j;r_2),', ',i \\nPc r_2, Rcpo(j;r_2), j \\nPc r_1,'],
  ['+r1nPc before', ',r_1 \\nPc r_2, j \\nPc r_1, Rcpo(j;r_2),', ',r_1 \\nPc r_2, Rcpo(j;r_2), j \\nPc r_1,'],
  ['+IsCi', ',IsCpo(i;r_1), j \\nPc r_1, Rcpo(j;r_2),', ',IsCpo(i;r_1), Rcpo(j;r_2), j \\nPc r_1,'],
  ['+Cpo', ',Cpo(r_1), j \\nPc r_1, Rcpo(j;r_2),', ',Cpo(r_1), Rcpo(j;r_2), j \\nPc r_1,'],
  ['+Rcpoi after', ',j \\nPc r_1, Rcpo(j;r_2), Rcpo(i;r_1),', ',Rcpo(j;r_2), j \\nPc r_1, Rcpo(i;r_1),'],
  // fold path: get IsCj Rcpoj before trio without clearing P - put P after Rcpoi
  [
    'fold IsCj Rcpoj P after Rcpoi',
    ',IsCpo(j;r_2), Rcpo(j;r_2), i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
    ',IsCpo(j;r_2), Rcpo(j;r_2), i \\nPu, Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
  ],
];
for (const [n, a, b] of tests) console.log(n, just(55, a, b, h) ?? 'FAIL');
