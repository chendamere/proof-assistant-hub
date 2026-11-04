import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t('On past Tm', ',r_10 \\On,&Tm(r_10),', ',&Tm(r_10),r_10 \\On,');
t('Tm past On', ',r_10 \\On,&Tm(r_10),', ',&Tm(r_10),r_10 \\On,'); // same
t('Cpo past On', ',Cpo(r_10),r_10 \\On,', ',r_10 \\On,Cpo(r_10),');
t('On past Cpo', ',Cpo(r_10),r_10 \\On,', ',r_10 \\On,Cpo(r_10),');
t(
  'Pu|Cpo|On|Tm|Rcpo — Tm past Rcpo first?',
  ',r_10 \\Pu,Cpo(r_10),r_10 \\On,&Tm(r_10),Rcpo(r_1;r),',
  ',r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),&Tm(r_10),'
);
t(
  'then On past Rcpo',
  ',r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),&Tm(r_10),',
  ',r_10 \\Pu,Cpo(r_10),Rcpo(r_1;r),r_10 \\On,&Tm(r_10),'
);
t(
  'Cpo past Rcpo with On after Rcpo',
  ',r_10 \\Pu,Cpo(r_10),Rcpo(r_1;r),r_10 \\On,',
  ',r_10 \\Pu,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,'
);
t(
  'from Pu|Cpo|Rcpo drop with nothing after — move On,Tm left of entire Pu',
  ',r_10 \\On,&Tm(r_10),r_10 \\Pu,Cpo(r_10),Rcpo(r_1;r),',
  ',r_10 \\On,&Tm(r_10),r_10 \\Pu,Rcpo(r_1;r),Cpo(r_10),'
);
