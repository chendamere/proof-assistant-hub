import { just, hypFor } from './ch27-lab.ts';
const h = hypFor(55, 3);
const baseL = ',Rcpo(j;r_2), i \\On, Rcpo(i;r_1),';
const baseR = ',Rcpo(j;r_2), Rcpo(i;r_1), i \\On,';
const prefixes = [
  '',
  'IsCpo(j;r_2), ',
  'i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, ',
  'IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, ',
  'Cpo(r_1), r_1 \\On, ',
  'Cpo(r_1), r_1 \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, ',
  'i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, ',
  'IsCpo(i;r_1), i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, ',
];
for (const p of prefixes) {
  const L = ',' + p + baseL.slice(1);
  const R = ',' + p + baseR.slice(1);
  console.log((p || 'bare').slice(0, 50), just(55, L, R, h) ?? 'FAIL');
}
