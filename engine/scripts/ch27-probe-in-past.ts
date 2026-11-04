import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, L: string, R: string) {
  console.log(n, just(81, L, R, hyp) ?? 'null');
}
t(
  'In|Is(i;r10)',
  ',\\In \\Pn i,IsCpo(i;r_10),',
  ',IsCpo(i;r_10),\\In \\Pn i,'
);
t(
  'In|Rcpo(i)',
  ',\\In \\Pn i,Rcpo(i;r),',
  ',Rcpo(i;r),\\In \\Pn i,'
);
t(
  'Is(i;r10)|Rcpo(i) with In left',
  ',\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),',
  ',\\In \\Pn i,Rcpo(i;r),IsCpo(i;r_10),'
);
t(
  'Pc|Rcpo(i)',
  ',r_1 \\Pc r_10,Rcpo(i;r),',
  ',Rcpo(i;r),r_1 \\Pc r_10,'
);
t(
  'r10nPc|Rcpo(i)',
  ',r_10 \\nPc r,Rcpo(i;r),',
  ',Rcpo(i;r),r_10 \\nPc r,'
);
t(
  'In past Is then Rcpo chain',
  ',r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),',
  ',r_10 \\nPc r,IsCpo(i;r_10),\\In \\Pn i,Rcpo(i;r),'
);
