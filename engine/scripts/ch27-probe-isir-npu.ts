import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t(
  'Is(i;r) past nPu +nPcr left',
  ',r_10 \\nPc r,IsCpo(i;r),i \\nPu,IsCpo(i;r_10),',
  ',r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),'
);
t(
  'Is(i;r) past nPu +iOn left',
  ',i \\On,IsCpo(i;r),i \\nPu,IsCpo(i;r_10),',
  ',i \\On,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),'
);
t(
  'Is(i;r) past nPu +nPcr|iOn left',
  ',r_10 \\nPc r,i \\On,IsCpo(i;r),i \\nPu,IsCpo(i;r_10),',
  ',r_10 \\nPc r,i \\On,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),'
);
t(
  'Is(i;r) past nPu +full right',
  ',IsCpo(i;r),i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),\\In \\Ps i,i \\On,Rcpo(i;r_10),Cpo(r_10),',
  ',i \\nPu,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),\\In \\Ps i,i \\On,Rcpo(i;r_10),Cpo(r_10),'
);
// From nPcr|Is(i;r)|iOn|nPu|Is — first Is(i;r) past iOn (worked), then need nPu past Is with only nPcr|Is(i;r) left — fails
// Alternative: nPu past Is(i;r) reverse already at Is(i;r)|nPu — move nPcr past Is(i;r) first!
t(
  'nPcr past Is(i;r)',
  ',r_10 \\nPc r,IsCpo(i;r),i \\nPu,IsCpo(i;r_10),',
  ',IsCpo(i;r),r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),'
);
t(
  'nPcr past Is(i;r) with iOn between',
  ',r_10 \\nPc r,i \\On,IsCpo(i;r),i \\nPu,IsCpo(i;r_10),',
  ',i \\On,r_10 \\nPc r,IsCpo(i;r),i \\nPu,IsCpo(i;r_10),'
);
// After 6e we had nPcr|Is(i;r)|iOn|nPu|Is — move nPcr past Is(i;r):
t(
  'nPcr past Is(i;r) exact after 6e shape',
  ',r_10 \\nPc r,IsCpo(i;r),i \\On,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),\\In \\Ps i,Rcpo(i;r_10),',
  ',IsCpo(i;r),r_10 \\nPc r,i \\On,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),\\In \\Ps i,Rcpo(i;r_10),'
);
// Then Is(i;r)|nPcr|iOn|nPu|Is — nPcr past iOn, past nPu, past Is?
t(
  'nPcr past iOn',
  ',IsCpo(i;r),r_10 \\nPc r,i \\On,i \\nPu,IsCpo(i;r_10),',
  ',IsCpo(i;r),i \\On,r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),'
);
t(
  'nPcr past nPu',
  ',IsCpo(i;r),i \\On,r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),',
  ',IsCpo(i;r),i \\On,i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),'
);
t(
  'nPcr past Is after clearing between',
  ',IsCpo(i;r),i \\On,i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',IsCpo(i;r),i \\On,i \\nPu,IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),'
);
