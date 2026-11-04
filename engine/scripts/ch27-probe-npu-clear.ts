import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t(
  'rPu past nPcr leftward',
  ',i \\nPu,r_10 \\nPc r,r \\Pu,IsCpo(i;r_10),',
  ',i \\nPu,r \\Pu,r_10 \\nPc r,IsCpo(i;r_10),'
);
t(
  'rPu past nPu leftward',
  ',i \\nPc r,i \\nPu,r \\Pu,r_10 \\nPc r,IsCpo(i;r_10),',
  ',i \\nPc r,r \\Pu,i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),'
);
t(
  'nPu past Is after fold context',
  ',IsCpo(i;r),r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),',
  ',IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),'
);
t(
  'nPu past Is after fold + Is(r1) after Rcpo',
  ',IsCpo(i;r),r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),IsCpo(r_1;r),',
  ',IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),IsCpo(r_1;r),'
);
t(
  'Is past nPcr after nPu parked right of Is',
  ',IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),',
  ',IsCpo(i;r),IsCpo(i;r_10),r_10 \\nPc r,i \\nPu,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),'
);
t(
  'nPcr past Pc (toward Is|Pc|nPcr)',
  ',IsCpo(i;r_10),r_10 \\nPc r,i \\nPu,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,r_10 \\nPc r,i \\On,Rcpo(i;r_10),'
);
t(
  'nPu past Pc then nPcr past Pc for Is|Pc|nPcr',
  ',IsCpo(i;r_10),r_10 \\nPc r,i \\nPu,r_1 \\Pc r_10,',
  ',IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,i \\nPu,'
);
t(
  'nPcr past Pc with iOn Rcpo',
  ',IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,r_10 \\nPc r,i \\On,Rcpo(i;r_10),'
);
t(
  'Is past Pc with nPcr|iOn|Rcpo = Is|Pc|nPcr|Rcpo path',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,r_10 \\nPc r,i \\On,Rcpo(i;r_10),',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),r_10 \\nPc r,i \\On,Rcpo(i;r_10),'
);
// wait Is past Pc needs Is|Pc contiguous - so need nPcr between Pc and Rcpo:
// Is|Pc|nPcr|Rcpo — iOn must move
t(
  'iOn past Rcpo? or nPcr past iOn',
  ',r_1 \\Pc r_10,r_10 \\nPc r,i \\On,Rcpo(i;r_10),',
  ',r_1 \\Pc r_10,r_10 \\nPc r,Rcpo(i;r_10),i \\On,'
);
t(
  'nPcr past iOn',
  ',r_1 \\Pc r_10,r_10 \\nPc r,i \\On,Rcpo(i;r_10),',
  ',r_1 \\Pc r_10,i \\On,r_10 \\nPc r,Rcpo(i;r_10),'
);
t(
  'Is|Pc|nPcr|Rcpo with iOn elsewhere',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,r_10 \\nPc r,Rcpo(i;r_10),',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),r_10 \\nPc r,Rcpo(i;r_10),'
);
