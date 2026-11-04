import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t('Pu|Cpo|Os', ',r_10 \\Pu,Cpo(r_10),r_1 \\Os,', ',Cpo(r_10),r_10 \\Pu,r_1 \\Os,');
t('Pu|Cpo|On', ',r_10 \\Pu,Cpo(r_10),r_10 \\On,', ',Cpo(r_10),r_10 \\Pu,r_10 \\On,');
t('Pu|Cpo|Tm', ',r_10 \\Pu,Cpo(r_10),&Tm(r_10),', ',Cpo(r_10),r_10 \\Pu,&Tm(r_10),');
t(
  'Rcpo(r1) past Os',
  ',Cpo(r_10),Rcpo(r_1;r),r_1 \\Os,',
  ',Cpo(r_10),r_1 \\Os,Rcpo(r_1;r),'
);
t(
  'Rcpo(r1) past Os from Pu|Cpo|Rcpo|Os',
  ',r_10 \\Pu,Cpo(r_10),Rcpo(r_1;r),r_1 \\Os,',
  ',r_10 \\Pu,Cpo(r_10),r_1 \\Os,Rcpo(r_1;r),'
);
// Alternative: drop Rcpo(r1) WITHOUT moving Pu past Cpo — move Cpo left first away from between Pu and Rcpo(r1)
t(
  'Cpo past Rcpo(r1)?',
  ',Cpo(r_10),Rcpo(r_1;r),',
  ',Rcpo(r_1;r),Cpo(r_10),'
);
t(
  'Pu|Cpo|Rcpo drop with Cpo between — no',
  ',r_10 \\Pu,Cpo(r_10),Rcpo(r_1;r),',
  ',r_10 \\Pu,Cpo(r_10),'
);
// Move Cpo left past Is(r1) past Pc before Pu gets to Cpo — then Pu|Rcpo(r1) directly
t(
  'from Is(r1)|Pu|Cpo|Rcpo: Cpo left past Pu',
  ',IsCpo(r_1;r),r_10 \\Pu,Cpo(r_10),Rcpo(r_1;r),',
  ',IsCpo(r_1;r),Cpo(r_10),r_10 \\Pu,Rcpo(r_1;r),'
);
