import { just, hypFor, stepsFor, fingerprint as fp, ensure } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

t(
  'nsiin-35 In Ps|iOn → iOn|In Pn',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,',
  ',i \\nPu,IsCpo(i;r),i \\On,\\In \\Pn i,'
);
t(
  'nsiin-35 exact adjacent',
  ',\\In \\Ps i,i \\On,',
  ',i \\On,\\In \\Pn i,'
);
t(
  'nsiin-35 reverse',
  ',i \\On,\\In \\Pn i,',
  ',\\In \\Ps i,i \\On,'
);

// From L: In|nPu|Is(i;r)|iOn|... — need In next to iOn
t(
  'In past nPu|Is to iOn',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,',
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,r_10 \\nPc r,'
);
t(
  'then nsiin',
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,r_10 \\nPc r,',
  ',i \\nPu,IsCpo(i;r),i \\On,\\In \\Pn i,r_10 \\nPc r,'
);

// After In Pn, need hyp form. Hyp left needs Rcpo(i;r) not Rcpo(i;r10).
// Current has Rcpo(i;r10). Hyp reverse needs In Pn + matching other atoms.

// Full hyp reverse from L-like with In Pn and Rcpo(i;r10)
t(
  'hyp rev in near-L with In Pn',
  ',\\In \\Pn i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),',
  ',\\In \\Pn i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),'
);

// Cleaner: hyp only cares about exact hyp sides as subformula?
t(
  'hyp rev minimal extras',
  ',\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),IsCpo(r_1;r),r_1 \\Pc r_10,Rcpo(i;r_10),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),i \\nPu,i \\On,r_10 \\nPc r,r_10 \\Pu,Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,',
  ',\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),IsCpo(r_1;r),r_1 \\Pc r_10,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),i \\nPu,i \\On,r_10 \\nPc r,r_10 \\Pu,Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,'
);
