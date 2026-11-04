import { just, hypFor } from './ch27-lab.ts';
const h = hypFor(55, 3);
const tests = [
  [
    'bare drop P between',
    ',IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2),',
    ',\\sim, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
  ],
  [
    '+IsCi only',
    ',IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2),',
    ',IsCpo(i;r_1), \\sim, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
  ],
  [
    '+Rcpoi only before',
    ',Rcpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2),',
    ',Rcpo(i;r_1), \\sim, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
  ],
  [
    '+Cpo before',
    ',Cpo(r_1), r_1 \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2),',
    ',Cpo(r_1), r_1 \\On, \\sim, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
  ],
];
for (const [n, a, b] of tests) console.log(n, just(55, a, b, h) ?? 'FAIL');
