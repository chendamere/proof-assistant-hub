import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
const right = 'IsCpo(i;r),IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';
// state after parking Is(i;r) right of Pc from after17 path:
// nPcr|nPu|In|iOn|Pc|Is(i;r)|Is(r1)|Is|Rcpo

t(
  'In↔nPu with nPcr left',
  `,r_10 \\nPc r,i \\nPu,\\In \\Ps i,i \\On,r_1 \\Pc r_10,${right}`,
  `,r_10 \\nPc r,\\In \\Ps i,i \\nPu,i \\On,r_1 \\Pc r_10,${right}`
);
t(
  'In left past nPu|nPcr',
  `,r_10 \\nPc r,i \\nPu,\\In \\Ps i,i \\On,r_1 \\Pc r_10,${right}`,
  `,\\In \\Ps i,r_10 \\nPc r,i \\nPu,i \\On,r_1 \\Pc r_10,${right}`
);
t(
  'In past nPu only (nPcr left): nPcr|In|nPu|iOn',
  `,r_10 \\nPc r,\\In \\Ps i,i \\nPu,i \\On,r_1 \\Pc r_10,${right}`,
  `,r_10 \\nPc r,i \\nPu,\\In \\Ps i,i \\On,r_1 \\Pc r_10,${right}`
);
t(
  'nPcr past nPu',
  `,r_10 \\nPc r,i \\nPu,\\In \\Ps i,i \\On,r_1 \\Pc r_10,${right}`,
  `,i \\nPu,r_10 \\nPc r,\\In \\Ps i,i \\On,r_1 \\Pc r_10,${right}`
);
t(
  'nPcr past In',
  `,i \\nPu,r_10 \\nPc r,\\In \\Ps i,i \\On,r_1 \\Pc r_10,${right}`,
  `,i \\nPu,\\In \\Ps i,r_10 \\nPc r,i \\On,r_1 \\Pc r_10,${right}`
);
t(
  'nPcr past iOn',
  `,i \\nPu,\\In \\Ps i,r_10 \\nPc r,i \\On,r_1 \\Pc r_10,${right}`,
  `,i \\nPu,\\In \\Ps i,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${right}`
);
t(
  'nPcr past nPu|In|iOn to before Pc',
  `,r_10 \\nPc r,i \\nPu,\\In \\Ps i,i \\On,r_1 \\Pc r_10,${right}`,
  `,i \\nPu,\\In \\Ps i,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${right}`
);
t(
  'In left past nPcr from nPcr|In|...',
  `,r_10 \\nPc r,\\In \\Ps i,i \\nPu,i \\On,r_1 \\Pc r_10,${right}`,
  `,\\In \\Ps i,r_10 \\nPc r,i \\nPu,i \\On,r_1 \\Pc r_10,${right}`
);
t(
  'In↔nPcr adjacent',
  `,r_10 \\nPc r,\\In \\Ps i,i \\nPu,i \\On,r_1 \\Pc r_10,${right}`,
  `,\\In \\Ps i,r_10 \\nPc r,i \\nPu,i \\On,r_1 \\Pc r_10,${right}`
);
t(
  'swap nPu|In first from start',
  `,r_10 \\nPc r,i \\nPu,\\In \\Ps i,i \\On,r_1 \\Pc r_10,${right}`,
  `,r_10 \\nPc r,\\In \\Ps i,i \\nPu,i \\On,r_1 \\Pc r_10,${right}`
);
t(
  'then In↔nPcr',
  `,r_10 \\nPc r,\\In \\Ps i,i \\nPu,i \\On,r_1 \\Pc r_10,${right}`,
  `,\\In \\Ps i,r_10 \\nPc r,i \\nPu,i \\On,r_1 \\Pc r_10,${right}`
);
t(
  'then nPu past nPcr? In|nPcr|nPu|iOn → In|nPu|nPcr|iOn',
  `,\\In \\Ps i,r_10 \\nPc r,i \\nPu,i \\On,r_1 \\Pc r_10,${right}`,
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,i \\On,r_1 \\Pc r_10,${right}`
);
t(
  'nPcr past iOn: In|nPu|nPcr|iOn|Pc → In|nPu|iOn|nPcr|Pc',
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,i \\On,r_1 \\Pc r_10,${right}`,
  `,\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${right}`
);
// Bring Is(i;r) from right of Pc to between nPu and iOn
t(
  'Is(i;r) home from In|nPu|iOn|nPcr|Pc|Is(i;r)|Is(r1)|Is',
  `,\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r),IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),`,
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),`
);
t(
  'Is(i;r) left past Pc to In|nPu|iOn|nPcr|Is(i;r)|Pc',
  `,\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r),IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),`,
  `,\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,IsCpo(i;r),r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),`
);
t(
  'then Is(i;r) left past nPcr — still blocked?',
  `,\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,IsCpo(i;r),r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),`,
  `,\\In \\Ps i,i \\nPu,i \\On,IsCpo(i;r),r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),`
);
t(
  'Is(i;r) left past iOn|nPcr from In|nPu|iOn|nPcr|Is(i;r)|Pc',
  `,\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,IsCpo(i;r),r_1 \\Pc r_10,`,
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,`
);
// Drop Rcpo with r10 Pu, reorder Is(i;r) freely
t(
  'drop Rcpo via r10Pu bare',
  ',r_10 \\Pu,Rcpo(i;r_10),',
  ',r_10 \\Pu,'
);
t(
  'drop Rcpo with Cpo after',
  ',r_10 \\Pu,Rcpo(i;r_10),Cpo(r_10),',
  ',r_10 \\Pu,Cpo(r_10),'
);
t(
  'drop Rcpo full tail',
  `,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),`,
  `,IsCpo(i;r_10),r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),`
);
