import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t(
  'Is past nPcr bare',
  ',r_10 \\nPc r,IsCpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\nPc r,'
);
t(
  'Is past nPcr +Rcpo after',
  ',r_10 \\nPc r,IsCpo(i;r_10),Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\nPc r,Rcpo(i;r_10),'
);
t(
  'Is past nPcr +Pu+Rcpo',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\nPc r,r_10 \\Pu,Rcpo(i;r_10),'
);
t(
  'nPcr past Is (rev)',
  ',IsCpo(i;r_10),r_10 \\nPc r,Rcpo(i;r_10),',
  ',r_10 \\nPc r,IsCpo(i;r_10),Rcpo(i;r_10),'
);
// Before drop Pu: nPcr|Is|Pu|Rcpo|Pc — Is past nPcr?
t(
  'Is past nPcr with Pu Rcpo',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',IsCpo(i;r_10),r_10 \\nPc r,r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,'
);
// Rcpo past Pc first while Pu present: Is|Pu|Rcpo|Pc → Is|Pu|Pc|Rcpo? Pu|Pc?
t(
  'Rcpo past Pc with Pu',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',IsCpo(i;r_10),r_10 \\Pu,r_1 \\Pc r_10,Rcpo(i;r_10),'
);
// Drop Rcpo via null with Is|Pu|Rcpo (r10 Pu matches? No — need i Pu for Rcpo(i))
t(
  'rcpo-null iPu|Rcpo',
  ',i \\Pu,Rcpo(i;r_10),',
  ',i \\Pu,'
);
t(
  'rcpo-null Is|iPu|Rcpo',
  ',IsCpo(i;r_10),i \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),i \\Pu,'
);
t(
  'rcpo-null iPu|Is|Rcpo',
  ',i \\Pu,IsCpo(i;r_10),Rcpo(i;r_10),',
  ',i \\Pu,IsCpo(i;r_10),'
);
t(
  'rcpo-null r10Pu|Rcpo(i) false',
  ',r_10 \\Pu,Rcpo(i;r_10),',
  ',r_10 \\Pu,'
);
// Bubble Is past Pc with nPcr parked RIGHT of whole cluster first
// From nPcr|Is|Rcpo|Pc: move Rcpo past Pc then... can't Is past Pc with nPcr left
// Drop Rcpo, Is past Pc, re-add
t(
  'Is past Pc no Rcpo',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),',
  ',r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),'
);
t(
  'Is past Is(r1) no Rcpo',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),',
  ',r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),'
);
t(
  'Is past Is(r1) with Rcpo after Is10',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r_10),IsCpo(r_1;r),',
  ',r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),'
);
t(
  'Is|Rcpo past Is(r1) stepwise: Is past Is(r1) when Rcpo after Is(r1)?',
  ',IsCpo(i;r_10),IsCpo(r_1;r),Rcpo(i;r_10),',
  ',IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),'
);
