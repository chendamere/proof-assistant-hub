import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t(
  'Is(i;r) past nPcr bare',
  ',IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),',
  ',r_10 \\nPc r,IsCpo(i;r),IsCpo(i;r_10),'
);
t(
  'Is(i;r) past nPcr +nPu left',
  ',i \\nPu,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r),IsCpo(i;r_10),'
);
t(
  'Is(i;r) past nPcr +iOn left',
  ',i \\On,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),',
  ',i \\On,r_10 \\nPc r,IsCpo(i;r),IsCpo(i;r_10),'
);
t(
  'Is(i;r) past nPcr +nPu after nPcr',
  ',IsCpo(i;r),r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),',
  ',r_10 \\nPc r,IsCpo(i;r),i \\nPu,IsCpo(i;r_10),'
);
t(
  'Is(i;r) past nPcr full right Pc Is(r1) In Rcpo',
  ',IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),\\In \\Ps i,Rcpo(i;r_10),',
  ',r_10 \\nPc r,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),\\In \\Ps i,Rcpo(i;r_10),'
);
// Unfold Is(i;r) to clear it as Is, park pieces, then Is past nPcr?
t(
  'unfold Is(i;r)',
  ',IsCpo(i;r),',
  ',i \\nPc r,r \\Pu,'
);
// After unfold from nPu|Is(i;r)|iOn|nPcr|Is → nPu|i nPc|r Pu|iOn|nPcr|Is
// fold later

// Drop Rcpo via parking Pu|Rcpo at bare end, then Is past Pc without Rcpo — still need clear left
// Try: get i Pu from somewhere for thm-Rcpo-null with less restrictive context

// rcpo-39 / add path for i Pu with Is(i;r10)|Rcpo(i;r10)?
t(
  'add iPu rPu from Is Rcpo soft? forbidden',
  ',IsCpo(i;r_10),Rcpo(i;r_10),',
  ',IsCpo(i;r_10),Rcpo(i;r_10),i \\Pu,r_10 \\Pu,'
);
t(
  'add iPu via In Pn',
  ',\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r_10),',
  ',\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r_10),i \\Pu,r_10 \\Pu,'
);

// With r10 Pu kept: park everything after Pu|Rcpo to the LEFT of Pu, leaving Pu|Rcpo at end
t(
  'Is past Pu with ONLY In left cleared — nPcr moved first',
  // if nPcr past Is first when left cleared of nPu/Is(i;r)/iOn
  ',r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\nPc r,r_10 \\Pu,Rcpo(i;r_10),'
);

// Key: clear iOn, Is(i;r), nPu to RIGHT of Is BEFORE attempting nPcr past Is
// From seeded: In|nPu|Is(i;r)|iOn|nPcr|Is|Pc|Is(r1)|Rcpo
// Move iOn past nPcr then past Is (without past Pc yet) — iOn between Is and Pc
t(
  'iOn between Is and Pc, then nPcr past Is?',
  ',i \\nPu,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',i \\nPu,IsCpo(i;r),IsCpo(i;r_10),r_10 \\nPc r,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),'
);
