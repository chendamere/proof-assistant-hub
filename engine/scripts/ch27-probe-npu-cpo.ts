import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

t('bare Is +nPu', ',IsCpo(r_1;r),', ',IsCpo(r_1;r),r_1 \\nPu,');
t('bare Is +r nPu', ',IsCpo(r_1;r),', ',IsCpo(r_1;r),r \\nPu,');
t('Cpo +r nPu', ',Cpo(r),', ',Cpo(r),r \\nPu,');
t('Cpo replace with nPu', ',Cpo(r),', ',r \\nPu,');
t('Cpo|rOn +r nPu', ',Cpo(r),r \\On,', ',Cpo(r),r \\nPu,r \\On,');
t(
  'Cpo|rOn +r nPu in L fragment',
  ',IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,',
  ',IsCpo(r_1;r),Cpo(r),r \\nPu,r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,'
);
t(
  'Cpo(r10)+r10 nPu in L',
  ',Cpo(r_10),r_10 \\On,r_1 \\On,',
  ',Cpo(r_10),r_10 \\nPu,r_10 \\On,r_1 \\On,'
);
t(
  'transfer r10 nPu → r1 nPu with r1 Ps r10',
  ',r_1 \\Ps r_10,r_10 \\nPu,',
  ',r_1 \\Ps r_10,r_1 \\nPu,'
);
t(
  'fold with r nPu wrong index',
  ',r \\nPu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),',
  ',r \\nPu,Rcpo(r_1;r),'
);

// Pc→Ps needs both Pus. Get r1 Pu via thm-R-i-result, r10 Pu exists
t(
  'add r1 Pu via R-i-result with left context',
  ',r_1 \\Pc r_10,IsCpo(r_1;r),',
  ',r_1 \\Pc r_10,IsCpo(r_1;r),r_1 \\Pu,'
);
t(
  'add r1 Pu bare Is',
  ',IsCpo(r_1;r),',
  ',IsCpo(r_1;r),r_1 \\Pu,'
);
t(
  'add r1 Pu Is at end with left',
  ',r_10 \\Pu,r_1 \\Pc r_10,IsCpo(r_1;r),',
  ',r_10 \\Pu,r_1 \\Pc r_10,IsCpo(r_1;r),r_1 \\Pu,'
);
t(
  'Pc→Ps after both Pus',
  ',r_1 \\Pu,r_10 \\Pu,r_1 \\Pc r_10,IsCpo(r_1;r),',
  ',r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,IsCpo(r_1;r),'
);
t(
  'then r10 nPu from Cpo10, transfer to r1',
  ',r_1 \\Ps r_10,Cpo(r_10),r_10 \\On,',
  ',r_1 \\Ps r_10,Cpo(r_10),r_10 \\nPu,r_10 \\On,'
);
t(
  'transfer',
  ',r_1 \\Ps r_10,Cpo(r_10),r_10 \\nPu,r_10 \\On,r_1 \\On,Rcpo(r_1;r),',
  ',r_1 \\Ps r_10,Cpo(r_10),r_1 \\nPu,r_10 \\On,r_1 \\On,Rcpo(r_1;r),'
);
