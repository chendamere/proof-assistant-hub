import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t(
  'bare',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r_10),'
);
t(
  'nPcr adjacent',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),',
  ',r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r_10),'
);
t(
  'nPcr with iOn between',
  ',r_10 \\nPc r,i \\On,IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),',
  ',r_10 \\nPc r,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r_10),'
);
t(
  'nPcr far left with Is(i;r) between',
  ',r_10 \\nPc r,IsCpo(i;r),i \\On,IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),',
  ',r_10 \\nPc r,IsCpo(i;r),i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r_10),'
);
t(
  'nPcr after Is10 before Pc',
  ',IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,Rcpo(i;r_10),',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),r_10 \\nPc r,Rcpo(i;r_10),'
);
t(
  'Is10 past nPcr first',
  ',r_10 \\nPc r,IsCpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\nPc r,'
);
t(
  'then Is10|nPcr|Pc|Rcpo — Is past nPcr?',
  ',IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,Rcpo(i;r_10),',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),'
);
// After Is10|nPcr|Pc|Rcpo: move nPcr past Pc?
t(
  'nPcr past Pc',
  ',IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,r_10 \\nPc r,Rcpo(i;r_10),'
);
t(
  'then Is|Pc|nPcr|Rcpo Is past Pc?',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,r_10 \\nPc r,Rcpo(i;r_10),',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),r_10 \\nPc r,Rcpo(i;r_10),'
);
// 63: drop Rcpo with i Pu
t(
  'null drop',
  ',i \\Pu,IsCpo(i;r_10),Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',i \\Pu,IsCpo(i;r_10),r_1 \\Pc r_10,'
);
t(
  'Is past Pc without Rcpo',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),'
);
t(
  'Is past Pc without Rcpo with nPcr before',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r_10),'
);
