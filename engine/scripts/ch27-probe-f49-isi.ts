import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

// When can Is(i;r) leapfrog past Cpo cluster?
t(
  'A empty left',
  ',IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),',
  ',Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),'
);
t(
  'B nPc left',
  ',r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),',
  ',r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),'
);
t(
  'C Pc left',
  ',r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,',
  ',r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),'
);
t(
  'D Is(r1)|Pc left',
  ',IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,',
  ',IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),'
);
t(
  'E after Pc past nPc: Is(r1)|nPc|Pc|Is(i)',
  ',IsCpo(r_1;r),r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,',
  ',IsCpo(r_1;r),r_10 \\nPc r,r_1 \\Pc r_10,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),'
);
t(
  'F after Is(r1) past nPc: nPc|Is(r1)|Pc|Is(i)',
  ',r_10 \\nPc r,IsCpo(r_1;r),r_1 \\Pc r_10,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,',
  ',r_10 \\nPc r,IsCpo(r_1;r),r_1 \\Pc r_10,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),'
);

// Soft-52 style: null Rcpo(i) with soft-3 r Pu wrong. Get i Pu via soft on Is(i) isolated.
t(
  'G leapfrog Is(i) to abs end, add i Pu, bring back, drop Rcpo(i)',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',i \\nPu,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(i;r),'
);

// Park Is(r1)|Pc to the RIGHT past Rcpos first (target position), then Is(i) can move
t(
  'H bubble Pc rightward step by step past Is(i)',
  ',IsCpo(r_1;r),r_1 \\Pc r_10,IsCpo(i;r),Cpo(r),',
  ',IsCpo(r_1;r),IsCpo(i;r),r_1 \\Pc r_10,Cpo(r),'
);
t(
  'H2 Pc past Is(i)',
  ',r_1 \\Pc r_10,IsCpo(i;r),',
  ',IsCpo(i;r),r_1 \\Pc r_10,'
);
t(
  'H3 Pc past Cpo',
  ',r_1 \\Pc r_10,Cpo(r),r \\On,',
  ',Cpo(r),r \\On,r_1 \\Pc r_10,'
);
t(
  'H4 Pc past In',
  ',r_1 \\Pc r_10,\\In \\Pn i,',
  ',\\In \\Pn i,r_1 \\Pc r_10,'
);
t(
  'H5 Is(r1) past Is(i)',
  ',IsCpo(r_1;r),IsCpo(i;r),',
  ',IsCpo(i;r),IsCpo(r_1;r),'
);
t(
  'H6 Is(r1) past Cpo with Pc after Is',
  ',IsCpo(r_1;r),r_1 \\Pc r_10,Cpo(r),r \\On,i \\On,',
  ',r_1 \\Pc r_10,Cpo(r),r \\On,i \\On,IsCpo(r_1;r),'
);
