import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t(
  'nPu past Is with Pc|Rcpo (no Is(r1) between)',
  ',i \\nPc r,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),IsCpo(r_1;r),',
  ',i \\nPc r,IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,Rcpo(i;r_10),IsCpo(r_1;r),'
);
t(
  'nPu past Is with Pc|Rcpo only',
  ',i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,Rcpo(i;r_10),'
);
t(
  'i nPc past Is with Pc|Rcpo only',
  ',i \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),i \\nPc r,r_1 \\Pc r_10,Rcpo(i;r_10),'
);
t(
  'i nPc past Is with Pc|Rcpo|Is(r1)',
  ',i \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),IsCpo(r_1;r),',
  ',IsCpo(i;r_10),i \\nPc r,r_1 \\Pc r_10,Rcpo(i;r_10),IsCpo(r_1;r),'
);
t(
  'nPu past Is Pc|Is(r1)|Rcpo — confirm null',
  ',i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),'
);
t(
  'Is(r1) past Rcpo from Pc|Is(r1)|Rcpo',
  ',r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',r_1 \\Pc r_10,Rcpo(i;r_10),IsCpo(r_1;r),'
);
t(
  'Is past Pc with Pc|Rcpo (no Is(r1)), clear left',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r_10),'
);
t(
  'Is past Pc with Pc|Rcpo|Is(r1), clear left',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),IsCpo(r_1;r),',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r_10),IsCpo(r_1;r),'
);
// Target needs Is(r1) before Is. Path: clear left, Is past nPcr, nPcr past Pc, Is past Pc with Is(r1)|Rcpo after — that WORKED earlier!
// So only left-clear is the issue. With Is(r1) past Rcpo: can we clear left via nPu past Is?
t(
  'nPu past Is after Is(r1) past Rcpo, i nPc+nPcr left',
  ',r_10 \\nPc r,i \\nPc r,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),IsCpo(r_1;r),',
  ',r_10 \\nPc r,i \\nPc r,IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,Rcpo(i;r_10),IsCpo(r_1;r),'
);
