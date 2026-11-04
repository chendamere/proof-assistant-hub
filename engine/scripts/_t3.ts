import { just, hypFor } from './ch27-lab.ts';
const h = hypFor(55, 3);
const tests = [
  ['inPc past Rcpoj bare', ',i \\nPc r_2, Rcpo(j;r_2),', ',Rcpo(j;r_2), i \\nPc r_2,'],
  ['inPc +iOn +Rcpoi', ',i \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1),', ',Rcpo(j;r_2), i \\nPc r_2, i \\On, Rcpo(i;r_1),'],
  ['inPc +iOn only', ',i \\nPc r_2, Rcpo(j;r_2), i \\On,', ',Rcpo(j;r_2), i \\nPc r_2, i \\On,'],
  ['inPc +Rcpoi only', ',i \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),', ',Rcpo(j;r_2), i \\nPc r_2, Rcpo(i;r_1),'],
  ['inPc +IsCj', ',IsCpo(j;r_2), i \\nPc r_2, Rcpo(j;r_2),', ',IsCpo(j;r_2), Rcpo(j;r_2), i \\nPc r_2,'],
  // After clearing inPc past Rcpoj: IsCj, jnPc, r1nPc, Rcpoj, inPc, ...
  // Then jnPc past Rcpoj without inPc before
  ['jnPc past Rcpoj after inPc cleared', ',IsCpo(j;r_2), j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\nPc r_2,', ',IsCpo(j;r_2), r_1 \\nPc r_2, Rcpo(j;r_2), j \\nPc r_1, i \\nPc r_2,'],
  ['jnPc adj Rcpoj no inPc before', ',IsCpo(j;r_2), j \\nPc r_1, Rcpo(j;r_2), r_1 \\nPc r_2, i \\nPc r_2,', ',IsCpo(j;r_2), Rcpo(j;r_2), j \\nPc r_1, r_1 \\nPc r_2, i \\nPc r_2,'],
];
for (const [n, a, b] of tests) console.log(n, just(55, a, b, h) ?? 'FAIL');
