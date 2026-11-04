import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
const cur =
  ',IsCpo(i;r_10),r_10 \\Pu,r_10 \\nPc r,i \\nPu,\\In \\Ps i,i \\On,IsCpo(i;r),Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';
t(
  'Is(i;r) past Rcpo full after 10',
  cur,
  cur.replace('IsCpo(i;r),Rcpo(i;r_10),', 'Rcpo(i;r_10),IsCpo(i;r),')
);
t(
  'Is(i;r) past Rcpo bare +Pc',
  ',IsCpo(i;r),Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',Rcpo(i;r_10),IsCpo(i;r),r_1 \\Pc r_10,'
);
t(
  'Is(i;r) past Rcpo +iOn In left',
  ',i \\On,\\In \\Ps i,IsCpo(i;r),Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',i \\On,\\In \\Ps i,Rcpo(i;r_10),IsCpo(i;r),r_1 \\Pc r_10,'
);
t(
  'nPcr past Is(i;r) with In iOn left',
  ',\\In \\Ps i,i \\On,r_10 \\nPc r,IsCpo(i;r),Rcpo(i;r_10),',
  ',\\In \\Ps i,i \\On,IsCpo(i;r),r_10 \\nPc r,Rcpo(i;r_10),'
);
t(
  'nPcr past Is(i;r) empty left of nPcr pair',
  ',r_10 \\nPc r,IsCpo(i;r),Rcpo(i;r_10),',
  ',IsCpo(i;r),r_10 \\nPc r,Rcpo(i;r_10),'
);
// Drop Pu now that Is|Pu — even if not next to Rcpo — via other rule?
t(
  'drop Is|Pu without Rcpo',
  ',IsCpo(i;r_10),r_10 \\Pu,r_10 \\nPc r,',
  ',IsCpo(i;r_10),r_10 \\nPc r,'
);
t(
  'drop Is|Pu|nPcr|...|Rcpo long',
  cur,
  cur.replace('IsCpo(i;r_10),r_10 \\Pu,', 'IsCpo(i;r_10),')
);
// 63: Is past Rcpo with Pu: get Is|Rcpo by Is past Pu first then past everything
t(
  'Is past Pu',
  ',IsCpo(i;r_10),r_10 \\Pu,r_10 \\nPc r,',
  ',r_10 \\Pu,IsCpo(i;r_10),r_10 \\nPc r,'
);
