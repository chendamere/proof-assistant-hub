import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

// After unfold Is(r1): r1 nPc r, r Pu
t(
  'nPc → Ps same r?',
  ',r_1 \\nPc r,r \\Pu,',
  ',r_1 \\Ps r,r \\Pu,'
);
t(
  'nPc → Ps keep nPc',
  ',r_1 \\nPc r,r \\Pu,',
  ',r_1 \\Ps r,r_1 \\nPc r,r \\Pu,'
);
t(
  'with both Pu: r1 Pu and r Pu for Pc→Ps style on nPc?',
  ',r_1 \\Pu,r \\Pu,r_1 \\nPc r,',
  ',r_1 \\Pu,r \\Pu,r_1 \\Ps r,'
);
t(
  'connectivity-196 on nPc',
  ',r_1 \\Pu,r \\Pu,r_1 \\nPc r,',
  ',r_1 \\Pu,r \\Pu,r_1 \\Ps r,'
);

// soft Is → i Ps r 
t(
  'soft Is(r1) → r1 Ps r',
  ',IsCpo(r_1;r),',
  ',IsCpo(r_1;r),r_1 \\Ps r,'
);
t(
  'soft Is → r1 nPs r from line 11',
  ',IsCpo(r_1;r),',
  ',r_1 \\nPs r,'
);

// Hard: Is(j;r), i Ps j → Is(i) from line 21 - reverse?
t(
  'reverse Is transfer',
  ',r_1 \\Ps i,IsCpo(i;r),',
  ',r_1 \\Ps i,IsCpo(r_1;r),'
);

// From In Ps i: can we get i Ps r1 if r1 is 'identical' via Pc chain?
t(
  'long shot Pc chain Ps',
  ',\\In \\Ps i,i \\nPu,r_1 \\Pc r_10,r_10 \\Pu,IsCpo(r_1;r),',
  ',\\In \\Ps i,i \\Ps r_1,i \\nPu,r_1 \\Pc r_10,r_10 \\Pu,IsCpo(r_1;r),'
);

// Use dup r10 Pu + create r1 Pu via soft sim then Pc→Ps — if sim forbidden, skip
// Try matchesDerived for adding r1 Pu
t(
  'derived add r1 Pu',
  ',IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\On,',
  ',IsCpo(r_1;r),r_1 \\Pu,Rcpo(r_1;r),r_1 \\On,'
);

// rcpo-39: Is|j nPc|j Pu|Rcpo — for creating?
t(
  'rcpo-39 fold',
  ',IsCpo(r_1;r),r_1 \\nPc r,r \\Pu,Rcpo(r_1;r),',
  ',IsCpo(r_1;r),Rcpo(r_1;r),'
);
t(
  'rcpo-39 with r1 Pu',
  ',IsCpo(r_1;r),r_1 \\nPc r,r_1 \\Pu,Rcpo(r_1;r),',
  ',IsCpo(r_1;r),Rcpo(r_1;r),'
);
