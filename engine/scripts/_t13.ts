import { just, hypFor } from './ch27-lab.ts';
const h = hypFor(55, 3);
const tests = [
  ['no extras', ',IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,', ',i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, IsCpo(j;r_2),'],
  ['+IsCi', ',IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,', ',IsCpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, IsCpo(j;r_2),'],
  ['+Rcpoj', ',IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2),', ',i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, IsCpo(j;r_2), Rcpo(j;r_2),'],
  ['+Rcpoi', ',IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1),', ',i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, IsCpo(j;r_2), Rcpo(i;r_1),'],
  ['step inPc only +IsCi', ',IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2,', ',IsCpo(i;r_1), i \\nPc r_2, IsCpo(j;r_2),'],
  ['step inPc only +Rcpoj', ',IsCpo(j;r_2), i \\nPc r_2, Rcpo(j;r_2),', ',i \\nPc r_2, IsCpo(j;r_2), Rcpo(j;r_2),'],
  ['step inPc +IsCi +Rcpoj', ',IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, Rcpo(j;r_2),', ',IsCpo(i;r_1), i \\nPc r_2, IsCpo(j;r_2), Rcpo(j;r_2),'],
];
for (const [n, a, b] of tests) console.log(n, just(55, a, b, h) ?? 'FAIL');
