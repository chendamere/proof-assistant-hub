import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

// When can we add r1 Pu?
t('bare', ',IsCpo(r_1;r),', ',IsCpo(r_1;r),r_1 \\Pu,');
t('Is|Cpo', ',IsCpo(r_1;r),Cpo(r),', ',IsCpo(r_1;r),r_1 \\Pu,Cpo(r),');
t('Is|Rcpo', ',IsCpo(r_1;r),Rcpo(r_1;r),', ',IsCpo(r_1;r),r_1 \\Pu,Rcpo(r_1;r),');
t('Is|Os', ',IsCpo(r_1;r),r_1 \\Os,', ',IsCpo(r_1;r),r_1 \\Pu,r_1 \\Os,');
t(
  'Is at very end before Os Tm — park fold junk left of Is',
  ',Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,IsCpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,IsCpo(r_1;r),r_1 \\Pu,r_1 \\Os,&Tm(r_10),'
);
t(
  'Is alone at end',
  ',Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,IsCpo(r_1;r),',
  ',Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,IsCpo(r_1;r),r_1 \\Pu,'
);

// Soft rcpo-3 sim add r Pu between Is|Rcpo  
t(
  'sim add r Pu Is|Rcpo',
  ',IsCpo(r_1;r),Rcpo(r_1;r),',
  ',IsCpo(r_1;r),r \\Pu,Rcpo(r_1;r),'
);
t(
  'sim add r Pu with Cpo between — no',
  ',IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),',
  ',IsCpo(r_1;r),r \\Pu,Cpo(r),r \\On,Rcpo(r_1;r),'
);

// After r1 Pu: Pc→Ps with r10 Pu
t(
  'Pc→Ps in L-like',
  ',r_10 \\Pu,r_1 \\Pc r_10,IsCpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,',
  ',r_10 \\Pu,r_1 \\Ps r_10,IsCpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,'
);
// Wait Pc→Ps replaces Pc with Ps when both Pus present - order of Pus?
t(
  'Pc→Ps order r1Pu r10Pu Pc',
  ',r_1 \\Pu,r_10 \\Pu,r_1 \\Pc r_10,',
  ',r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,'
);
t(
  'Pc→Ps order Pc r10Pu r1Pu',
  ',r_1 \\Pc r_10,r_10 \\Pu,r_1 \\Pu,',
  ',r_1 \\Ps r_10,r_10 \\Pu,r_1 \\Pu,'
);

// Add r10 nPu, bubble next to Ps, transfer
t(
  'add r10 nPu at Cpo10 in full',
  ',r_1 \\Ps r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,',
  ',r_1 \\Ps r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\nPu,r_10 \\On,r_1 \\On,'
);
t(
  'nPu past On? or Ps past to nPu: make adjacent r1Ps|r10nPu',
  ',r_1 \\Ps r_10,Cpo(r_10),r_10 \\nPu,r_10 \\On,',
  ',Cpo(r_10),r_1 \\Ps r_10,r_10 \\nPu,r_10 \\On,'
);
t(
  'transfer adjacent',
  ',Cpo(r_10),r_1 \\Ps r_10,r_10 \\nPu,r_10 \\On,',
  ',Cpo(r_10),r_1 \\Ps r_10,r_1 \\nPu,r_10 \\On,'
);

// Can we move Is(r1) to end (after r1On, before Os) to add Pu?
t(
  'Is past Cpo|rOn|Rcpo|Cpo10|r10On|r1On to before Os',
  ',IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,',
  ',Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,IsCpo(r_1;r),r_1 \\Os,'
);
t(
  'Is leapfrog past block',
  ',r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),',
  ',r_1 \\Pc r_10,Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,IsCpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
