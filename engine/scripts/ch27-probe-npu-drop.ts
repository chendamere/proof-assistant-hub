import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

// When can we drop r1 nPu mid?
t('bare', ',IsCpo(r_1;r),r_1 \\nPu,', ',IsCpo(r_1;r),');
t('left only', ',r_1 \\Pc r_10,IsCpo(r_1;r),r_1 \\nPu,', ',r_1 \\Pc r_10,IsCpo(r_1;r),');
t('right Cpo10', ',IsCpo(r_1;r),r_1 \\nPu,Cpo(r_10),', ',IsCpo(r_1;r),Cpo(r_10),');
t('right Rcpo', ',IsCpo(r_1;r),r_1 \\nPu,Rcpo(r_1;r),', ',IsCpo(r_1;r),Rcpo(r_1;r),');
t('right Os', ',IsCpo(r_1;r),r_1 \\nPu,r_1 \\Os,', ',IsCpo(r_1;r),r_1 \\Os,');
t('right Tm', ',IsCpo(r_1;r),r_1 \\nPu,&Tm(r_10),', ',IsCpo(r_1;r),&Tm(r_10),');
t('Is|nPu at abs end left ctx', 
  ',r_1 \\Pc r_10,Cpo(r_10),r_10 \\On,IsCpo(r_1;r),r_1 \\nPu,',
  ',r_1 \\Pc r_10,Cpo(r_10),r_10 \\On,IsCpo(r_1;r),');

// Drop r10 nPu mid at Cpo
t('drop r10 nPu at Cpo mid', ',Cpo(r_10),r_10 \\nPu,r_10 \\On,', ',Cpo(r_10),r_10 \\On,');
t('drop r nPu at Cpo mid', ',Cpo(r),r \\nPu,r \\On,', ',Cpo(r),r \\On,');

// Soft add r1 Ps r?
t('soft add r1 Ps r', ',IsCpo(r_1;r),', ',IsCpo(r_1;r),r_1 \\Ps r,');
t('soft add r1 nPs r', ',IsCpo(r_1;r),', ',IsCpo(r_1;r),r_1 \\nPs r,');
t('soft add r1 Ps r mid', 
  ',IsCpo(r_1;r),Cpo(r),', 
  ',IsCpo(r_1;r),r_1 \\Ps r,Cpo(r),');
t('soft add r1 nPs mid',
  ',IsCpo(r_1;r),Cpo(r),',
  ',IsCpo(r_1;r),r_1 \\nPs r,Cpo(r),');

// soft-3 add r Pu mid
t('soft3 r Pu mid Is|Cpo',
  ',IsCpo(r_1;r),Cpo(r),',
  ',IsCpo(r_1;r),r \\Pu,Cpo(r),');
t('soft3 r Pu mid Is|Rcpo',
  ',IsCpo(r_1;r),Rcpo(r_1;r),',
  ',IsCpo(r_1;r),r \\Pu,Rcpo(r_1;r),');
t('rcpo3 Is|rPu|Rcpo from Is|Rcpo',
  ',IsCpo(r_1;r),Rcpo(r_1;r),',
  ',IsCpo(r_1;r),r \\Pu,Rcpo(r_1;r),');

// Can we soft-add r1 Pu via something with Os?
t('Os → r1 Pu?', ',r_1 \\Os,', ',r_1 \\Pu,r_1 \\Os,');
t('On → r1 Pu?', ',r_1 \\On,', ',r_1 \\Pu,r_1 \\On,');
