import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t(
  'nPcr|Is|Pc|iOn|Rcpo',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),'
);
t(
  '+Is(i;r)',
  ',IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),',
  ',IsCpo(i;r),IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),'
);
t(
  '+nPu',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),',
  ',i \\nPu,IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),'
);
t(
  'nPcr|Is|Pc|Rcpo no iOn',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,Rcpo(i;r_10),'
);
t(
  '+Is(i;r) no iOn',
  ',IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),',
  ',IsCpo(i;r),IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,Rcpo(i;r_10),'
);
// Park Is(i;r) past Rcpo (works!) before Is past nPcr
t(
  'Is(i;r) past Rcpo then Is10 past nPcr',
  ',r_10 \\nPc r,Rcpo(i;r_10),IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',r_10 \\nPc r,Rcpo(i;r_10),IsCpo(i;r),r_1 \\Pc r_10,IsCpo(i;r_10),'
);
// From nPcr|Is|Pc|Rcpo: first Is past Rcpo? Is not adj to Rcpo
// Park Is(i;r) to after Rcpo: need past nPcr — blocked
// Park Is(i;r) left past nPu past In — still left
// Unfold Is(i;r) away?
t(
  'unfold Is(i;r)',
  ',IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),',
  ',i \\nPc r,r \\Pu,r_10 \\nPc r,IsCpo(i;r_10),'
);
t(
  'then Is10 past nPcr with i nPc r, r Pu left',
  ',i \\nPc r,r \\Pu,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),',
  ',i \\nPc r,r \\Pu,IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,Rcpo(i;r_10),'
);
