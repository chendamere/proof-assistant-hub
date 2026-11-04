import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
const right = 'r_1 \\Pc r_10,r \\Pu,IsCpo(r_1;r),\\In \\Ps i,i \\On,Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10)';
t(
  'i nPc past Is full right +nPcr|nPu',
  `,r_10 \\nPc r,i \\nPc r,i \\nPu,IsCpo(i;r_10),${right},`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),i \\nPc r,${right},`
);
t(
  'i nPc past Is full right no nPu between',
  `,r_10 \\nPc r,i \\nPc r,IsCpo(i;r_10),${right},`,
  `,r_10 \\nPc r,IsCpo(i;r_10),i \\nPc r,${right},`
);
t(
  'i nPc past Is full, nPu left of i nPc',
  `,r_10 \\nPc r,i \\nPu,i \\nPc r,IsCpo(i;r_10),${right},`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),i \\nPc r,${right},`
);
t(
  'without In in right (rPu past Is(r1) blocked by In)',
  `,r_10 \\nPc r,i \\nPc r,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,r \\Pu,IsCpo(r_1;r),i \\On,Rcpo(i;r_10),`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),i \\nPc r,r_1 \\Pc r_10,r \\Pu,IsCpo(r_1;r),i \\On,Rcpo(i;r_10),`
);
t(
  'without rPu between Pc and Is(r1)',
  `,r_10 \\nPc r,i \\nPc r,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),\\In \\Ps i,i \\On,Rcpo(i;r_10),`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),i \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),\\In \\Ps i,i \\On,Rcpo(i;r_10),`
);
t(
  'Is|Pc|Is(r1)|Rcpo only right',
  `,r_10 \\nPc r,i \\nPc r,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),i \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),`
);
// Move In past iOn|Rcpo before trying rPu past Is(r1)
t(
  'In past iOn',
  ',IsCpo(r_1;r),\\In \\Ps i,i \\On,Rcpo(i;r_10),',
  ',IsCpo(r_1;r),i \\On,\\In \\Ps i,Rcpo(i;r_10),'
);
t(
  'In past Rcpo',
  ',IsCpo(r_1;r),i \\On,\\In \\Ps i,Rcpo(i;r_10),',
  ',IsCpo(r_1;r),i \\On,Rcpo(i;r_10),\\In \\Ps i,'
);
t(
  'rPu past Is(r1) after In parked past Rcpo',
  ',r_1 \\Pc r_10,r \\Pu,IsCpo(r_1;r),i \\On,Rcpo(i;r_10),\\In \\Ps i,',
  ',r_1 \\Pc r_10,IsCpo(r_1;r),r \\Pu,i \\On,Rcpo(i;r_10),\\In \\Ps i,'
);
