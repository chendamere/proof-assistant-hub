import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

// soft-3 mid add r Pu WORKS. soft add nPs WORKS mid.
// Can we get r1 Pu from undup of r1 something?

// soft add BOTH r Pu and then use Pc→Ps on r1 Pc r with r1 Pu?
// First create r1 Pc r from soft nPc? We soft-add nPc not Pc.

// What about soft add r1 Pu via thm-R-i-result matching IsCpo as R?
t('Is as R +Pu mid with nothing after Is before next', 
  ',r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),',
  ',r_1 \\Pc r_10,IsCpo(r_1;r),r_1 \\Pu,Cpo(r),');

// Drop everything after Is temporarily by soft-nulling? 

// Use r10 Pu already there: soft add r1 nPc r10? 
t('soft Is(r1) → r1 nPc r10', ',IsCpo(r_1;r),', ',IsCpo(r_1;r),r_1 \\nPc r_10,');
t('soft Is(r1) → r1 nPc r', ',IsCpo(r_1;r),', ',IsCpo(r_1;r),r_1 \\nPc r,');

// After soft-3: have r Pu. Soft add r1 nPs r. 
// Look for rules involving nPs and Pu together
t('nPs|rPu → something useful', ',r_1 \\nPs r,r \\Pu,', ',r_1 \\nPs r,r_1 \\Pu,r \\Pu,');
t('nPs|rPu → Ps', ',r_1 \\nPs r,r \\Pu,', ',r_1 \\Ps r,r \\Pu,');
t('nPs|rPu → drop nPs keep Pu as r1', ',r_1 \\nPs r,r \\Pu,', ',r_1 \\Pu,');

// identical node: r1 = r via Os?
t('Os related', ',r_1 \\Os,r \\Pu,', ',r_1 \\Os,r_1 \\Pu,');

// Cpo-property add r1 nPu when we have Is at end isolated by parking RIGHT junk left of Pc
// Park Cpo|rOn|Rcpo|Cpo10|r10On|r1On LEFT past Pc? can't pass Pc easily.

// Leapfrog Is(r1) alone to absolute end, add nPu (bare Is works), bring back
t('Is leapfrog to abs end past Os Tm',
  ',r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),',
  ',r_1 \\Pc r_10,Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),'
);
t('then add nPu at abs end Is',
  ',r_1 \\Pc r_10,Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),',
  ',r_1 \\Pc r_10,Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),r_1 \\nPu,'
);
t('add Pu at abs end Is',
  ',r_1 \\Pc r_10,Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),',
  ',r_1 \\Pc r_10,Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),r_1 \\Pu,'
);
