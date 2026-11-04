import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
const rest = 'i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';

// stuck: In|nPu|nPcr|Is(i;r)|iOn|Pc|Is(r1)|Is|Rcpo
t(
  'In past nPu',
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,IsCpo(i;r),${rest}`,
  `,i \\nPu,\\In \\Ps i,r_10 \\nPc r,IsCpo(i;r),${rest}`
);
t(
  'In past nPcr',
  `,i \\nPu,\\In \\Ps i,r_10 \\nPc r,IsCpo(i;r),${rest}`,
  `,i \\nPu,r_10 \\nPc r,\\In \\Ps i,IsCpo(i;r),${rest}`
);
t(
  'In past Is(i;r)',
  `,i \\nPu,r_10 \\nPc r,\\In \\Ps i,IsCpo(i;r),${rest}`,
  `,i \\nPu,r_10 \\nPc r,IsCpo(i;r),\\In \\Ps i,${rest}`
);
t(
  'nPu past nPcr',
  `,i \\nPu,r_10 \\nPc r,IsCpo(i;r),\\In \\Ps i,${rest}`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,${rest}`
);
t(
  'nPu past Is(i;r)',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,${rest}`,
  `,r_10 \\nPc r,IsCpo(i;r),i \\nPu,\\In \\Ps i,${rest}`
);
t(
  'then nPcr↔Is(i;r) empty left',
  `,r_10 \\nPc r,IsCpo(i;r),i \\nPu,\\In \\Ps i,${rest}`,
  `,IsCpo(i;r),r_10 \\nPc r,i \\nPu,\\In \\Ps i,${rest}`
);
t(
  'nPcr past iOn — but iOn may not be next; after swaps state Is(i;r)|nPcr|nPu|In|iOn|Pc',
  `,IsCpo(i;r),r_10 \\nPc r,i \\nPu,\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),`,
  `,IsCpo(i;r),i \\nPu,\\In \\Ps i,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),`
);
t(
  'nPcr past nPu|In|iOn from Is(i;r)|nPcr|nPu|In|iOn|Pc',
  `,IsCpo(i;r),r_10 \\nPc r,i \\nPu,\\In \\Ps i,i \\On,r_1 \\Pc r_10,`,
  `,IsCpo(i;r),i \\nPu,\\In \\Ps i,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,`
);
t(
  'simpler: from stuck park In|nPu past Is(i;r) via leapfrog',
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,IsCpo(i;r),i \\On,r_1 \\Pc r_10,`,
  `,r_10 \\nPc r,IsCpo(i;r),\\In \\Ps i,i \\nPu,i \\On,r_1 \\Pc r_10,`
);
t(
  'leapfrog nPcr|Is(i;r) left past In|nPu',
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,IsCpo(i;r),i \\On,r_1 \\Pc r_10,`,
  `,r_10 \\nPc r,IsCpo(i;r),\\In \\Ps i,i \\nPu,i \\On,r_1 \\Pc r_10,`
);
t(
  'Is(i;r) left past nPcr|nPu|In from stuck-like nPcr|nPu|In|Is — different',
  `,r_10 \\nPc r,i \\nPu,\\In \\Ps i,IsCpo(i;r),i \\On,`,
  `,IsCpo(i;r),r_10 \\nPc r,i \\nPu,\\In \\Ps i,i \\On,`
);
// After nPcr↔Is with empty left: Is(i;r)|nPcr|iOn|Pc if In|nPu parked after iOn or after Pc
t(
  'ideal after clear: nPcr|Is(i;r)|iOn|Pc then swap then nPcr past iOn',
  `,r_10 \\nPc r,IsCpo(i;r),i \\On,r_1 \\Pc r_10,`,
  `,IsCpo(i;r),r_10 \\nPc r,i \\On,r_1 \\Pc r_10,`
);
t(
  'nPcr↔iOn',
  `,IsCpo(i;r),r_10 \\nPc r,i \\On,r_1 \\Pc r_10,`,
  `,IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,`
);
t(
  'restore In|nPu before Is(i;r) from Is(i;r)|iOn|nPcr|Pc|In|nPu or In|nPu right of Pc',
  `,IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,\\In \\Ps i,i \\nPu,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),`,
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),`
);
