import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
const tail = 'IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';

// nPcr|nPu|In|iOn|Pc|Is(i;r)|Is(r1)|Is|Rcpo
t(
  'nPcr past nPu|In|iOn|Pc',
  `,r_10 \\nPc r,i \\nPu,\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(i;r),${tail}`,
  `,i \\nPu,\\In \\Ps i,i \\On,r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(i;r),${tail}`
);
t(
  'nPcr past nPu|In|iOn|Pc|Is(i;r)',
  `,r_10 \\nPc r,i \\nPu,\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(i;r),${tail}`,
  `,i \\nPu,\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(i;r),r_10 \\nPc r,${tail}`
);
t(
  'nPcr past all to before Is(r1)',
  `,r_10 \\nPc r,i \\nPu,\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(i;r),IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),`,
  `,i \\nPu,\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(i;r),IsCpo(r_1;r),r_10 \\nPc r,IsCpo(i;r_10),Rcpo(i;r_10),`
);
// After nPcr past Pc: nPu|In|iOn|Pc|nPcr|Is(i;r)|...
// Reorder to In|nPu|Is(i;r)|iOn|nPcr|Pc — nPcr is right of Pc, need nPcr left of Pc eventually in tgt between iOn and Pc

// Build In|nPu|iOn|Pc|nPcr|Is(i;r) then bring Is(i;r) left past nPcr|Pc to between nPu|iOn?
t(
  'after nPcr past Pc + In to front: In|nPu|iOn|Pc|nPcr|Is(i;r)',
  // first check In left + nPu order from nPu|In|iOn|Pc|nPcr|Is(i;r)
  `,i \\nPu,\\In \\Ps i,i \\On,r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(i;r),${tail}`,
  `,\\In \\Ps i,i \\nPu,i \\On,r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(i;r),${tail}`
);
t(
  'Is(i;r) left past nPcr|Pc to between nPu and iOn',
  `,\\In \\Ps i,i \\nPu,i \\On,r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(i;r),${tail}`,
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_1 \\Pc r_10,r_10 \\nPc r,${tail}`
);
t(
  'Is(i;r) left past nPcr only: ...|Pc|nPcr|Is(i;r) → ...|Pc|Is(i;r)|nPcr',
  `,\\In \\Ps i,i \\nPu,i \\On,r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(i;r),${tail}`,
  `,\\In \\Ps i,i \\nPu,i \\On,r_1 \\Pc r_10,IsCpo(i;r),r_10 \\nPc r,${tail}`
);
t(
  'Is(i;r) left past Pc|nPcr',
  `,\\In \\Ps i,i \\nPu,i \\On,r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(i;r),${tail}`,
  `,\\In \\Ps i,i \\nPu,i \\On,IsCpo(i;r),r_1 \\Pc r_10,r_10 \\nPc r,${tail}`
);
t(
  'then nPcr left past Pc to after iOn: In|nPu|iOn|Is(i;r)|Pc|nPcr → need Is(i;r) before iOn',
  `,\\In \\Ps i,i \\nPu,i \\On,IsCpo(i;r),r_1 \\Pc r_10,r_10 \\nPc r,${tail}`,
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_1 \\Pc r_10,r_10 \\nPc r,${tail}`
);
t(
  'Is(i;r)↔iOn with Pc|nPcr after',
  `,\\In \\Ps i,i \\nPu,i \\On,IsCpo(i;r),r_1 \\Pc r_10,r_10 \\nPc r,${tail}`,
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_1 \\Pc r_10,r_10 \\nPc r,${tail}`
);
t(
  'nPcr left past Pc: ...|iOn|Pc|nPcr → ...|iOn|nPcr|Pc',
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),`,
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),`
);
t(
  'nPcr↔Pc adjacent',
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_1 \\Pc r_10,r_10 \\nPc r,`,
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,`
);
