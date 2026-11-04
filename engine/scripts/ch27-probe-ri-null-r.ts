import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t('r10 Pu | Rcpo(r1)', ',r_10 \\Pu,Rcpo(r_1;r),', ',r_10 \\Pu,');
t('r Pu | Rcpo(r1)', ',r \\Pu,Rcpo(r_1;r),', ',r \\Pu,');
t('r1 Pu | Rcpo(r1)', ',r_1 \\Pu,Rcpo(r_1;r),', ',r_1 \\Pu,');
t(
  'r10 Pu | Rcpo(r1) | Is(r1)',
  ',r_10 \\Pu,Rcpo(r_1;r),IsCpo(r_1;r),',
  ',r_10 \\Pu,IsCpo(r_1;r),'
);
t(
  'r Pu | Rcpo(r1) | Is(r1)',
  ',r \\Pu,Rcpo(r_1;r),IsCpo(r_1;r),',
  ',r \\Pu,IsCpo(r_1;r),'
);
// Keep r10 Pu from original instead of unfolding for r Pu
t(
  're-add r10 Pu after Is past Rcpo via rcpo-3',
  ',Rcpo(i;r_10),IsCpo(i;r_10),',
  ',Rcpo(i;r_10),IsCpo(i;r_10),r_10 \\Pu,'
);
