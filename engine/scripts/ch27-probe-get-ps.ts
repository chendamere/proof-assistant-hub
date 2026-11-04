import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

// Ways to get r1 Ps r or r1 Ps r10
t('soft Is → r1 Ps r', ',IsCpo(r_1;r),', ',IsCpo(r_1;r),r_1 \\Ps r,');
t('soft Is → r1 Ps r10', ',IsCpo(r_1;r),', ',IsCpo(r_1;r),r_1 \\Ps r_10,');
t('Pc→Ps need Pus adjacent', ',r_1 \\Pu,r_10 \\Pu,r_1 \\Pc r_10,', ',r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,');

// soft-3 add r Pu mid, soft add r1 nPc r, then connectivity?
t('nPc + both related Pus → Ps', ',r_1 \\Pu,r \\Pu,r_1 \\nPc r,', ',r_1 \\Pu,r \\Pu,r_1 \\Ps r,');
t('Pc + r Pu only', ',r \\Pu,r_1 \\Pc r,', ',r \\Pu,r_1 \\Ps r,');

// Park Cpo away for hyp: move Cpo|rOn past Rcpo(r1)|Cpo10|... or past Os
t(
  'Cpo|rOn past Rcpo(r1)',
  ',IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),',
  ',IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),'
);
t(
  'Cpo|rOn past Rcpo(r1)|Cpo10|r10On|r1On',
  ',r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,',
  ',r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,Cpo(r),r \\On,r_1 \\Os,'
);
t(
  'Cpo past Rcpo(r1) only via 54 with Is',
  ',IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),',
  ',IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,'
);

// After parking Cpo past Rcpo(r1): hyp spine ...Pc, Rcpo(i), Rcpo(r1), Os, Tm with Cpo after Rcpo(r1)?
// hyp wants Pc, Rcpo(i), Rcpo(r1) contiguous. So Cpo must not be between Pc and Rcpo(r1).
// Park Cpo to RIGHT of Tm or LEFT of In.

t(
  'Cpo block past Os Tm',
  ',Rcpo(r_1;r),Cpo(r),r \\On,r_1 \\Os,&Tm(r_10),',
  ',Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),Cpo(r),r \\On,'
);
t(
  'Cpo block to left of In',
  ',Cpo(r),r \\On,\\In \\Pn i,IsCpo(i;r),',
  ',\\In \\Pn i,IsCpo(i;r),Cpo(r),r \\On,' // wrong direction
);
t(
  'move Cpo left past everything to before In',
  ',\\In \\Pn i,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),',
  ',Cpo(r),r \\On,\\In \\Pn i,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),'
);
