import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
const rest = 'r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';

// stuck: In|nPu|nPcr|Is(i;r)|iOn|Pc|...
t(
  'nPcr↔Is(i;r)',
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,IsCpo(i;r),i \\On,${rest}`,
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),r_10 \\nPc r,i \\On,${rest}`
);
t(
  'nPcr past Is(i;r)|iOn',
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,IsCpo(i;r),i \\On,${rest}`,
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,${rest}`
);
t(
  'Is(i;r)↔nPcr with In|nPu left',
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,IsCpo(i;r),i \\On,${rest}`,
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),r_10 \\nPc r,i \\On,${rest}`
);
t(
  'iOn↔nPcr after Is(i;r) past nPcr',
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),r_10 \\nPc r,i \\On,${rest}`,
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,${rest}`
);
t(
  'Is(i;r) left past nPcr with empty? from nPcr|Is — In|nPu left',
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,IsCpo(i;r),i \\On,${rest}`,
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),r_10 \\nPc r,i \\On,${rest}`
);
// after17 before greedy: nPcr|nPu|Is(i;r)|In|iOn|Pc|Is(r1)|Is|Rcpo
t(
  'from after17: nPcr past nPu|Is(i;r)|In|iOn to before Pc',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),`,
  `,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),`
);
t(
  'In past nPcr from after17 via leapfrog In left',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,`,
  `,\\In \\Ps i,r_10 \\nPc r,i \\nPu,IsCpo(i;r),i \\On,r_1 \\Pc r_10,`
);
