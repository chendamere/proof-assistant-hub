import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
const tail = 'IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';

// After park Is(i;r) past Pc then back left past Pc, then past iOn left:
// Start path from after17:
// A: Is(i;r) past In, past iOn, past Pc → nPcr|nPu|In|iOn|Pc|Is(i;r)|Is(r1)|Is|Rcpo
// B: Is(i;r) left past Pc → nPcr|nPu|In|iOn|Is(i;r)|Pc|...
// C: Is(i;r) left past iOn → nPcr|nPu|In|Is(i;r)|iOn|Pc|...

t(
  'A1 Is(i;r) past In',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,${tail}`,
  `,r_10 \\nPc r,i \\nPu,\\In \\Ps i,IsCpo(i;r),i \\On,r_1 \\Pc r_10,${tail}`
);
t(
  'A2 Is(i;r) past iOn',
  `,r_10 \\nPc r,i \\nPu,\\In \\Ps i,IsCpo(i;r),i \\On,r_1 \\Pc r_10,${tail}`,
  `,r_10 \\nPc r,i \\nPu,\\In \\Ps i,i \\On,IsCpo(i;r),r_1 \\Pc r_10,${tail}`
);
t(
  'A3 Is(i;r) past Pc',
  `,r_10 \\nPc r,i \\nPu,\\In \\Ps i,i \\On,IsCpo(i;r),r_1 \\Pc r_10,${tail}`,
  `,r_10 \\nPc r,i \\nPu,\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(i;r),${tail}`
);
t(
  'B Is(i;r) left past Pc',
  `,r_10 \\nPc r,i \\nPu,\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(i;r),${tail}`,
  `,r_10 \\nPc r,i \\nPu,\\In \\Ps i,i \\On,IsCpo(i;r),r_1 \\Pc r_10,${tail}`
);
t(
  'C Is(i;r) left past iOn',
  `,r_10 \\nPc r,i \\nPu,\\In \\Ps i,i \\On,IsCpo(i;r),r_1 \\Pc r_10,${tail}`,
  `,r_10 \\nPc r,i \\nPu,\\In \\Ps i,IsCpo(i;r),i \\On,r_1 \\Pc r_10,${tail}`
);

// Now nPcr|nPu|In|Is(i;r)|iOn|Pc — build In|nPu|Is(i;r)|iOn|nPcr|Pc
t(
  'D In left past nPu|nPcr',
  `,r_10 \\nPc r,i \\nPu,\\In \\Ps i,IsCpo(i;r),i \\On,r_1 \\Pc r_10,${tail}`,
  `,\\In \\Ps i,r_10 \\nPc r,i \\nPu,IsCpo(i;r),i \\On,r_1 \\Pc r_10,${tail}`
);
t(
  'D2 In↔nPu first then In left past nPcr',
  `,r_10 \\nPc r,i \\nPu,\\In \\Ps i,IsCpo(i;r),i \\On,r_1 \\Pc r_10,${tail}`,
  `,r_10 \\nPc r,\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_1 \\Pc r_10,${tail}`
);
t(
  'D3 In↔nPcr',
  `,r_10 \\nPc r,\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_1 \\Pc r_10,${tail}`,
  `,\\In \\Ps i,r_10 \\nPc r,i \\nPu,IsCpo(i;r),i \\On,r_1 \\Pc r_10,${tail}`
);
t(
  'E nPu past nPcr: In|nPcr|nPu|Is(i;r)|iOn → In|nPu|nPcr|Is(i;r)|iOn',
  `,\\In \\Ps i,r_10 \\nPc r,i \\nPu,IsCpo(i;r),i \\On,r_1 \\Pc r_10,${tail}`,
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,IsCpo(i;r),i \\On,r_1 \\Pc r_10,${tail}`
);
t(
  'F nPcr past Is(i;r) — THE HARD ONE with In|nPu left',
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,IsCpo(i;r),i \\On,r_1 \\Pc r_10,${tail}`,
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),r_10 \\nPc r,i \\On,r_1 \\Pc r_10,${tail}`
);
t(
  'F2 nPcr past Is(i;r)|iOn',
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,IsCpo(i;r),i \\On,r_1 \\Pc r_10,${tail}`,
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`
);
// Park Is(i;r) right of iOn temporarily, move nPcr past iOn, bring Is(i;r) back
t(
  'G Is(i;r) past iOn from In|nPu|nPcr|Is(i;r)|iOn|Pc',
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,IsCpo(i;r),i \\On,r_1 \\Pc r_10,${tail}`,
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,i \\On,IsCpo(i;r),r_1 \\Pc r_10,${tail}`
);
t(
  'H nPcr past iOn',
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,i \\On,IsCpo(i;r),r_1 \\Pc r_10,${tail}`,
  `,\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,IsCpo(i;r),r_1 \\Pc r_10,${tail}`
);
t(
  'I Is(i;r) left past nPcr to before iOn — still hard',
  `,\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,IsCpo(i;r),r_1 \\Pc r_10,${tail}`,
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`
);
// From C state nPcr|nPu|In|Is(i;r)|iOn|Pc: move nPcr all the way past Is(i;r)|iOn before In moves
t(
  'J nPcr past nPu|In|Is(i;r)|iOn',
  `,r_10 \\nPc r,i \\nPu,\\In \\Ps i,IsCpo(i;r),i \\On,r_1 \\Pc r_10,${tail}`,
  `,i \\nPu,\\In \\Ps i,IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`
);
t(
  'K nPcr past nPu|In|Is(i;r)',
  `,r_10 \\nPc r,i \\nPu,\\In \\Ps i,IsCpo(i;r),i \\On,r_1 \\Pc r_10,${tail}`,
  `,i \\nPu,\\In \\Ps i,IsCpo(i;r),r_10 \\nPc r,i \\On,r_1 \\Pc r_10,${tail}`
);
t(
  'L from after J: In|nPu reorder + Is(i;r) already before iOn|nPcr',
  `,i \\nPu,\\In \\Ps i,IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`,
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`
);
