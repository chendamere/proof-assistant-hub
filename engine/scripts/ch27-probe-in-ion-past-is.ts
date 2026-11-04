import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t(
  'iOn past Is with Pc Is(r1) Rcpo',
  ',i \\On,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',IsCpo(i;r_10),i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),'
);
t(
  'In past Is with Pc Is(r1) Rcpo',
  ',\\In \\Ps i,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',IsCpo(i;r_10),\\In \\Ps i,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),'
);
t(
  'iOn past Is(i;r) then past Is — from nPu|Is(i;r)|In|iOn|Is',
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,IsCpo(i;r_10),i \\On,r_1 \\Pc r_10,'
);
t(
  'Is(i;r) past nPu with In after',
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,',
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,'
);
t(
  'nPu past Is(i;r) from after 15 partial',
  ',r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,IsCpo(i;r_10),',
  ',r_10 \\nPc r,IsCpo(i;r),i \\nPu,\\In \\Ps i,i \\On,IsCpo(i;r_10),'
);
// After clearing In iOn past Is: Is(i;r) still left of Is
t(
  'Is past Pc with only Is(i;r) left',
  ',IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',IsCpo(i;r),r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),Rcpo(i;r_10),'
);
// Must get Is(i;r) past Is - needs NO left. So Is(i;r) must be at front alone before Is with nothing between that blocks...
// Is(i;r)|Is|Pc with NOTHING left of Is(i;r)
t(
  'Is(i;r) past Is at front',
  ',IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',IsCpo(i;r_10),IsCpo(i;r),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),'
);
