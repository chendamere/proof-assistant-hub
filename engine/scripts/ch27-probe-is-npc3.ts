import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
const L =
  ',\\In \\Psi,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),Rcpo(i;r_10),r_1 \\Pc r_10,';
const R =
  ',\\In \\Psi,i \\nPu,IsCpo(i;r),i \\On,IsCpo(i;r_10),r_10 \\nPc r,Rcpo(i;r_10),r_1 \\Pc r_10,';
t('full', L, R);
t(
  'no In',
  ',i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',i \\nPu,IsCpo(i;r),i \\On,IsCpo(i;r_10),r_10 \\nPc r,Rcpo(i;r_10),r_1 \\Pc r_10,'
);
t(
  'no nPu',
  ',\\In \\Psi,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',\\In \\Psi,IsCpo(i;r),i \\On,IsCpo(i;r_10),r_10 \\nPc r,Rcpo(i;r_10),r_1 \\Pc r_10,'
);
t(
  'no Is(i;r)',
  ',\\In \\Psi,i \\nPu,i \\On,r_10 \\nPc r,IsCpo(i;r_10),Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',\\In \\Psi,i \\nPu,i \\On,IsCpo(i;r_10),r_10 \\nPc r,Rcpo(i;r_10),r_1 \\Pc r_10,'
);
t(
  'no iOn',
  ',\\In \\Psi,i \\nPu,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',\\In \\Psi,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),r_10 \\nPc r,Rcpo(i;r_10),r_1 \\Pc r_10,'
);
t(
  'only iOn',
  ',i \\On,r_10 \\nPc r,IsCpo(i;r_10),Rcpo(i;r_10),',
  ',i \\On,IsCpo(i;r_10),r_10 \\nPc r,Rcpo(i;r_10),'
);
t(
  'only Is(i;r)',
  ',IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),Rcpo(i;r_10),',
  ',IsCpo(i;r),IsCpo(i;r_10),r_10 \\nPc r,Rcpo(i;r_10),'
);
t(
  'only nPu',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),Rcpo(i;r_10),',
  ',i \\nPu,IsCpo(i;r_10),r_10 \\nPc r,Rcpo(i;r_10),'
);
t(
  'Is(i;r)+iOn',
  ',IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),Rcpo(i;r_10),',
  ',IsCpo(i;r),i \\On,IsCpo(i;r_10),r_10 \\nPc r,Rcpo(i;r_10),'
);
// Alternative path: Pc left past Rcpo then past Is — use rev swaps from right
t(
  'Pc past Rcpo (rev of Rcpo past Pc)',
  ',IsCpo(i;r_10),Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),'
);
// After Is|Pc|Rcpo|Is(r1): move Is(r1) left past Rcpo then Is10?
t(
  'Is(r1) past Rcpo',
  ',IsCpo(i;r_10),Rcpo(i;r_10),IsCpo(r_1;r),',
  ',IsCpo(i;r_10),IsCpo(r_1;r),Rcpo(i;r_10),'
);
t(
  'Is(r1) past Is10 with Rcpo after Is(r1)',
  ',IsCpo(i;r_10),IsCpo(r_1;r),Rcpo(i;r_10),',
  ',IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),'
);
// Desired: from Is|Rcpo|Pc|Is(r1) get Pc|Is(r1)|Is|Rcpo
// Path A: Rcpo↔Pc → Is|Pc|Rcpo|Is(r1); Is(r1) past Rcpo → Is|Pc|Is(r1)|Rcpo;
//         Is(r1) past Pc → Is|Is(r1)|Pc|Rcpo? wrong
// Path B: Is(r1) past Rcpo first on Is|Rcpo|Pc|Is(r1) — Is(r1) not adjacent to Rcpo
// Path C: Pc past Is(r1) left? they're already Pc|Is(r1)
// After drop: Is|Rcpo|Pc|Is(r1) → move Pc left: need Pc past Rcpo (= Rcpo past Pc) → Is|Pc|Rcpo|Is(r1)
// Then Pc past Is10 — that's Is↔Pc with nPcr left — blocked
// UNLESS: first get Is(r1) between: Is|Pc|Is(r1)|Rcpo then somehow

t(
  'Is(r1) past Rcpo after Is|Pc|Rcpo|Is(r1)',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),IsCpo(r_1;r),',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),'
);
t(
  'then Is|Pc|Is(r1)|Rcpo — Is past Pc?',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),Rcpo(i;r_10),'
);
t(
  'Is|Pc|Is(r1)|Rcpo Is past Pc bare no nPcr',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),Rcpo(i;r_10),'
);
t(
  'Pc|Is(r1)|Is|Rcpo from Is|Pc|Is(r1)|Rcpo via Is past Pc then Is past Is(r1)',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),Rcpo(i;r_10),',
  ',r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),'
);
