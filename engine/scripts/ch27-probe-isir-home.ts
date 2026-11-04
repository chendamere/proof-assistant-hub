import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
const tail = 'IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';

// After Is(i;r) past Pc from In|nPu|iOn|nPcr|Is(i;r)|Pc
t(
  'leapfrog Is(i;r) home: In|nPu|iOn|nPcr|Pc|Is(i;r)|Is(r1)|Is|Rcpo → tgt',
  `,\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r),${tail}`,
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`
);
t(
  'Is(i;r) left past Pc only',
  `,\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r),${tail}`,
  `,\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,IsCpo(i;r),r_1 \\Pc r_10,${tail}`
);
t(
  'Is(i;r) left past nPcr|Pc',
  `,\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r),${tail}`,
  `,\\In \\Ps i,i \\nPu,i \\On,IsCpo(i;r),r_10 \\nPc r,r_1 \\Pc r_10,${tail}`
);
t(
  'Is(i;r) left past iOn|nPcr|Pc',
  `,\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r),${tail}`,
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`
);
// from In|nPu|nPcr|iOn|Is(i;r)|Pc (after Is↔iOn only, before nPcr↔iOn)
t(
  'Is(i;r) past Pc from In|nPu|nPcr|iOn|Is(i;r)|Pc',
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,i \\On,IsCpo(i;r),r_1 \\Pc r_10,${tail}`,
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,i \\On,r_1 \\Pc r_10,IsCpo(i;r),${tail}`
);
t(
  'then nPcr past iOn with Is(i;r) right of Pc',
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,i \\On,r_1 \\Pc r_10,IsCpo(i;r),${tail}`,
  `,\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r),${tail}`
);
t(
  'then leapfrog Is(i;r) to between nPu and iOn',
  `,\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r),${tail}`,
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`
);
// Try unfolding / fold Is(i;r)?
// Or move iOn left past nPcr from stuck directly? stuck has Is(i;r) between nPcr and iOn
t(
  'iOn left past Is(i;r)|nPcr from stuck',
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,IsCpo(i;r),i \\On,r_1 \\Pc r_10,${tail}`,
  `,\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,IsCpo(i;r),r_1 \\Pc r_10,${tail}`
);
t(
  'iOn left past Is(i;r) only',
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,IsCpo(i;r),i \\On,r_1 \\Pc r_10,${tail}`,
  `,\\In \\Ps i,i \\nPu,r_10 \\nPc r,i \\On,IsCpo(i;r),r_1 \\Pc r_10,${tail}`
);
