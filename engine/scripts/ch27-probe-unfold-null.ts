import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t(
  'unfold Is|Pu|Rcpo',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',i \\nPc r_10,r_10 \\Pu,r_10 \\Pu,Rcpo(i;r_10),'
);
t(
  'unfold replaces Is — only one Pu from def',
  ',IsCpo(i;r_10),Rcpo(i;r_10),',
  ',i \\nPc r_10,r_10 \\Pu,Rcpo(i;r_10),'
);
t(
  'then R-i-null drop',
  ',i \\nPc r_10,r_10 \\Pu,Rcpo(i;r_10),',
  ',i \\nPc r_10,r_10 \\Pu,'
);
t(
  're-add',
  ',i \\nPc r_10,r_10 \\Pu,',
  ',i \\nPc r_10,r_10 \\Pu,Rcpo(i;r_10),'
);
t(
  'fold back',
  ',i \\nPc r_10,r_10 \\Pu,',
  ',IsCpo(i;r_10),'
);
t(
  'Is past Rcpo bare',
  ',IsCpo(i;r_10),Rcpo(i;r_10),',
  ',Rcpo(i;r_10),IsCpo(i;r_10),'
);
t(
  'Is past Rcpo with Pu between — no',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',Rcpo(i;r_10),IsCpo(i;r_10),r_10 \\Pu,'
);
t(
  'Pu past Rcpo',
  ',r_10 \\Pu,Rcpo(i;r_10),',
  ',Rcpo(i;r_10),r_10 \\Pu,'
);
t(
  'Rcpo past Pu',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,'
);
// After Is|Rcpo (drop Pu), Is past Rcpo, then add Pu between Rcpo and Is for null?
t(
  'add Pu via rcpo-3 on Rcpo|Is?',
  ',Rcpo(i;r_10),IsCpo(i;r_10),',
  ',Rcpo(i;r_10),r_10 \\Pu,IsCpo(i;r_10),'
);
t(
  'add Pu Is|Rcpo order after swap back',
  ',Rcpo(i;r_10),IsCpo(i;r_10),',
  ',IsCpo(i;r_10),Rcpo(i;r_10),'
);
t(
  'rcpo-3 add on Is|Rcpo',
  ',IsCpo(i;r_10),Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),'
);
// Get i Pu: unfold Is(i;r) → i nPc r, r Pu!
t(
  'unfold Is(i;r)',
  ',IsCpo(i;r),',
  ',i \\nPc r,r \\Pu,'
);
t(
  'then have i... wait r Pu not i Pu',
  ',i \\nPc r,r \\Pu,',
  ',i \\Pu,r \\Pu,'
);
// Transfer r Pu to i Pu need i Ps r
t(
  'i Ps r from?',
  ',i \\nPc r,r \\Pu,',
  ',i \\Ps r,r \\Pu,'
);
