import { just, hypFor, stepsFor, fingerprint as fp, checkPath, ensure } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  const j = just(81, a, b, hyp);
  console.log(n, j ?? 'null');
  return j;
}

const L = fp(stepsFor(81, 'then', 1)[49]!);
const R = fp(stepsFor(81, 'then', 1)[50]!);

const s0 = L;
const s1 =
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';
t('1 Is(i) past cluster FULL', s0, s1);

// Try stepwise Is(i) past Cpo only
const s1a =
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),IsCpo(i;r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';
t('1a Is past Cpo only', s0, s1a);

const s1b =
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,IsCpo(i;r),i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';
t('1b Is past Cpo|rOn', s0, s1b);

// Pc first past nPc
const p1 =
  ',i \\nPu,IsCpo(r_1;r),r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';
t('P1 Pc past nPc', s0, p1);

const p2 =
  ',i \\nPu,r_10 \\nPc r,IsCpo(r_1;r),r_1 \\Pc r_10,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';
t('P2 Is(r1) past nPc', p1, p2);

const p3 =
  ',i \\nPu,r_10 \\nPc r,IsCpo(r_1;r),r_1 \\Pc r_10,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';
t('P3 Is(i) past cluster', p2, p3);

const p4 =
  ',i \\nPu,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),IsCpo(r_1;r),r_1 \\Pc r_10,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';
t('P4 Is(r1)|Pc past to after Is(i;r10)', p3, p4);

const p4a =
  ',i \\nPu,r_10 \\nPc r,r_1 \\Pc r_10,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),IsCpo(r_1;r),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';
t('P4a Is(r1) alone past Cpo cluster', p3.replace('IsCpo(r_1;r),r_1 \\Pc r_10,', 'r_1 \\Pc r_10,IsCpo(r_1;r),').replace(
  // from p3: nPu|nPc|Is(r1)|Pc|Cpo|...|In|Is(i)|Is(i10)|Rcpo...
  'x',
  'x'
), p4a);

// From p3: bubble Pc right first past Cpo cluster, then Is(r1)
t(
  'P4b Pc past Cpo|rOn|iOn|In|Is|Is',
  p3,
  ',i \\nPu,r_10 \\nPc r,IsCpo(r_1;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
t(
  'P4c Pc past Cpo only from p3',
  p3,
  ',i \\nPu,r_10 \\nPc r,IsCpo(r_1;r),Cpo(r),r_1 \\Pc r_10,r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
t(
  'P4d Is(r1) past Cpo from p3',
  p3,
  ',i \\nPu,r_10 \\nPc r,r_1 \\Pc r_10,Cpo(r),IsCpo(r_1;r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
t(
  'P4e Is(r1) leapfrog past Cpo..In to before Is(i)',
  p3,
  ',i \\nPu,r_10 \\nPc r,r_1 \\Pc r_10,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(r_1;r),IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
t(
  'P4f Is(r1) leapfrog to after Is(i;r10)',
  p3,
  ',i \\nPu,r_10 \\nPc r,r_1 \\Pc r_10,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),IsCpo(r_1;r),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
t(
  'P4g mega Is|Pc to target (=R)',
  p3,
  R
);

console.log('R', R);
console.log('p3', fp(p3));
