import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

t('bare r Pu|Rcpo(r1)', ',r \\Pu,Rcpo(r_1;r),', ',r \\Pu,');
t('bare r1 Pu|Rcpo(r1)', ',r_1 \\Pu,Rcpo(r_1;r),', ',r_1 \\Pu,');
t('Is|r Pu|Rcpo', ',IsCpo(r_1;r),r \\Pu,Rcpo(r_1;r),', ',IsCpo(r_1;r),r \\Pu,');
t(
  'Is|r Pu|Rcpo|Cpo',
  ',IsCpo(r_1;r),r \\Pu,Rcpo(r_1;r),Cpo(r),',
  ',IsCpo(r_1;r),r \\Pu,Cpo(r),'
);
t(
  'with Rcpo(i) left',
  ',Rcpo(i;r_10),IsCpo(r_1;r),r \\Pu,Rcpo(r_1;r),',
  ',Rcpo(i;r_10),IsCpo(r_1;r),r \\Pu,'
);
t(
  'with r10 Pu|Rcpo(i) left',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),r \\Pu,Rcpo(r_1;r),',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),r \\Pu,'
);

// First DROP Rcpo(i;r10) so only one Rcpo remains
t(
  'drop Rcpo(i) Is|r10Pu|Rcpo',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\Pu,'
);
t(
  'drop Rcpo(i) via R-i-null r10Pu|Rcpo',
  ',r_10 \\Pu,Rcpo(i;r_10),',
  ',r_10 \\Pu,'
);
t(
  'drop Rcpo(i) via R-i-null iPu|Rcpo(i)',
  ',i \\Pu,Rcpo(i;r_10),',
  ',i \\Pu,'
);

// Soft rcpo-52: Is|Rcpo → ∼ Is — still null. Check theorems.ts again for soft match.
// Maybe need mid-path Rq sim notation in TeX only - checker uses \sim in rightSide

// After soft add r1 nPc r (6a worked!), convert to Ps somehow with Pus
t(
  'add r1 nPc then with r Pu get something',
  ',IsCpo(r_1;r),r_1 \\nPc r,r \\Pu,Rcpo(r_1;r),',
  ',IsCpo(r_1;r),r_1 \\Ps r,r_1 \\nPc r,r \\Pu,Rcpo(r_1;r),'
);
t(
  'nPc→Ps with both Pus',
  ',r_1 \\Pu,r \\Pu,r_1 \\nPc r,',
  ',r_1 \\Pu,r \\Pu,r_1 \\Ps r,'
);
t(
  'nPc→Ps with Pu',
  ',r \\Pu,r_1 \\nPc r,',
  ',r \\Pu,r_1 \\Ps r,'
);

// Soft add r1 nPs, then with Pu convert?
t(
  'soft add nPs mid',
  ',IsCpo(r_1;r),r \\Pu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),',
  ',IsCpo(r_1;r),r_1 \\nPs r,r \\Pu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),'
);
t(
  'nPs + r Pu → transfer Pu to r1?',
  ',r_1 \\nPs r,r \\Pu,',
  ',r_1 \\nPs r,r_1 \\Pu,'
);
t(
  'Ps + r Pu → r1 Pu',
  ',r_1 \\Ps r,r \\Pu,',
  ',r_1 \\Ps r,r_1 \\Pu,'
);

// Soft add nPs, flip to Ps via connectivity?
t('nPs→Ps', ',r_1 \\nPs r,', ',r_1 \\Ps r,');
t('soft nPs + something', ',r_1 \\nPs r,r \\Pu,r_1 \\Pu,', ',r_1 \\Ps r,r \\Pu,r_1 \\Pu,');
