import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

// After Is leapfrog to before Os
t(
  'Is past Os',
  ',Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,IsCpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,IsCpo(r_1;r),&Tm(r_10),'
);
t(
  'Is past Os|Tm to absolute end',
  ',Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,IsCpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),'
);
t(
  'add r1 Pu at end',
  ',Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),',
  ',Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),r_1 \\Pu,'
);
t(
  'add r1 Pu before Os after leapfrog',
  ',Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,IsCpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,IsCpo(r_1;r),r_1 \\Pu,r_1 \\Os,&Tm(r_10),'
);

// Soft 3 add r Pu, then somehow get r1 Pu from r Pu with r1 Ps r
t(
  'r Pu → r1 Pu with r1 Ps r',
  ',r_1 \\Ps r,r \\Pu,',
  ',r_1 \\Ps r,r_1 \\Pu,'
);
t(
  'create r1 Ps r from nPc after unfold',
  ',r_1 \\nPc r,r \\Pu,',
  ',r_1 \\Ps r,r_1 \\nPc r,r \\Pu,'
);

// Use soft 52 - why null? Check if soft rules need enableSoft
// Read just() - does it skip sim?

// Alternative fold path: use r10 nPu fold for Rcpo(i;r10)? Wrong Rcpo.
// What if we expand/fold Rcpo(i;r10) to shuffle?

// 63: park Is past Rcpo(i;r10), drop via Pu contiguous (rcpo-3 hard ru)
t(
  'drop Rcpo(i;r10) via rcpo-3 ru Is|Pu|Rcpo',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,',
  ',IsCpo(i;r_10),r_10 \\Pu,r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,'
);

// After dropping Rcpo(i), free to reorder; does that help get r1On past Rcpo(r1)?
t(
  'without Rcpo(i): r1On past Rcpo(r1)',
  ',IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,Cpo(r_10),r_10 \\On,',
  ',IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,'
);

// After soft-3 add r Pu to Is|...|Rcpo(r1), drop Rcpo(r1) via R-i-null with r Pu? 
// Rcpo(r1;r) with r Pu - wrong index
t(
  'drop Rcpo(r1) with r Pu',
  ',r \\Pu,Rcpo(r_1;r),',
  ',r \\Pu,'
);
t(
  'drop Rcpo(r1) with r1 Pu',
  ',r_1 \\Pu,Rcpo(r_1;r),',
  ',r_1 \\Pu,'
);
