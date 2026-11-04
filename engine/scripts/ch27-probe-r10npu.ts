import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
// How was r10 nPu added in then0?
t(
  'add r10 nPu next to Cpo10 On',
  ',Cpo(r_10),r_10 \\On,',
  ',Cpo(r_10),r_10 \\nPu,r_10 \\On,'
);
t(
  'thm-Cpo soft',
  ',Cpo(r_10),',
  ',\\sim,r_10 \\nPu,'
);
t(
  'Cpo property hard?',
  ',Cpo(r_10),',
  ',Cpo(r_10),r_10 \\nPu,'
);
// For r1: add r1 nPu next to Cpo(r)|rOn|Rcpo
t(
  'add r1 nPu before Cpo',
  ',IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),',
  ',IsCpo(r_1;r),r_1 \\nPu,Cpo(r),r \\On,Rcpo(r_1;r),'
);
t(
  'undup r1 On somehow to nPu',
  ',r_1 \\On,',
  ',r_1 \\nPu,r_1 \\On,'
);
// identical: r1 Ps r10 with r10 nPu → r1 nPu?
t(
  'transfer nPu r10 to r1',
  ',r_1 \\Ps r_10,r_10 \\nPu,',
  ',r_1 \\Ps r_10,r_1 \\nPu,'
);
// We have r1 Pc r10 — get Ps from Pc?
t(
  'Pc to Ps',
  ',r_1 \\Pc r_10,',
  ',r_1 \\Ps r_10,'
);
t(
  'Pc with nPc chain',
  ',r_1 \\Pc r_10,r_10 \\nPc r,',
  ',r_1 \\Ps r_10,r_10 \\nPc r,'
);
