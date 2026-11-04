import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t(
  'Is(i;r) past nPu bare',
  ',IsCpo(i;r),i \\nPu,IsCpo(i;r_10),',
  ',i \\nPu,IsCpo(i;r),IsCpo(i;r_10),'
);
t(
  'nPu past Is bare',
  ',i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),\\In \\Ps i,i \\On,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,IsCpo(r_1;r),\\In \\Ps i,i \\On,Rcpo(i;r_10),'
);
t(
  'nPu past Is +Is(i;r) left',
  ',IsCpo(i;r),i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),\\In \\Ps i,i \\On,Rcpo(i;r_10),',
  ',IsCpo(i;r),IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,IsCpo(r_1;r),\\In \\Ps i,i \\On,Rcpo(i;r_10),'
);
t(
  'nPu past Is +nPcr left only',
  ',r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',r_10 \\nPc r,IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),'
);
t(
  'nPu past Is +nPcr|Is(i;r) left',
  ',r_10 \\nPc r,IsCpo(i;r),i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',r_10 \\nPc r,IsCpo(i;r),IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,'
);
// unfold Is(i;r) then park i nPc and r Pu past Is
t(
  'unfold in context',
  ',r_10 \\nPc r,IsCpo(i;r),i \\nPu,IsCpo(i;r_10),',
  ',r_10 \\nPc r,i \\nPc r,r \\Pu,i \\nPu,IsCpo(i;r_10),'
);
t(
  'rPu past nPu',
  ',i \\nPc r,r \\Pu,i \\nPu,IsCpo(i;r_10),',
  ',i \\nPc r,i \\nPu,r \\Pu,IsCpo(i;r_10),'
);
t(
  'rPu past Is',
  ',i \\nPc r,i \\nPu,r \\Pu,IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',i \\nPc r,i \\nPu,IsCpo(i;r_10),r \\Pu,r_1 \\Pc r_10,'
);
t(
  'i nPc past nPu',
  ',i \\nPc r,i \\nPu,IsCpo(i;r_10),',
  ',i \\nPu,i \\nPc r,IsCpo(i;r_10),'
);
t(
  'i nPc past Is',
  ',i \\nPu,i \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',i \\nPu,IsCpo(i;r_10),i \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),'
);
t(
  'nPu past Is after unfold parked i nPc right',
  ',r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),i \\nPc r,r \\Pu,r_1 \\Pc r_10,',
  ',r_10 \\nPc r,IsCpo(i;r_10),i \\nPu,i \\nPc r,r \\Pu,r_1 \\Pc r_10,'
);
// After clearing Is(i;r) via unfold+park, Is past Pc with only nPcr left?
t(
  'Is past Pc nPcr left only +Rcpo',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),Rcpo(i;r_10),'
);
t(
  'Is past nPcr then Is past Pc',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),'
);
t(
  'then nPcr past Pc',
  ',IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(r_1;r),Rcpo(i;r_10),'
);
t(
  'then Is past Pc with nPcr|Is(r1)|Rcpo',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),r_10 \\nPc r,IsCpo(r_1;r),Rcpo(i;r_10),'
);
