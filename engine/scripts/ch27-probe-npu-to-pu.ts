import { just, hypFor, fingerprint as fp, stepsFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t('nPu→Pu', ',i \\nPu,', ',i \\Pu,');
t('nPu→Pu with Is', ',i \\nPu,IsCpo(i;r),', ',i \\Pu,IsCpo(i;r),');
t(
  'transfer nPu along Ps: i nPu|i Ps r1|r1 nPu',
  ',i \\nPu,i \\Ps r_1,',
  ',i \\nPu,i \\Ps r_1,r_1 \\nPu,'
);
t(
  'i nPu|i Ps j → j nPu?',
  ',i \\nPu,i \\Ps r_1,',
  ',r_1 \\nPu,i \\Ps r_1,'
);
t(
  'null-comparison transfer',
  ',i \\nPu,i \\Ps r_1,r_1 \\On,',
  ',i \\nPu,i \\Ps r_1,r_1 \\nPu,'
);
// After unfold: can i nPc pass Is if we first move nPcr past Rcpo via dropping Rcpo?
// Get Pu|Rcpo at end with empty after
const start = stepsFor(81, 'then', 1).map(fp)[132]!;
t(
  'from start: Is past Pu with nPcr moved past Is first (Pu present, left cleared of In nPu Is iOn)',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),',
  ',IsCpo(i;r_10),r_10 \\nPc r,r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),'
);
// Guided path keeping Pu: park In,iOn,Is(i;r),nPu to right WITHOUT past Is —
// move them to between Is and Pc? iOn past Is works!
t(
  'iOn past Is with Pu Rcpo',
  ',i \\On,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),i \\On,r_10 \\Pu,Rcpo(i;r_10),'
);
t(
  'nPu past Is with Pu Rcpo bare left',
  ',i \\nPu,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',IsCpo(i;r_10),i \\nPu,r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,'
);
t(
  'nPu past Is with Pu Rcpo +nPcr left',
  ',r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',r_10 \\nPc r,IsCpo(i;r_10),i \\nPu,r_10 \\Pu,Rcpo(i;r_10),'
);
t(
  'Is(i;r) past Is with Pu',
  ',IsCpo(i;r),IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),IsCpo(i;r),r_10 \\Pu,Rcpo(i;r_10),'
);
t(
  'Is(i;r) past Is with Pu +nPcr left',
  ',r_10 \\nPc r,IsCpo(i;r),IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',r_10 \\nPc r,IsCpo(i;r_10),IsCpo(i;r),r_10 \\Pu,Rcpo(i;r_10),'
);

// THE KEY TEST: after parking ALL left to between Is and Pu or past Rcpo,
// Is past nPcr with Pu still there
t(
  'Is past nPcr empty left Pu Rcpo Pc',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),',
  ',IsCpo(i;r_10),r_10 \\nPc r,r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),'
);
t(
  'then nPcr past Pu',
  ',IsCpo(i;r_10),r_10 \\nPc r,r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\Pu,r_10 \\nPc r,Rcpo(i;r_10),'
);
t(
  'nPcr past Rcpo',
  ',IsCpo(i;r_10),r_10 \\Pu,r_10 \\nPc r,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_10 \\nPc r,'
);
t(
  'nPcr past Pc with Is|Pu|Rcpo|nPcr|Pc?',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,r_10 \\nPc r,'
);
