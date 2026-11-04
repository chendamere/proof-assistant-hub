import { just, hypFor } from './ch27-lab.ts';
const h = hypFor(55, 3);
const tests = [
  ['bare', ',IsCpo(j;r_2), i \\nPc r_2,', ',i \\nPc r_2, IsCpo(j;r_2),'],
  ['+Cpo', ',Cpo(r_1), r_1 \\On, IsCpo(j;r_2), i \\nPc r_2,', ',Cpo(r_1), r_1 \\On, i \\nPc r_2, IsCpo(j;r_2),'],
  ['+IsCi', ',IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2,', ',IsCpo(i;r_1), i \\nPc r_2, IsCpo(j;r_2),'],
  ['+iOn', ',i \\On, IsCpo(j;r_2), i \\nPc r_2,', ',i \\On, i \\nPc r_2, IsCpo(j;r_2),'],
  ['+In', ',\\In \\Ps i, IsCpo(j;r_2), i \\nPc r_2,', ',\\In \\Ps i, i \\nPc r_2, IsCpo(j;r_2),'],
  ['+Rcpoi', ',IsCpo(j;r_2), i \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),', ',i \\nPc r_2, IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1),'],
  ['+nPu', ',i \\nPu, IsCpo(j;r_2), i \\nPc r_2,', ',i \\nPu, i \\nPc r_2, IsCpo(j;r_2),'],
  [
    'IsCi iOn IsCj',
    ',i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2,',
    ',i \\On, IsCpo(i;r_1), i \\nPc r_2, IsCpo(j;r_2),',
  ],
];
for (const [n, a, b] of tests) console.log(n, just(55, a, b, h) ?? 'FAIL');
