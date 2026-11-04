import { just, hypFor } from './ch27-lab.ts';
const hyp = hypFor(55, 3);

const pairs: Array<[string, string, string]> = [
  ['bare', ',r_1 \\nPc r_2, Rcpo(j;r_2),', ',Rcpo(j;r_2), r_1 \\nPc r_2,'],
  ['+Rcpoi', ',r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),', ',Rcpo(j;r_2), r_1 \\nPc r_2, Rcpo(i;r_1),'],
  ['+IsCj', ',IsCpo(j;r_2), r_1 \\nPc r_2, Rcpo(j;r_2),', ',IsCpo(j;r_2), Rcpo(j;r_2), r_1 \\nPc r_2,'],
  ['+jnPc', ',j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2),', ',j \\nPc r_1, Rcpo(j;r_2), r_1 \\nPc r_2,'],
  ['+inPc', ',i \\nPc r_2, r_1 \\nPc r_2, Rcpo(j;r_2),', ',i \\nPc r_2, Rcpo(j;r_2), r_1 \\nPc r_2,'],
  ['+Cpo', ',Cpo(r_1), r_1 \\On, r_1 \\nPc r_2, Rcpo(j;r_2),', ',Cpo(r_1), r_1 \\On, Rcpo(j;r_2), r_1 \\nPc r_2,'],
  [
    'IsCj + P + Rcpoj',
    ',IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2),',
    ',IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, Rcpo(j;r_2), r_1 \\nPc r_2,',
  ],
  [
    'absorb adjacent',
    ',IsCpo(j;r_2), i \\nPc r_2, Rcpo(j;r_2),',
    ',IsCpo(j;r_2), Rcpo(j;r_2),',
  ],
  [
    'absorb tilde adj',
    ',IsCpo(j;r_2), i \\nPc r_2, Rcpo(j;r_2),',
    ',\\sim, IsCpo(j;r_2), Rcpo(j;r_2),',
  ],
  [
    'drop Rcpoj first then',
    ',IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2),',
    ',\\sim, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
  ],
];
for (const [n, a, b] of pairs) console.log(n, just(55, a, b, hyp) ?? 'FAIL');
