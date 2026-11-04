import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, L: string, R: string) {
  console.log(n, just(81, L, R, hyp) ?? 'null');
}
t(
  'Is|Pc|Rcpo only',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r_10),'
);
t(
  'Is|Pc|Rcpo|Is(r1)',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),IsCpo(r_1;r),',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r_10),IsCpo(r_1;r),'
);
t(
  'Is|Pc|Rcpo|Is(r1)|Cpo',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),IsCpo(r_1;r),Cpo(r),',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r_10),IsCpo(r_1;r),Cpo(r),'
);
// Park Is(r1) past Rcpo first then Is past Pc
t(
  'Is(r1) past nothing — Rcpo|Is(r1) swap',
  ',Rcpo(i;r_10),IsCpo(r_1;r),',
  ',IsCpo(r_1;r),Rcpo(i;r_10),'
);
t(
  'add r10 Pu on IsCpo alone in full-ish context',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,r_1 \\Pc r_10,Rcpo(i;r_10),'
);
t(
  'add r10 Pu on IsCpo alone minimal',
  ',IsCpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\Pu,'
);
// Drop Rcpo first by getting i Pu from reverse null somehow
t(
  'i nPu to i Pu with IsCpo Rcpo',
  ',i \\nPu,IsCpo(i;r),Rcpo(i;r),',
  ',i \\Pu,IsCpo(i;r),Rcpo(i;r),'
);
t(
  'duplicate: add i Pu keep nPu',
  ',i \\nPu,IsCpo(i;r_10),Rcpo(i;r_10),',
  ',i \\nPu,i \\Pu,IsCpo(i;r_10),Rcpo(i;r_10),'
);
