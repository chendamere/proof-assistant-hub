import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

// Chain: i Ps r10 from In/Is? then r10 Ps r1? then compose?
t(
  'i Ps r10 from Is(i;r10)|r10 Pu soft?',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),i \\Ps r_10,r_10 \\Pu,Rcpo(i;r_10),'
);
t(
  'i Ps r10 hard from nPcr',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),',
  ',i \\nPu,i \\Ps r_10,r_10 \\nPc r,IsCpo(i;r_10),'
);
t(
  'i Ps r10 from Pc of someone',
  ',i \\nPu,r_1 \\Pc r_10,IsCpo(i;r_10),r_10 \\Pu,',
  ',i \\nPu,i \\Ps r_10,r_1 \\Pc r_10,IsCpo(i;r_10),r_10 \\Pu,'
);

// Compose Ps: i Ps r10, r1 Ps r10 → i Ps r1?
t(
  'Ps compose',
  ',i \\Ps r_10,r_1 \\Ps r_10,',
  ',i \\Ps r_10,r_1 \\Ps r_10,i \\Ps r_1,'
);
t(
  'Ps compose transfer',
  ',i \\Ps r_10,r_1 \\Ps r_10,i \\nPu,',
  ',i \\Ps r_10,r_1 \\Ps r_10,r_1 \\nPu,'
);

// Use hyp application: left has Rcpo(i;r), if we can get to hyp left form...
t(
  'hyp forward Rcpo(i;r)→Rcpo(i;r10)',
  ',\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),IsCpo(r_1;r),r_1 \\Pc r_10,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),IsCpo(r_1;r),r_1 \\Pc r_10,Rcpo(i;r_10),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
t(
  'hyp reverse',
  ',\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),IsCpo(r_1;r),r_1 \\Pc r_10,Rcpo(i;r_10),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),IsCpo(r_1;r),r_1 \\Pc r_10,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);

// If we have Rcpo(i;r) and i nPu, expand!
t(
  'expand Rcpo(i;r) with i nPu',
  ',i \\nPu,Rcpo(i;r),',
  ',i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),'
);
t(
  'fold Rcpo(i;r) with i nPu',
  ',i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  ',i \\nPu,Rcpo(i;r),'
);

// Our L has i On already separate and Cpo(r)|r On for r1's Rcpo. 
// Different On indices: i On vs r1 On.
