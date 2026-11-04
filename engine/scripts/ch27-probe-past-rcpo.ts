import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t('nPu past Rcpo', ',i \\nPu,Rcpo(i;r_10),', ',Rcpo(i;r_10),i \\nPu,');
t('Is(i;r) past Rcpo(i;r10)', ',IsCpo(i;r),Rcpo(i;r_10),', ',Rcpo(i;r_10),IsCpo(i;r),');
t('iOn past Rcpo', ',i \\On,Rcpo(i;r_10),', ',Rcpo(i;r_10),i \\On,');
t('In past Rcpo', ',\\In \\Psi,Rcpo(i;r_10),', ',Rcpo(i;r_10),\\In \\Psi,');
t(
  'Is past Pc with only nPu left of Rcpo|Is|Pc',
  ',i \\nPu,Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',i \\nPu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r_10),'
);
t(
  'Is past Pc with only Is(i;r) left',
  ',IsCpo(i;r),Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',IsCpo(i;r),Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r_10),'
);
t(
  'Is past Pc with only iOn left',
  ',i \\On,Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',i \\On,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r_10),'
);
t(
  'Is past Pc with In left',
  ',\\In \\Psi,Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',\\In \\Psi,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r_10),'
);
t(
  'Is past Pc nPcr|Rcpo|Is|Pc +iOn only',
  ',i \\On,r_10 \\nPc r,Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',i \\On,r_10 \\nPc r,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r_10),'
);
// Drop Rcpo while it's left: nPcr|Rcpo|Is with Pu re-added
// From Rcpo|Is add Pu: need contiguous Pu|Rcpo
t(
  'insert Pu before Rcpo via r-20 rev from Rcpo|Pu',
  ',Rcpo(i;r_10),IsCpo(i;r_10),',
  ',r_10 \\Pu,Rcpo(i;r_10),IsCpo(i;r_10),'
);
t(
  'rcpo-3 style on swapped',
  ',Rcpo(i;r_10),IsCpo(i;r_10),',
  ',Rcpo(i;r_10),IsCpo(i;r_10),r_10 \\Pu,'
);
// After Is past Rcpo: fold/drop nPcr?
t(
  'nPcr past Rcpo',
  ',r_10 \\nPc r,Rcpo(i;r_10),',
  ',Rcpo(i;r_10),r_10 \\nPc r,'
);
// CHANGE TeX: make 133 = state after drop + Rcpo past Pc + Is(r1) past Rcpo
// which we CAN reach: nPcr|Is|Pc|Is(r1)|Rcpo|Cpo|On|Rcpo(r1)
// Then continue mid-path differently to reach same end as 159
