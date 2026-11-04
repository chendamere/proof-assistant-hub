import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

t(
  'nPu with LEFT context only',
  ',r_1 \\Pc r_10,IsCpo(r_1;r),',
  ',r_1 \\Pc r_10,IsCpo(r_1;r),r_1 \\nPu,'
);
t(
  'nPu with LEFT and empty right - Pc left',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),r_1 \\nPu,'
);
t(
  'nPu Is at end of formula',
  ',Cpo(r_10),r_10 \\On,IsCpo(r_1;r),',
  ',Cpo(r_10),r_10 \\On,IsCpo(r_1;r),r_1 \\nPu,'
);
t(
  'nPu Is then Os Tm',
  ',IsCpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',IsCpo(r_1;r),r_1 \\nPu,r_1 \\Os,&Tm(r_10),'
);

// Soft 52: try with fingerprint normalize
t('52 exact spaces', ',IsCpo(i;r), Rcpo(i;r),', ',IsCpo(i;r),');
t('52 no spaces', ',IsCpo(i;r),Rcpo(i;r),', ',IsCpo(i;r),');
t('52 add exact', ',IsCpo(i;r),', ',IsCpo(i;r),Rcpo(i;r),');
t('52 add r1', ',IsCpo(r_1;r),', ',IsCpo(r_1;r),Rcpo(r_1;r),');

// Maybe soft 52 needs ∼ in the check differently - try via checkInferenceRules debug
// Or the rule is one-way soft only when going TO missing Rcpo with sim marker in transition

// 63 pattern: drop Rcpo via thm-R-i-null with Pu — need r1 Pu
// Get r1 Pu: soft Is → r Pu (second index), or Cpo-property
t('add r Pu soft Is', ',IsCpo(r_1;r),', ',IsCpo(r_1;r),r \\Pu,');
t('add r1 Pu soft Is', ',IsCpo(r_1;r),', ',IsCpo(r_1;r),r_1 \\Pu,');
t('rcpo-3 add r Pu', ',IsCpo(r_1;r),Rcpo(r_1;r),', ',IsCpo(r_1;r),r \\Pu,Rcpo(r_1;r),');

// Isolate Is(r1) at end: move Cpo|rOn|Rcpo|Cpo10|r10On|r1On past Os? or park left of Pc
t(
  'leapfrog block past Os',
  ',IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),',
  ',IsCpo(r_1;r),r_1 \\Os,&Tm(r_10),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,'
);
