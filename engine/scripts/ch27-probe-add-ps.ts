import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

// From thm81 base failure log — adding r1 Ps r10
t(
  'add Ps with r1 Pu|r10 Pu|Pc',
  ',r_1 \\Pc r_10,r_1 \\Pu,r_10 \\Pu,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,',
  ',r_1 \\Pc r_10,r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,'
);
t(
  'add Ps bare Pc|r1Pu|r10Pu',
  ',r_1 \\Pc r_10,r_1 \\Pu,r_10 \\Pu,',
  ',r_1 \\Pc r_10,r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,'
);
t(
  'add Ps Pc|r10Pu only',
  ',r_1 \\Pc r_10,r_10 \\Pu,',
  ',r_1 \\Pc r_10,r_10 \\Pu,r_1 \\Ps r_10,'
);
t(
  'add Ps with only r1 Pu',
  ',r_1 \\Pc r_10,r_1 \\Pu,',
  ',r_1 \\Pc r_10,r_1 \\Pu,r_1 \\Ps r_10,'
);

// We have r10 Pu and r1 Pc. Need r1 Pu first.
// Get r1 Pu: transfer from r10 Pu needs Ps already — chicken and egg.
// Or unfold Is(r1) → nPc|r Pu — that's r Pu not r1 Pu!
t(
  'unfold Is(r1) gives r Pu',
  ',IsCpo(r_1;r),',
  ',r_1 \\nPc r,r \\Pu,'
);
t(
  'rcpo-39 style Is|nPc|Pu|Rcpo for r1?',
  ',IsCpo(r_1;r),r_1 \\nPc r,r \\Pu,Rcpo(r_1;r),',
  ',IsCpo(r_1;r),Rcpo(r_1;r),'
);

// Can we get r1 Pu from r Pu via r1 Ps r? 
t(
  'r Pu → r1 Pu with r1 Ps r',
  ',r_1 \\Ps r,r \\Pu,',
  ',r_1 \\Ps r,r_1 \\Pu,'
);

// From our L: we have Is(i;r10)|r10 Pu|Rcpo(i;r10). 
// Bubble r10 Pu to Is(r1)|Rcpo(r1) for rcpo-3? indices must match Is first arg with Pu? 
// rcpo-3 is about r10 in IsCpo(i;r10) context typically.

// Check rcpo-3 statement
t(
  'rcpo-3 classic Is(i;r10)|Pu|Rcpo(i;r10)',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),Rcpo(i;r_10),'
);
t(
  'rcpo-3 add',
  ',IsCpo(i;r_10),Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),'
);

// Maybe use r10 nPc which we have + r10 Pu to create things
t(
  'nPcr|Pu near Cpo for property?',
  ',r_10 \\nPc r,r_10 \\Pu,Cpo(r_10),r_10 \\On,',
  ',r_10 \\nPc r,r_10 \\nPu,r_10 \\Pu,Cpo(r_10),r_10 \\On,'
);

// Look at next-order-induction for Ps from Pn/In
t(
  'In Pn → In Ps already have. i Ps r1 from hyp In Pn?',
  ',\\In \\Pn i,IsCpo(i;r),IsCpo(r_1;r),',
  ',\\In \\Pn i,i \\Ps r_1,IsCpo(i;r),IsCpo(r_1;r),'
);
t(
  'In Ps i → can make i Ps r1?',
  ',\\In \\Ps i,IsCpo(i;r),IsCpo(r_1;r),r_1 \\Pc r_10,',
  ',\\In \\Ps i,i \\Ps r_1,IsCpo(i;r),IsCpo(r_1;r),r_1 \\Pc r_10,'
);
