import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, L: string, R: string) {
  console.log(n, just(81, L, R, hyp) ?? 'null');
}
t(
  'with left IsCpo(r1) Pc',
  ',i \\nPu,IsCpo(r_1;r),r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,',
  ',i \\nPu,IsCpo(r_1;r),r_10 \\nPc r,r_1 \\Pc r_10,Cpo(r),IsCpo(i;r),r \\On,i \\On,\\In \\Pn i,'
);
t(
  'without IsCpo(r1)',
  ',i \\nPu,r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r),Cpo(r),r \\On,',
  ',i \\nPu,r_10 \\nPc r,r_1 \\Pc r_10,Cpo(r),IsCpo(i;r),r \\On,'
);
t(
  'without Pc',
  ',i \\nPu,IsCpo(r_1;r),r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,',
  ',i \\nPu,IsCpo(r_1;r),r_10 \\nPc r,Cpo(r),IsCpo(i;r),r \\On,'
);
t(
  'only nPu left',
  ',i \\nPu,IsCpo(i;r),Cpo(r),r \\On,',
  ',i \\nPu,Cpo(r),IsCpo(i;r),r \\On,'
);
t(
  'IsCpo(r1) only left',
  ',IsCpo(r_1;r),IsCpo(i;r),Cpo(r),',
  ',IsCpo(r_1;r),Cpo(r),IsCpo(i;r),'
);
t(
  'Pc only left',
  ',r_1 \\Pc r_10,IsCpo(i;r),Cpo(r),',
  ',r_1 \\Pc r_10,Cpo(r),IsCpo(i;r),'
);
