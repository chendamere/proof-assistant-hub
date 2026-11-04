import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
function swap(left: string, right: string) {
  const a = `${left}i \\nPu,IsCpo(i;r_10),${right}`;
  const b = `${left}IsCpo(i;r_10),i \\nPu,${right}`;
  return [a, b] as const;
}
const R0 = 'r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),';
const R1 = 'r_1 \\Pc r_10,IsCpo(r_1;r),\\In \\Ps i,i \\On,Rcpo(i;r_10),';
const R2 = 'r_1 \\Pc r_10,IsCpo(r_1;r),\\In \\Ps i,i \\On,Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';
const lefts: [string, string][] = [
  ['empty', ','],
  ['nPcr', ',r_10 \\nPc r,'],
  ['i nPc', ',i \\nPc r,'],
  ['rPu', ',r \\Pu,'],
  ['nPcr|i nPc', ',r_10 \\nPc r,i \\nPc r,'],
  ['i nPc|rPu', ',i \\nPc r,r \\Pu,'],
  ['nPcr|i nPc|rPu', ',r_10 \\nPc r,i \\nPc r,r \\Pu,'],
  ['full left', ',r_10 \\nPc r,i \\nPc r,r \\Pu,'],
];
for (const [n, L] of lefts) {
  const [a, b] = swap(L, R0);
  t(`nPu↔Is | ${n} | R0`, a, b);
}
console.log('--- R1 (In iOn) ---');
for (const [n, L] of [
  ['empty', ','],
  ['full left', ',r_10 \\nPc r,i \\nPc r,r \\Pu,'],
] as const) {
  const [a, b] = swap(L, R1);
  t(`nPu↔Is | ${n} | R1`, a, b);
}
console.log('--- R2 full ---');
{
  const [a, b] = swap(',r_10 \\nPc r,i \\nPc r,r \\Pu,', R2);
  t('nPu↔Is | full | R2', a, b);
}
// i nPc past Is with various
console.log('--- i nPc past Is ---');
t(
  'i nPc past Is R0',
  ',i \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',IsCpo(i;r_10),i \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),'
);
t(
  'i nPc past Is R1',
  ',i \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),\\In \\Ps i,i \\On,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),i \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),\\In \\Ps i,i \\On,Rcpo(i;r_10),'
);
t(
  'i nPc past Is R0 +nPcr left',
  ',r_10 \\nPc r,i \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',r_10 \\nPc r,IsCpo(i;r_10),i \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),'
);
t(
  'i nPc past Is R1 +nPcr left',
  ',r_10 \\nPc r,i \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),\\In \\Ps i,i \\On,Rcpo(i;r_10),',
  ',r_10 \\nPc r,IsCpo(i;r_10),i \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),\\In \\Ps i,i \\On,Rcpo(i;r_10),'
);
