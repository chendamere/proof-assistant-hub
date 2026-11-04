import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t(
  'iOn past Rcpo',
  ',i \\On,Rcpo(i;r_10),',
  ',Rcpo(i;r_10),i \\On,'
);
t(
  'Is past nPcr with iOn after Is before Rcpo',
  ',r_10 \\nPc r,IsCpo(i;r_10),i \\On,Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',IsCpo(i;r_10),r_10 \\nPc r,i \\On,Rcpo(i;r_10),r_1 \\Pc r_10,'
);
t(
  'Is past nPcr with iOn after Rcpo (no — On past Rcpo fail)',
  ',r_10 \\nPc r,IsCpo(i;r_10),Rcpo(i;r_10),i \\On,r_1 \\Pc r_10,',
  ',IsCpo(i;r_10),r_10 \\nPc r,Rcpo(i;r_10),i \\On,r_1 \\Pc r_10,'
);
// Drop Rcpo with Is|iPu|Rcpo, move iOn, re-add
t(
  'null Is|iPu|Rcpo',
  ',IsCpo(i;r_10),i \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),i \\Pu,'
);
t(
  're-add Is|iPu|Rcpo',
  ',IsCpo(i;r_10),i \\Pu,',
  ',IsCpo(i;r_10),i \\Pu,Rcpo(i;r_10),'
);
t(
  're-add Is|r10Pu|Rcpo',
  ',IsCpo(i;r_10),r_10 \\Pu,',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),'
);
// Get i Pu from r10 Pu: need i Ps r10
t(
  'i nPc r10 + ? → Ps',
  ',i \\nPc r_10,r_10 \\Pu,',
  ',i \\Ps r_10,r_10 \\Pu,'
);
t(
  'identical transfer create i Pu from r10',
  ',i \\Ps r_10,r_10 \\Pu,',
  ',i \\Ps r_10,i \\Pu,'
);
// Can we get Ps from hyp In Ps i + something?
t(
  'In Ps i with i nPc?',
  ',\\In \\Ps i,i \\nPc r_10,',
  ',\\In \\Ps i,i \\Ps r_10,'
);
// rcpo-25 fold needs r1 nPu — create how?
t(
  'add r1 nPu soft?',
  ',Cpo(r),r \\On,r_1 \\On,',
  ',Cpo(r),r \\On,r_1 \\On,r_1 \\nPu,'
);
t(
  'Cpo property',
  ',Cpo(r),',
  ',Cpo(r),r \\nPu,'
);
// Without dropping Rcpo: move Pc left using Rcpo↔Pc only, then move Is(r1) left past Rcpo and Is — WITHOUT Is↔Pc
// From: nPcr|Is|Pu|Rcpo|Pc|Is(r1)
// Drop Pu: nPcr|Is|Rcpo|Pc|Is(r1)
// Rcpo past Pc: nPcr|Is|Pc|Rcpo|Is(r1)
// Is(r1) past Rcpo: nPcr|Is|Pc|Is(r1)|Rcpo
// NOW: need Is past Pc with Is(r1) between Pc and Rcpo — earlier null with nPcr left
t(
  'Is past Pc with Is(r1) between, nPcr left, iOn left',
  ',i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',i \\On,r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),Rcpo(i;r_10),'
);
t(
  'same no iOn no nPcr',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),Rcpo(i;r_10),'
);
t(
  'same no iOn WITH nPcr',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),Rcpo(i;r_10),'
);
// CHANGE TeX target 133 to reachable state, then fix 134+
// Reachable: after drop + Rcpo past Pc: nPcr|Is|Pc|Rcpo|Is(r1)|Cpo|On|Rcpo(r1)
// Or with Is(r1) past Rcpo: nPcr|Is|Pc|Is(r1)|Rcpo|Cpo|On|Rcpo(r1)
t(
  'Is(r1) past Rcpo then Cpo?',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),Cpo(r_10),',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r_10),Rcpo(i;r_10),'
);
