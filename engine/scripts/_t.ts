import { just, hypFor } from './ch27-lab.ts';
const h = hypFor(55, 3);
const tests = [
  ['iOn past Rcpoi right', ',i \\On, Rcpo(i;r_1), Rcpo(j;r_2),', ',Rcpo(i;r_1), i \\On, Rcpo(j;r_2),'],
  ['iOn past both', ',i \\On, Rcpo(i;r_1), Rcpo(j;r_2),', ',Rcpo(i;r_1), Rcpo(j;r_2), i \\On,'],
  ['jnPc past r1nPc', ',j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2),', ',r_1 \\nPc r_2, j \\nPc r_1, Rcpo(j;r_2),'],
  ['jnPc past Rcpoj with r1 after', ',j \\nPc r_1, Rcpo(j;r_2), r_1 \\nPc r_2,', ',Rcpo(j;r_2), j \\nPc r_1, r_1 \\nPc r_2,'],
  [
    'clear P: jnPc then r1 then inPc',
    ',IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2),',
    ',IsCpo(j;r_2), i \\nPc r_2, r_1 \\nPc r_2, j \\nPc r_1, Rcpo(j;r_2),',
  ],
  [
    'jnPc to Rcpoj',
    ',IsCpo(j;r_2), i \\nPc r_2, r_1 \\nPc r_2, j \\nPc r_1, Rcpo(j;r_2),',
    ',IsCpo(j;r_2), i \\nPc r_2, r_1 \\nPc r_2, Rcpo(j;r_2), j \\nPc r_1,',
  ],
];
for (const [n, a, b] of tests) console.log(n, just(55, a, b, h) ?? 'FAIL');
