import { just, hypFor, fingerprint as fp } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, fp(a), fp(b), hyp) ?? 'null');
}

const P =
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,';
const S = ',r_1 \\Os,&Tm(r_10),';

const afterUndup =
  P + 'IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\Pu,r \\Pu,Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S;

// Drop with Pu after Rcpo?
t('drop Is|Rcpo|r1Pu', 
  P + 'IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\Pu,r \\Pu,Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S,
  P + 'IsCpo(r_1;r),r_1 \\Pu,r \\Pu,Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S
);

// Swap r1Pu left past Rcpo bare
t('bare Rcpo|r1Pu → r1Pu|Rcpo', ',Rcpo(r_1;r),r_1 \\Pu,', ',r_1 \\Pu,Rcpo(r_1;r),');
t('bare Is|Rcpo|r1Pu → Is|r1Pu|Rcpo', ',IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\Pu,', ',IsCpo(r_1;r),r_1 \\Pu,Rcpo(r_1;r),');

// Park rPu first then swap
t('park rPu right of r1On',
  afterUndup,
  P + 'IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,r \\Pu' + S
);
t('rPu past Cpo cluster via soft?',
  afterUndup,
  P + 'IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,r \\Pu,Cpo(r_10),r_10 \\On,r_1 \\On' + S
);

// Use 52 instead of drop: null Rcpo keeping Pus?
t('52 after undup',
  afterUndup,
  P + '\\sim,IsCpo(r_1;r),r_1 \\Pu,r \\Pu,Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S
);

// After 52: move r1On, then need nPu. With r1Pu available for Ps!
t('after52 move r1On',
  P + '\\sim,IsCpo(r_1;r),r_1 \\Pu,r \\Pu,Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S,
  P + '\\sim,IsCpo(r_1;r),r_1 \\Pu,r \\Pu,Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' + S
);

// Move r1Pu left of ∼/Is toward Pc
t('r1Pu left of Is with sim',
  P + '\\sim,IsCpo(r_1;r),r_1 \\Pu,r \\Pu,Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' + S,
  P + '\\sim,r_1 \\Pu,IsCpo(r_1;r),r \\Pu,Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' + S
);
t('r1Pu left of sim',
  P + '\\sim,r_1 \\Pu,IsCpo(r_1;r),r \\Pu,Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' + S,
  P + 'r_1 \\Pu,\\sim,IsCpo(r_1;r),r \\Pu,Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' + S
);

// Leapfrog r1Pu past Pc blockers to r10Pu
t('r1Pu past Pc',
  ',r_1 \\Pc r_10,r_1 \\Pu,',
  ',r_1 \\Pu,r_1 \\Pc r_10,'
);
t('r1Pu past Rcpo(i)',
  ',Rcpo(i;r_10),r_1 \\Pc r_10,r_1 \\Pu,',
  ',r_1 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,'
);

// Connectivity: both Pus immediately before Pc
t('196 contiguous',
  ',r_1 \\Pu,r_10 \\Pu,r_1 \\Pc r_10,',
  ',r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,'
);
t('196 with gap',
  ',r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pu,r_1 \\Pc r_10,',
  ',r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pu,r_1 \\Ps r_10,'
);
t('196 r10Pu after Pc',
  ',r_1 \\Pu,r_1 \\Pc r_10,r_10 \\Pu,',
  ',r_1 \\Pu,r_1 \\Ps r_10,r_10 \\Pu,'
);
t('196 r1Pu after Pc',
  ',r_10 \\Pu,r_1 \\Pc r_10,r_1 \\Pu,',
  ',r_10 \\Pu,r_1 \\Ps r_10,r_1 \\Pu,'
);
