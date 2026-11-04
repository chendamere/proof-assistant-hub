import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t('Pu past Cpo bare', ',r_10 \\Pu,Cpo(r_10),', ',Cpo(r_10),r_10 \\Pu,');
t('Cpo past Pu bare', ',Cpo(r_10),r_10 \\Pu,', ',r_10 \\Pu,Cpo(r_10),');
t(
  'Pu past Cpo with On after',
  ',r_10 \\Pu,Cpo(r_10),r_10 \\On,',
  ',Cpo(r_10),r_10 \\Pu,r_10 \\On,'
);
t(
  'Is|Pu|Cpo',
  ',IsCpo(i;r_10),r_10 \\Pu,Cpo(r_10),',
  ',IsCpo(i;r_10),Cpo(r_10),r_10 \\Pu,'
);
t(
  'with Rcpo left',
  ',Rcpo(i;r_10),IsCpo(i;r_10),r_10 \\Pu,Cpo(r_10),',
  ',Rcpo(i;r_10),IsCpo(i;r_10),Cpo(r_10),r_10 \\Pu,'
);
// Move Cpo left past Is with nPu after Is before Cpo
t(
  'Rcpo|nPu|Is|Cpo',
  ',Rcpo(i;r_10),i \\nPu,IsCpo(i;r_10),Cpo(r_10),',
  ',Rcpo(i;r_10),i \\nPu,Cpo(r_10),IsCpo(i;r_10),'
);
// Fold Cpo(r10)|r10 On into Rcpo via expanding Rcpo(r1) reverse then fold with r10?
// Or drop Cpo using function-cpo null?
t('drop Cpo with On', ',Cpo(r_10),r_10 \\On,', ',');
t('Cpo|On null', ',Cpo(r_10),r_10 \\On,', ',r_10 \\On,');
t(
  'rcpo-25 expand Rcpo(r1) to get r1 On then?',
  ',Rcpo(r_1;r),',
  ',r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),'
);
t(
  'rcpo-25 expand simpler',
  ',Rcpo(r_1;r),',
  ',Cpo(r),r \\On,r_1 \\On,'
);
