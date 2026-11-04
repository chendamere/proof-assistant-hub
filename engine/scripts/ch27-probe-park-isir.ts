import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
const rest = 'r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';

// stuck: In|nPu|nPcr|Is(i;r)|iOn|Pc|Is(r1)|Is|Rcpo
t(
  'Is(i;r)↔iOn',
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,IsCpo(i;r),i \\On,${rest}`,
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,i \\On,IsCpo(i;r),${rest}`
);
t(
  'Is(i;r) past iOn|Pc',
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,IsCpo(i;r),i \\On,${rest}`,
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,i \\On,r_1 \\Pc r_10,IsCpo(i;r),IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),`
);
t(
  'after Is(i;r)↔iOn: nPcr↔iOn',
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,i \\On,IsCpo(i;r),${rest}`,
  `,\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,IsCpo(i;r),${rest}`
);
t(
  'then Is(i;r) left past nPcr to before iOn: In|nPu|iOn|nPcr|Is(i;r) → In|nPu|Is(i;r)|iOn|nPcr',
  `,\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,IsCpo(i;r),${rest}`,
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,${rest}`
);
t(
  'Is(i;r)↔nPcr with iOn left: In|nPu|iOn|nPcr|Is(i;r)',
  `,\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,IsCpo(i;r),${rest}`,
  `,\\In \\Ps i,i \\nPu,i \\On,IsCpo(i;r),r_10 \\nPc r,${rest}`
);
t(
  'Is(i;r) left past nPcr|iOn from In|nPu|nPcr|iOn|Is(i;r)',
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,i \\On,IsCpo(i;r),${rest}`,
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),r_10 \\nPc r,i \\On,${rest}`
);
t(
  'Is(i;r) left past iOn|nPcr from In|nPu|iOn|nPcr|Is(i;r)',
  `,\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,IsCpo(i;r),${rest}`,
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,${rest}`
);

// 63 pattern with Pu: add Pu, park Is(i;r) past Rcpo, null Rcpo, reorder, restore
t(
  'add Pu via rcpo-3 at Is|Rcpo: ...|Is|Rcpo → ...|Is|Pu|Rcpo',
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,IsCpo(i;r),i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),Cpo(r_10),`,
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,IsCpo(i;r),i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),Cpo(r_10),`
);
t(
  'add Pu when Pu next to Rcpo only',
  `,IsCpo(i;r_10),Rcpo(i;r_10),Cpo(r_10),`,
  `,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),Cpo(r_10),`
);
t(
  'rcpo-3 add Pu anywhere before Rcpo?',
  `,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),Cpo(r_10),`,
  `,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),Cpo(r_10),`
);

// from after17 reorder before greedy gets stuck — move nPcr right early while Is(i;r) parked
t(
  'after17: Is(i;r) past In',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),`,
  `,r_10 \\nPc r,i \\nPu,\\In \\Ps i,IsCpo(i;r),i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),`
);
t(
  'after17: Is(i;r) past In|iOn',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),`,
  `,r_10 \\nPc r,i \\nPu,\\In \\Ps i,i \\On,IsCpo(i;r),r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),`
);
t(
  'after17: Is(i;r) past In|iOn|Pc|Is(r1) to before Is',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),`,
  `,r_10 \\nPc r,i \\nPu,\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r_10),`
);
