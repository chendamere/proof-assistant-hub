import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
const tail = 'Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';

// After Is(i;r) past Is|Pc: Is|Pc|Is(i;r)|nPu|In|iOn|Is(r1)|Rcpo
t(
  'Is past Pc|Is(r1) with Is(i;r)|nPu|In|iOn between',
  `,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r),i \\nPu,\\In \\Ps i,i \\On,IsCpo(r_1;r),Rcpo(i;r_10),${tail}`,
  `,r_1 \\Pc r_10,IsCpo(i;r),i \\nPu,\\In \\Ps i,i \\On,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),${tail}`
);
t(
  'Is past Pc only then past junk later',
  `,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r),i \\nPu,\\In \\Ps i,i \\On,IsCpo(r_1;r),Rcpo(i;r_10),${tail}`,
  `,r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(i;r),i \\nPu,\\In \\Ps i,i \\On,IsCpo(r_1;r),Rcpo(i;r_10),${tail}`
);
// Clear between Pc and Is(r1)
t(
  'Is(i;r) past nPu',
  `,r_1 \\Pc r_10,IsCpo(i;r),i \\nPu,\\In \\Ps i,i \\On,IsCpo(r_1;r),Rcpo(i;r_10),`,
  `,r_1 \\Pc r_10,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,IsCpo(r_1;r),Rcpo(i;r_10),`
);
t(
  'Is(i;r) past Is(r1) from Pc|Is(i;r)|nPu|In|iOn|Is(r1)',
  `,r_1 \\Pc r_10,IsCpo(i;r),i \\nPu,\\In \\Ps i,i \\On,IsCpo(r_1;r),Rcpo(i;r_10),`,
  `,r_1 \\Pc r_10,i \\nPu,\\In \\Ps i,i \\On,IsCpo(r_1;r),IsCpo(i;r),Rcpo(i;r_10),`
);
t(
  'nPu past In|iOn|Is(r1)',
  `,r_1 \\Pc r_10,i \\nPu,\\In \\Ps i,i \\On,IsCpo(r_1;r),Rcpo(i;r_10),`,
  `,r_1 \\Pc r_10,\\In \\Ps i,i \\On,IsCpo(r_1;r),i \\nPu,Rcpo(i;r_10),`
);
t(
  'from Is|Pc|Is(r1) empty between: Is past Pc|Is(r1)',
  `,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),${tail}`,
  `,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),${tail}`
);
// Chain verify: after a, swap nPcr nPu, nPcr past Is, nPcr past Pc
t(
  'a then swap nPcr nPu',
  `,IsCpo(i;r),r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,`,
  `,IsCpo(i;r),i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,`
);
t(
  'nPcr↔Is after swap',
  `,IsCpo(i;r),i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,`,
  `,IsCpo(i;r),i \\nPu,IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,`
);
t(
  'nPcr past Pc',
  `,IsCpo(i;r),i \\nPu,IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),`,
  `,IsCpo(i;r),i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(r_1;r),Rcpo(i;r_10),`
);
t(
  'nPu↔Is',
  `,IsCpo(i;r),i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,r_10 \\nPc r,`,
  `,IsCpo(i;r),IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,r_10 \\nPc r,`
);
t(
  'nPu past Pc',
  `,IsCpo(i;r),IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(r_1;r),Rcpo(i;r_10),`,
  `,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,i \\nPu,r_10 \\nPc r,IsCpo(r_1;r),Rcpo(i;r_10),`
);
t(
  'Is(i;r) past Is|Pc',
  `,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,i \\nPu,r_10 \\nPc r,IsCpo(r_1;r),Rcpo(i;r_10),`,
  `,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r),i \\nPu,r_10 \\nPc r,IsCpo(r_1;r),Rcpo(i;r_10),`
);
// Alternate shorter: h nPu past Is(i;r)|Is|Pc when nPu alone at left of Is(i;r)
// From nPcr|nPu|Is(i;r)|Is|Pc: first g-style get nPcr out
t(
  'g nPcr past Is(i;r)|Is|Pc — but nPu between nPcr and Is(i;r). First remove nPu via h after moving nPcr right of nPu? ',
  `,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,`,
  `,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,i \\nPu,`
);
// After a: Is(i;r)|nPcr|nPu|Is|Pc — can we h-style nPcr past Is(i;r) wait nPcr is right of Is(i;r)
// nPcr past nPu then nPcr past Is|Pc from Is(i;r)|nPu|nPcr|Is|Pc — f was null for nPcr past Is(i;r)|Is|Pc with nPu left of nPcr
// g works: nPcr|Is(i;r)|Is|Pc — so need nPu out of nPcr-Is(i;r) gap differently

// Try: from nPcr|nPu|Is(i;r)|Is|Pc, use h after swapping to nPu|nPcr|Is(i;r)|Is|Pc then... nPcr not removable by g with nPu left.
// a-path is cleaner.

// After Is|Pc|Is(i;r)|nPu|nPcr|In|iOn|Is(r1): move blockers past Is(r1) then Is past Pc|Is(r1)
t(
  'Is(i;r) past nPu|nPcr|In|iOn|Is(r1)',
  `,r_1 \\Pc r_10,IsCpo(i;r),i \\nPu,r_10 \\nPc r,\\In \\Ps i,i \\On,IsCpo(r_1;r),Rcpo(i;r_10),`,
  `,r_1 \\Pc r_10,i \\nPu,r_10 \\nPc r,\\In \\Ps i,i \\On,IsCpo(r_1;r),IsCpo(i;r),Rcpo(i;r_10),`
);
t(
  'Is past Pc|Is(r1) with only nPu|nPcr|In|iOn between — still blocked?',
  `,IsCpo(i;r_10),r_1 \\Pc r_10,i \\nPu,r_10 \\nPc r,\\In \\Ps i,i \\On,IsCpo(r_1;r),Rcpo(i;r_10),`,
  `,r_1 \\Pc r_10,i \\nPu,r_10 \\nPc r,\\In \\Ps i,i \\On,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),`
);
