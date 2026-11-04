import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t(
  'Is(i;r) past Is with In|iOn|Pc after, nPcr|nPu left',
  ',r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),'
);
t(
  'Is(i;r) past Is with In|iOn|Pc, NO left',
  ',IsCpo(i;r),IsCpo(i;r_10),\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',IsCpo(i;r_10),IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),'
);
t(
  'Is past Pc with Is(i;r) left and In|iOn between Is and Pc',
  ',IsCpo(i;r),IsCpo(i;r_10),\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),Rcpo(i;r_10),'
);
// Right after 15, before parking In to Rcpo: try Is(i;r) past Is
t(
  'at after15 exactly',
  ',r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
// Move nPcr nPu past Is(i;r)|Is to after, leaving Is(i;r)|Is at front
t(
  'nPu past Is(i;r) no nPcr',
  ',i \\nPu,IsCpo(i;r),IsCpo(i;r_10),\\In \\Ps i,',
  ',IsCpo(i;r),i \\nPu,IsCpo(i;r_10),\\In \\Ps i,'
);
t(
  'nPcr past Is(i;r) with nPu left',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r),IsCpo(i;r_10),',
  ',i \\nPu,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),'
);
t(
  'Is leapfrog past Is(i;r) going left? from Is(i;r)|Is',
  ',IsCpo(i;r),IsCpo(i;r_10),',
  ',IsCpo(i;r_10),IsCpo(i;r),'
);
