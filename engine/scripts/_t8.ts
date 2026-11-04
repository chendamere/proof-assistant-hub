import { just, hypFor } from './ch27-lab.ts';
const h = hypFor(55, 3);
const tests = [
  ['bare', ',r_1 \\nPc r_2, Rcpo(i;r_1),', ',Rcpo(i;r_1), r_1 \\nPc r_2,'],
  ['+IsCj', ',IsCpo(j;r_2), r_1 \\nPc r_2, Rcpo(i;r_1),', ',IsCpo(j;r_2), Rcpo(i;r_1), r_1 \\nPc r_2,'],
  ['+jnPc', ',j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1),', ',j \\nPc r_1, Rcpo(i;r_1), r_1 \\nPc r_2,'],
  ['+inPc', ',i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1),', ',i \\nPc r_2, Rcpo(i;r_1), r_1 \\nPc r_2,'],
  ['+Rcpoj after', ',r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),', ',Rcpo(i;r_1), r_1 \\nPc r_2, Rcpo(j;r_2),'],
  ['+Cpo', ',Cpo(r_1), r_1 \\On, r_1 \\nPc r_2, Rcpo(i;r_1),', ',Cpo(r_1), r_1 \\On, Rcpo(i;r_1), r_1 \\nPc r_2,'],
];
for (const [n, a, b] of tests) console.log(n, just(55, a, b, h) ?? 'FAIL');
