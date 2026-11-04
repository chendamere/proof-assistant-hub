import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t(
  'nPu leapfrog nPcr|Is with Pu after Is',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',r_10 \\nPc r,IsCpo(i;r_10),i \\nPu,r_10 \\Pu,Rcpo(i;r_10),'
);
t(
  'nPu leapfrog nPcr|Is|Is(i;r) with Pu later',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),IsCpo(i;r),i \\On,\\In \\Ps i,r_10 \\Pu,Rcpo(i;r_10),',
  ',r_10 \\nPc r,IsCpo(i;r_10),i \\nPu,IsCpo(i;r),i \\On,\\In \\Ps i,r_10 \\Pu,Rcpo(i;r_10),'
);
t(
  'nPu past Is with Pu immediately after Is',
  ',i \\nPu,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),i \\nPu,r_10 \\Pu,Rcpo(i;r_10),'
);
t(
  'nPu past Is with Is(i;r) between Is and Pu',
  ',i \\nPu,IsCpo(i;r_10),IsCpo(i;r),r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),i \\nPu,IsCpo(i;r),r_10 \\Pu,Rcpo(i;r_10),'
);
t(
  'Is past nPcr with nPu right of Is and Pu after',
  ',r_10 \\nPc r,IsCpo(i;r_10),i \\nPu,r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\nPc r,i \\nPu,r_10 \\Pu,Rcpo(i;r_10),'
);
// Bring Pu next to Is first from after-5 state, then nPu leapfrog
t(
  'Pu past In leftward',
  ',IsCpo(i;r),i \\On,\\In \\Ps i,r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r),i \\On,r_10 \\Pu,\\In \\Ps i,Rcpo(i;r_10),'
);
t(
  'Pu past iOn leftward',
  ',IsCpo(i;r),i \\On,r_10 \\Pu,\\In \\Ps i,Rcpo(i;r_10),',
  ',IsCpo(i;r),r_10 \\Pu,i \\On,\\In \\Ps i,Rcpo(i;r_10),'
);
t(
  'Pu past Is(i;r) leftward',
  ',IsCpo(i;r_10),IsCpo(i;r),r_10 \\Pu,i \\On,\\In \\Ps i,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\Pu,IsCpo(i;r),i \\On,\\In \\Ps i,Rcpo(i;r_10),'
);
t(
  'then nPu leapfrog with Is|Pu contig',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,IsCpo(i;r),i \\On,\\In \\Ps i,Rcpo(i;r_10),',
  ',r_10 \\nPc r,IsCpo(i;r_10),i \\nPu,r_10 \\Pu,IsCpo(i;r),i \\On,\\In \\Ps i,Rcpo(i;r_10),'
);
t(
  'nPu leapfrog longer: nPcr|Is|Pu',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,i \\nPu,'
);
