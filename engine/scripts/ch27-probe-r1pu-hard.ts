import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

// After unfold Is(r1)
t(
  'nPc|rPu → r1 Pu somehow',
  ',r_1 \\nPc r,r \\Pu,',
  ',r_1 \\Pu,'
);
t(
  'nPc|rPu → r1 Pu keep nPc',
  ',r_1 \\nPc r,r \\Pu,',
  ',r_1 \\nPc r,r_1 \\Pu,'
);
t(
  'nPc|rPu|Cpo|rOn →?',
  ',r_1 \\nPc r,r \\Pu,Cpo(r),r \\On,',
  ',r_1 \\nPc r,r_1 \\Pu,Cpo(r),r \\On,'
);
t(
  'fold Is then something else',
  ',r_1 \\nPc r,r \\Pu,Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,',
  ',IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,'
);

// Hard rcpo-3 variants (ru not sim)
t(
  'drop r Pu with Is(r1)|rPu|Rcpo — ru?',
  ',IsCpo(r_1;r),r \\Pu,Rcpo(r_1;r),',
  ',IsCpo(r_1;r),Rcpo(r_1;r),'
);
t(
  'add r Pu',
  ',IsCpo(r_1;r),Rcpo(r_1;r),',
  ',IsCpo(r_1;r),r \\Pu,Rcpo(r_1;r),'
);

// Can r10 Pu become r1 Pu via Pc without Ps? 
t(
  'special with Pc',
  ',r_1 \\Pc r_10,r_10 \\Pu,IsCpo(r_1;r),Rcpo(r_1;r),',
  ',r_1 \\Pc r_10,r_1 \\Pu,IsCpo(r_1;r),Rcpo(r_1;r),'
);

// Duplicate r10 Pu via undup reverse?
t(
  'undup reverse add Pu',
  ',r_10 \\Pu,',
  ',r_10 \\Pu,r_10 \\Pu,'
);
t(
  'null-comparison-56 undup',
  ',r_10 \\Pu,r_10 \\Pu,',
  ',r_10 \\Pu,'
);

// i nPu → i Pu?
t(
  'nPu → Pu',
  ',i \\nPu,',
  ',i \\Pu,'
);
t(
  'nPu → Pu with On',
  ',i \\nPu,i \\On,',
  ',i \\Pu,i \\On,'
);

// Use r1 Os somehow?
t(
  'Os related Pu',
  ',r_1 \\Os,&Tm(r_10),',
  ',r_1 \\Pu,r_1 \\Os,&Tm(r_10),'
);

// Check if fold works with i nPu instead of r1 nPu (wrong)
t(
  'fold with i nPu wrong',
  ',i \\nPu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),',
  ',i \\nPu,Rcpo(r_1;r),'
);

// fold with r10 nPu wrong
t(
  'fold with r10 nPu',
  ',r_10 \\nPu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),',
  ',r_10 \\nPu,Rcpo(r_1;r),'
);

// After getting r1On next to rOn via dropping Rcpo temporarily:
// Drop Rcpo(r1) needs r1 Pu at end. Get r1 Pu from r Pu after unfold+Ps.
// r1 Ps r: from?
t(
  'r1 nPc r → related Ps r',
  ',r_1 \\nPc r,r \\Pu,IsCpo(i;r),',
  ',r_1 \\Ps r,r_1 \\nPc r,r \\Pu,IsCpo(i;r),'
);

// connectivity rules for Ps from nPc+Pc?
t(
  'have both r1 nPc r and r1 Pc r10',
  ',r_1 \\nPc r,r \\Pu,r_1 \\Pc r_10,r_10 \\Pu,',
  ',r_1 \\nPc r,r \\Pu,r_1 \\Ps r_10,r_10 \\Pu,'
);
