import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

t(
  'create Ps from two Is',
  ',IsCpo(i;r),IsCpo(r_1;r),',
  ',i \\Ps r_1,IsCpo(i;r),IsCpo(r_1;r),'
);
t(
  'create Ps from Is+Pc',
  ',IsCpo(i;r),IsCpo(r_1;r),r_1 \\Pc r_10,',
  ',i \\Ps r_1,IsCpo(i;r),IsCpo(r_1;r),r_1 \\Pc r_10,'
);
t(
  'undup i nPu',
  ',i \\nPu,',
  ',i \\nPu,i \\nPu,'
);
t(
  'nPu undup reverse',
  ',i \\nPu,i \\nPu,',
  ',i \\nPu,'
);

// After hyp to Rcpo(i;r): fold partial?
t(
  'fold Cpo|rOn|iOn with i nPu|Rcpo(i) — leave r1On|Rcpo(r1)',
  ',i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\On,',
  ',i \\nPu,Rcpo(i;r),Rcpo(r_1;r),r_1 \\On,'
);
t(
  'fold when r1On between',
  ',i \\nPu,Cpo(r),r \\On,r_1 \\On,i \\On,Rcpo(i;r),',
  ',i \\nPu,Rcpo(i;r),'
);
t(
  'fold Cpo|rOn|r1On with i nPu — wrong On',
  ',i \\nPu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),',
  ',i \\nPu,Rcpo(r_1;r),'
);

// soft sim add r Pu then transfer to r1 Pu with r1 Ps r — still need Ps
// Try soft line 13: Is ↔ r Pu  
t(
  'soft Is → r Pu',
  ',IsCpo(r_1;r),',
  ',IsCpo(r_1;r),r \\Pu,'
);
t(
  'soft Is → r1 nPs r line 11',
  ',IsCpo(r_1;r),',
  ',r_1 \\nPs r,'
);
