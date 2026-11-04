import { just, hypFor, stepsFor, fingerprint as fp, checkPath } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
const L = fp(stepsFor(81, 'then', 1)[49]!);
const R = fp(stepsFor(81, 'then', 1)[50]!);

// L: i nPu|Is(r1)|r1 Pc|r10 nPc|Is(i;r)|Cpo|rOn|iOn|In Pn|Is(i;r10)|Rcpo(i)|Rcpo(r1)|Os|Tm
// R: i nPu|r10 nPc|Cpo|rOn|iOn|In Pn|Is(i;r)|Is(i;r10)|Is(r1)|r1 Pc|Rcpo(i)|Rcpo(r1)|Os|Tm

// 1: Is(i;r) past Cpo|rOn|iOn|In — worked
t(
  '1 Is(i) past cluster',
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);

// 2: need Is(r1)|Pc past nPc|Cpo|rOn|iOn|In to before Is(i;r10) — actually R has Is(r1)|Pc after Is(i;r10)
// R order: ...In|Is(i;r)|Is(i;r10)|Is(r1)|Pc|Rcpo(i)|Rcpo(r1)...
t(
  '2a Pc past nPc',
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),',
  ',i \\nPu,IsCpo(r_1;r),r_10 \\nPc r,r_1 \\Pc r_10,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),'
);
t(
  '2b Is(r1) past nPc',
  ',i \\nPu,IsCpo(r_1;r),r_10 \\nPc r,r_1 \\Pc r_10,Cpo(r),',
  ',i \\nPu,r_10 \\nPc r,IsCpo(r_1;r),r_1 \\Pc r_10,Cpo(r),'
);
t(
  '2c Is(r1) past nPc with empty left except nPu',
  ',i \\nPu,IsCpo(r_1;r),r_10 \\nPc r,',
  ',i \\nPu,r_10 \\nPc r,IsCpo(r_1;r),'
);
t(
  '2d soft null: park Is(r1) past Rcpo(r1), drop with Pu',
  ',IsCpo(r_1;r),Rcpo(r_1;r),',
  ',Rcpo(r_1;r),IsCpo(r_1;r),'
);

// soft-3 add r Pu, then? 
t(
  '3 soft add r Pu at Is(r1)',
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',i \\nPu,IsCpo(r_1;r),r \\Pu,r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);

// Mega leapfrog Is(r1)|Pc as unit past blockers
t(
  '4 mega Is|Pc past nPc|Cpo|rOn|iOn|In',
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',i \\nPu,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),IsCpo(r_1;r),r_1 \\Pc r_10,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);

// soft-4 Is leapfrog alone past everything to target
t(
  '5 Is(r1) alone leapfrog to after Is(i;r10)',
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',i \\nPu,r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),IsCpo(r_1;r),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);

// Pc bubble separately to after Is(r1)
t(
  '6 Pc bubble past nPc|Cpo|...|Is(r1)',
  ',i \\nPu,r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),IsCpo(r_1;r),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',i \\nPu,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),IsCpo(r_1;r),r_1 \\Pc r_10,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
