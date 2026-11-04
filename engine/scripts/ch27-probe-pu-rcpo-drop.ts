import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
// From after 7: Is|Pu|nPu|nPcr|Is(i;r)|iOn|In|Rcpo|Pc|...
t(
  'Pu past nPu',
  ',IsCpo(i;r_10),r_10 \\Pu,i \\nPu,r_10 \\nPc r,',
  ',IsCpo(i;r_10),i \\nPu,r_10 \\Pu,r_10 \\nPc r,'
);
t(
  'Pu past nPcr',
  ',IsCpo(i;r_10),i \\nPu,r_10 \\Pu,r_10 \\nPc r,IsCpo(i;r),',
  ',IsCpo(i;r_10),i \\nPu,r_10 \\nPc r,r_10 \\Pu,IsCpo(i;r),'
);
t(
  'Pu past Is(i;r)',
  ',r_10 \\nPc r,r_10 \\Pu,IsCpo(i;r),i \\On,',
  ',r_10 \\nPc r,IsCpo(i;r),r_10 \\Pu,i \\On,'
);
t(
  'Pu past iOn',
  ',IsCpo(i;r),r_10 \\Pu,i \\On,\\In \\Ps i,',
  ',IsCpo(i;r),i \\On,r_10 \\Pu,\\In \\Ps i,'
);
t(
  'Pu past In',
  ',i \\On,r_10 \\Pu,\\In \\Ps i,Rcpo(i;r_10),',
  ',i \\On,\\In \\Ps i,r_10 \\Pu,Rcpo(i;r_10),'
);
t(
  'drop Pu|Rcpo with Pc after',
  ',r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),',
  ',r_10 \\Pu,r_1 \\Pc r_10,IsCpo(r_1;r),'
);
t(
  'drop Pu|Rcpo bare before Pc',
  ',\\In \\Ps i,r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',\\In \\Ps i,r_10 \\Pu,r_1 \\Pc r_10,'
);
t(
  'drop Pu|Rcpo at end-ish',
  ',r_10 \\Pu,Rcpo(i;r_10),',
  ',r_10 \\Pu,'
);
t(
  'In past Rcpo with Pc after',
  ',\\In \\Ps i,Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',Rcpo(i;r_10),\\In \\Ps i,r_1 \\Pc r_10,'
);
t(
  'In past Rcpo bare',
  ',\\In \\Ps i,Rcpo(i;r_10),',
  ',Rcpo(i;r_10),\\In \\Ps i,'
);
t(
  'Is(i;r) past Rcpo',
  ',IsCpo(i;r),Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',Rcpo(i;r_10),IsCpo(i;r),r_1 \\Pc r_10,'
);
t(
  'iOn past Rcpo',
  ',i \\On,Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',Rcpo(i;r_10),i \\On,r_1 \\Pc r_10,'
);
// 63: Is past Rcpo first while Pu|... then drop
t(
  'Is past Rcpo with Pu between? Is|Pu|...|Rcpo not adjacent',
  'x',
  'x'
);
t(
  'from Is|Pu|Rcpo drop via null keeping Pu',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',IsCpo(i;r_10),r_10 \\Pu,r_1 \\Pc r_10,'
);
t(
  'Is past Rcpo: Is|Rcpo after clearing',
  ',IsCpo(i;r_10),Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),',
  ',Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),'
);
t(
  'then Is past Pc without Rcpo in way: Rcpo|Is|Pc',
  ',Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),',
  ',Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),'
);
