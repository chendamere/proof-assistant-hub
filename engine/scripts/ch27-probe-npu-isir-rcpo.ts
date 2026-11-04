import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t(
  'nPu past Is(i;r) before Rcpo',
  ',i \\nPu,IsCpo(i;r),Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',IsCpo(i;r),i \\nPu,Rcpo(i;r_10),r_1 \\Pc r_10,'
);
t(
  'Is(i;r) past Rcpo with nPu right',
  ',IsCpo(i;r),Rcpo(i;r_10),i \\nPu,r_1 \\Pc r_10,',
  ',Rcpo(i;r_10),IsCpo(i;r),i \\nPu,r_1 \\Pc r_10,'
);
t(
  'nPu past Is(i;r) with nPcr left',
  ',r_10 \\nPc r,i \\nPu,IsCpo(i;r),Rcpo(i;r_10),',
  ',r_10 \\nPc r,IsCpo(i;r),i \\nPu,Rcpo(i;r_10),'
);
t(
  'Is past nPcr with In iOn left — after drop state',
  ',\\In \\Ps i,i \\On,IsCpo(i;r_10),r_10 \\nPc r,i \\nPu,IsCpo(i;r),Rcpo(i;r_10),',
  ',\\In \\Ps i,i \\On,r_10 \\nPc r,IsCpo(i;r_10),i \\nPu,IsCpo(i;r),Rcpo(i;r_10),'
);
t(
  'Is past nPcr empty left of Is (In iOn further left of Is)',
  ',\\In \\Ps i,i \\On,IsCpo(i;r_10),r_10 \\nPc r,',
  ',\\In \\Ps i,i \\On,r_10 \\nPc r,IsCpo(i;r_10),'
);
// After drop: Is leapfrog past nPcr|nPu to get next to Is(i;r)|Rcpo
t(
  'Is leapfrog nPcr|nPu',
  ',IsCpo(i;r_10),r_10 \\nPc r,i \\nPu,IsCpo(i;r),Rcpo(i;r_10),',
  ',r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),IsCpo(i;r),Rcpo(i;r_10),'
);
t(
  'Is leapfrog nPcr|nPu|Is(i;r)',
  ',IsCpo(i;r_10),r_10 \\nPc r,i \\nPu,IsCpo(i;r),Rcpo(i;r_10),',
  ',r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r_10),'
);
t(
  'Is leapfrog all the way to before Rcpo',
  ',IsCpo(i;r_10),r_10 \\nPc r,i \\nPu,IsCpo(i;r),Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',r_10 \\nPc r,i \\nPu,IsCpo(i;r),Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,'
);
t(
  'Is leapfrog to after Is(i;r) before Rcpo',
  ',IsCpo(i;r_10),r_10 \\nPc r,i \\nPu,IsCpo(i;r),Rcpo(i;r_10),',
  ',r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r_10),'
);
