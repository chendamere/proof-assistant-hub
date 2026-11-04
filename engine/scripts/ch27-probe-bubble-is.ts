import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
const end = 'IsCpo(r_1;r),Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';

// Path A: bubble Is right from after15
// after15: nPcr|nPu|Is(i;r)|Is|In|iOn|Pc|Is(r1)|Rcpo
t(
  'A1 Is past In',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),\\In \\Ps i,i \\On,r_1 \\Pc r_10,${end}`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,IsCpo(i;r_10),i \\On,r_1 \\Pc r_10,${end}`
);
t(
  'A2 Is past iOn',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,IsCpo(i;r_10),i \\On,r_1 \\Pc r_10,${end}`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,IsCpo(i;r_10),r_1 \\Pc r_10,${end}`
);
t(
  'A3 Is past Pc',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,IsCpo(i;r_10),r_1 \\Pc r_10,${end}`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),${end}`
);
t(
  'A3b Is leapfrog past In|iOn to Pc',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),\\In \\Ps i,i \\On,r_1 \\Pc r_10,${end}`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,IsCpo(i;r_10),r_1 \\Pc r_10,${end}`
);
t(
  'A3c Is leapfrog past In|iOn|Pc',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),Rcpo(i;r_10),`
);

// Path B: leapfrog Is to front then bubble/leap toward Pc
t(
  'B1 Is left past nPcr|nPu|Is(i;r)',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),\\In \\Ps i,i \\On,r_1 \\Pc r_10,${end}`,
  `,IsCpo(i;r_10),r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,${end}`
);
t(
  'B2 Is leapfrog past nPcr|nPu|Is(i;r)|In|iOn',
  `,IsCpo(i;r_10),r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,${end}`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,IsCpo(i;r_10),r_1 \\Pc r_10,${end}`
);
t(
  'B3 Is past nPcr (adjacent after B1)',
  `,IsCpo(i;r_10),r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,${end}`,
  `,r_10 \\nPc r,IsCpo(i;r_10),i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,${end}`
);

// Path C: park In|iOn past Pc first, then Is(i;r)↔Is
t(
  'C1 In past iOn',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),\\In \\Ps i,i \\On,r_1 \\Pc r_10,${end}`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),i \\On,\\In \\Ps i,r_1 \\Pc r_10,${end}`
);
t(
  'C2 In past Pc (from after15 In|iOn|Pc → move In past both)',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),i \\On,r_1 \\Pc r_10,\\In \\Ps i,IsCpo(r_1;r),Rcpo(i;r_10),`
);
t(
  'C3 iOn past Pc',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),i \\On,r_1 \\Pc r_10,\\In \\Ps i,IsCpo(r_1;r),Rcpo(i;r_10),`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,\\In \\Ps i,IsCpo(r_1;r),Rcpo(i;r_10),`
);
t(
  'C4 after C: Is(i;r)↔Is with nPcr|nPu left, Pc immediate after Is',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,\\In \\Ps i,IsCpo(r_1;r),Rcpo(i;r_10),`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),IsCpo(i;r),r_1 \\Pc r_10,i \\On,\\In \\Ps i,IsCpo(r_1;r),Rcpo(i;r_10),`
);
t(
  'C5 Is↔Pc with Is(i;r) left only? need Is|Pc. After C4 swap: nPcr|nPu|Is|Is(i;r)|Pc',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),IsCpo(i;r),r_1 \\Pc r_10,`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),r_1 \\Pc r_10,IsCpo(i;r_10),`
);
t(
  'C6 Is↔Pc empty left Is|Is(i;r)|Pc — Is not adj Pc',
  `,IsCpo(i;r_10),IsCpo(i;r),r_1 \\Pc r_10,`,
  `,IsCpo(i;r),r_1 \\Pc r_10,IsCpo(i;r_10),`
);
t(
  'C7 Is(i;r) past Pc with Is left',
  `,IsCpo(i;r_10),IsCpo(i;r),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),`,
  `,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r),IsCpo(r_1;r),Rcpo(i;r_10),`
);
t(
  'C8 Is past Is(i;r) empty left then Is|Pc',
  `,IsCpo(i;r_10),IsCpo(i;r),r_1 \\Pc r_10,`,
  `,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,`
);
t(
  'C9 Is↔Pc empty left',
  `,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),`,
  `,r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),Rcpo(i;r_10),`
);
t(
  'C10 Is↔Pc with only Is(i;r) left: Is(i;r)|Is|Pc',
  `,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),`,
  `,IsCpo(i;r),r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),Rcpo(i;r_10),`
);

// Path D: clear nPcr|nPu by parking past Is via Is leapfrog then restore
t(
  'D1 after B1: nPcr past nPu',
  `,IsCpo(i;r_10),r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,`,
  `,IsCpo(i;r_10),i \\nPu,r_10 \\nPc r,IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,`
);
t(
  'D2 nPu past Is(i;r) with Is left of nPcr?',
  `,IsCpo(i;r_10),i \\nPu,r_10 \\nPc r,IsCpo(i;r),`,
  `,IsCpo(i;r_10),r_10 \\nPc r,IsCpo(i;r),i \\nPu,`
);
t(
  'D3 from after15: nPu past Is via leap? nPcr|Is(i;r)|nPu|Is — need stepwise',
  `,r_10 \\nPc r,IsCpo(i;r),i \\nPu,IsCpo(i;r_10),\\In \\Ps i,`,
  `,r_10 \\nPc r,IsCpo(i;r),IsCpo(i;r_10),i \\nPu,\\In \\Ps i,`
);
