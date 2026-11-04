import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

const P =
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,';
const S = ',r_1 \\Os,&Tm(r_10),';

// Move Rcpo(r1) to end (past Cpo10|r10On|r1On|Os|Tm)
t(
  'Rcpo past Cpo10',
  P + 'IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On' + S,
  P + 'IsCpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),Rcpo(r_1;r),r_10 \\On,r_1 \\On' + S
);
t(
  'Rcpo past Cpo10|r10On|r1On',
  P + 'IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On' + S,
  P + 'IsCpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,Rcpo(r_1;r)' + S
);
t(
  'Rcpo past everything to absolute end',
  P + 'IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On' + S,
  P + 'IsCpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S + 'Rcpo(r_1;r),'
);
t(
  'Rcpo past Os Tm',
  P + 'IsCpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,Rcpo(r_1;r)' + S,
  P + 'IsCpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S + 'Rcpo(r_1;r),'
);

// After Rcpo at end (before Os): add Pu
t(
  'add Pu Rcpo before Os',
  P + 'IsCpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,Rcpo(r_1;r)' + S,
  P + 'IsCpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,Rcpo(r_1;r),r_1 \\Pu' + S
);
t(
  'add Pu before Rcpo at near-end',
  P + 'IsCpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,Rcpo(r_1;r)' + S,
  P + 'IsCpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Pu,Rcpo(r_1;r)' + S
);
t(
  'add Pu Rcpo absolute end',
  P + 'IsCpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S + 'Rcpo(r_1;r),',
  P + 'IsCpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S + 'Rcpo(r_1;r),r_1 \\Pu,'
);

// soft-3 add r Pu mid works — then soft nPs mid works — get Ps how?
// unduplicate: soft add r1 Ps somehow?
t('soft add Ps from Is', ',IsCpo(r_1;r),', ',IsCpo(r_1;r),r_1 \\Ps r,');
t('soft add Ps mid', 
  P + 'IsCpo(r_1;r),r \\Pu,Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On' + S,
  P + 'IsCpo(r_1;r),r_1 \\Ps r,r \\Pu,Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On' + S
);

// Use soft nPs then null-comparison flip with On?
t('nPs flip with On', ',r_1 \\nPs r,r \\On,r_1 \\On,', ',r_1 \\Ps r,r \\On,r_1 \\On,');
t('nPs flip with Pu', ',r_1 \\nPs r,r \\Pu,', ',r_1 \\Ps r,r \\Pu,');

// identical-81 for nPu transfer needs Ps. What about soft add both r1 Pu from R-i on isolated?

// Try: park Is PAST Rcpo so Rcpo is left of Is, then R-i-result on Rcpo with Is after
t(
  'park Is past Rcpo then +Pu',
  P + 'Rcpo(r_1;r),IsCpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S,
  P + 'Rcpo(r_1;r),r_1 \\Pu,IsCpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S
);
t(
  'Rcpo alone then +Pu (only Rcpo and Tm)',
  ',Rcpo(r_1;r),&Tm(r_10),',
  ',Rcpo(r_1;r),r_1 \\Pu,&Tm(r_10),'
);
t(
  'Rcpo alone absolute',
  ',Rcpo(r_1;r),',
  ',Rcpo(r_1;r),r_1 \\Pu,'
);
t(
  'Rcpo with left junk',
  ',Cpo(r_10),Rcpo(r_1;r),',
  ',Cpo(r_10),Rcpo(r_1;r),r_1 \\Pu,'
);
t(
  'Rcpo with right junk',
  ',Rcpo(r_1;r),Cpo(r_10),',
  ',Rcpo(r_1;r),r_1 \\Pu,Cpo(r_10),'
);
