import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

// Exact rcpo-52 pattern from proof-step-patterns
t('52 drop exact', ',IsCpo(i;r),Rcpo(i;r),', ',IsCpo(i;r),');
t('52 add exact', ',IsCpo(i;r),', ',IsCpo(i;r),Rcpo(i;r),');
t('52 drop r10', ',IsCpo(i;r_10),Rcpo(i;r_10),', ',IsCpo(i;r_10),');
t('52 drop r1', ',IsCpo(r_1;r),Rcpo(r_1;r),', ',IsCpo(r_1;r),');

// With ∼ in the sense of soft mid-path - maybe need Rq sim in TeX only
// Try with trailing commas / fingerprint
t(
  '52 drop with more after',
  ',IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',IsCpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
t(
  '52 drop with Cpo before Rcpo - not contiguous',
  ',IsCpo(r_1;r),Cpo(r),Rcpo(r_1;r),',
  ',IsCpo(r_1;r),Cpo(r),'
);

// First make contiguous Is|Rcpo by parking Cpo|rOn right of Rcpo
t(
  'park Cpo past Rcpo: Is|Cpo|rOn|Rcpo → Is|Rcpo|Cpo|rOn',
  ',IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),',
  ',IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,'
);
t(
  'Cpo past Rcpo',
  ',Cpo(r),r \\On,Rcpo(r_1;r),',
  ',Rcpo(r_1;r),Cpo(r),r \\On,'
);
t(
  'Is|Rcpo after parking then drop',
  ',IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,',
  ',IsCpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,'
);

// nPu via IsCpo soft properties - check which rule
t('add nPu to Is alone', ',IsCpo(r_1;r),', ',IsCpo(r_1;r),r_1 \\nPu,');
t('add nPu to Cpo alone', ',Cpo(r),', ',Cpo(r),r \\nPu,');
t('add nPu via Cpo property soft', ',Cpo(r),r \\On,', ',Cpo(r),r \\nPu,r \\On,');
t(
  'add r1 nPu next to Cpo(r) expand zone',
  ',IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,',
  ',IsCpo(r_1;r),r_1 \\nPu,Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,'
);
t(
  'add r1 nPu before Cpo for fold',
  ',IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),',
  ',IsCpo(r_1;r),r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),'
);

// After adding nPu, fold
t(
  'fold after nPu add',
  ',IsCpo(r_1;r),r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,',
  ',IsCpo(r_1;r),r_1 \\nPu,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,'
);
t(
  'fold then drop nPu?',
  ',IsCpo(r_1;r),r_1 \\nPu,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,',
  ',IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r_10),r_10 \\On,'
);
t(
  'drop nPu via Cpo-property reverse',
  ',IsCpo(r_1;r),r_1 \\nPu,Rcpo(r_1;r),',
  ',IsCpo(r_1;r),Rcpo(r_1;r),'
);
t(
  'drop nPu alone',
  ',r_1 \\nPu,',
  ','
);
t(
  'drop nPu with Is',
  ',IsCpo(r_1;r),r_1 \\nPu,',
  ',IsCpo(r_1;r),'
);
