import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t(
  'i nPc past Is bare',
  ',i \\nPc r,IsCpo(i;r_10),',
  ',IsCpo(i;r_10),i \\nPc r,'
);
t(
  'i nPc past Is +nPcr left',
  ',r_10 \\nPc r,i \\nPc r,IsCpo(i;r_10),',
  ',r_10 \\nPc r,IsCpo(i;r_10),i \\nPc r,'
);
t(
  'i nPc past Is +nPu left',
  ',i \\nPu,i \\nPc r,IsCpo(i;r_10),',
  ',i \\nPu,IsCpo(i;r_10),i \\nPc r,'
);
t(
  'nPu past Is +i nPc left',
  ',i \\nPc r,i \\nPu,IsCpo(i;r_10),',
  ',i \\nPc r,IsCpo(i;r_10),i \\nPu,'
);
t(
  'nPcr past Is with i nPc|nPu after nPcr',
  ',r_10 \\nPc r,i \\nPc r,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',i \\nPc r,i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,'
);
t(
  'Is past nPcr with i nPc|nPu between? not adjacent',
  'x',
  'x'
);
t(
  'Is past nPcr clear left, i nPc nPu right of Is',
  ',r_10 \\nPc r,IsCpo(i;r_10),i \\nPc r,i \\nPu,r_1 \\Pc r_10,r \\Pu,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\nPc r,i \\nPc r,i \\nPu,r_1 \\Pc r_10,r \\Pu,IsCpo(r_1;r),Rcpo(i;r_10),'
);
// get i nPc and nPu to the right of Is first by moving nPcr out of the way past them? 
// From nPcr|i nPc|nPu|Is: swap nPcr past i nPc, past nPu → i nPc|nPu|nPcr|Is then Is past nPcr
t(
  'nPcr past i nPc',
  ',r_10 \\nPc r,i \\nPc r,i \\nPu,IsCpo(i;r_10),',
  ',i \\nPc r,r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),'
);
t(
  'nPcr past nPu',
  ',i \\nPc r,r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),',
  ',i \\nPc r,i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),'
);
t(
  'Is past nPcr with i nPc|nPu left',
  ',i \\nPc r,i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,r \\Pu,IsCpo(r_1;r),\\In \\Ps i,i \\On,Rcpo(i;r_10),',
  ',i \\nPc r,i \\nPu,IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,r \\Pu,IsCpo(r_1;r),\\In \\Ps i,i \\On,Rcpo(i;r_10),'
);
t(
  'i nPc past Is after nPcr past Is (nPcr right)',
  ',i \\nPc r,IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,',
  ',IsCpo(i;r_10),i \\nPc r,r_10 \\nPc r,r_1 \\Pc r_10,'
);
t(
  'nPu past Is after that',
  ',i \\nPu,IsCpo(i;r_10),i \\nPc r,r_10 \\nPc r,r_1 \\Pc r_10,',
  ',IsCpo(i;r_10),i \\nPu,i \\nPc r,r_10 \\nPc r,r_1 \\Pc r_10,'
);
t(
  'rPu past Is(r1)',
  ',r_1 \\Pc r_10,r \\Pu,IsCpo(r_1;r),',
  ',r_1 \\Pc r_10,IsCpo(r_1;r),r \\Pu,'
);
t(
  'rPu past Is(r1) with In after',
  ',r_1 \\Pc r_10,r \\Pu,IsCpo(r_1;r),\\In \\Ps i,',
  ',r_1 \\Pc r_10,IsCpo(r_1;r),r \\Pu,\\In \\Ps i,'
);
