import { just, hypFor, fingerprint as fp } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, fp(a), fp(b), hyp) ?? 'null');
}

const head = ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),';
const S = ',r_1 \\Os,&Tm(r_10),';
const cur =
  head +
  'r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,\\sim,IsCpo(r_1;r),r_1 \\Pu,r \\Pu,Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' +
  S;

// Park rPu via function-cpo-4
t('park rPu past Cpo|rOn',
  cur,
  head +
    'r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,\\sim,IsCpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,r \\Pu,r_1 \\On,Cpo(r_10),r_10 \\On' +
    S
);
t('park rPu after r1On',
  cur,
  head +
    'r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,\\sim,IsCpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,r_1 \\On,r \\Pu,Cpo(r_10),r_10 \\On' +
    S
);
t('park rPu at end before Os',
  cur,
  head +
    'r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,\\sim,IsCpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On,r \\Pu' +
    S
);

// After park rPu at end: Is|r1Pu contiguous
const parked =
  head +
  'r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,\\sim,IsCpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On,r \\Pu' +
  S;
t('r1Pu past Is',
  parked,
  head +
    'r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,\\sim,r_1 \\Pu,IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On,r \\Pu' +
    S
);
t('bare Is|r1Pu swap', ',IsCpo(r_1;r),r_1 \\Pu,', ',r_1 \\Pu,IsCpo(r_1;r),');
t('sim|Is|r1Pu → sim|r1Pu|Is', ',\\sim,IsCpo(r_1;r),r_1 \\Pu,', ',\\sim,r_1 \\Pu,IsCpo(r_1;r),');
t('Is|r1Pu|Cpo swap', ',IsCpo(r_1;r),r_1 \\Pu,Cpo(r),', ',r_1 \\Pu,IsCpo(r_1;r),Cpo(r),');

// Reverse undup to drop rPu first, keep r1Pu?
t('reverse undup drop both Pus',
  head +
    'r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\Pu,r \\Pu,Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' +
    S,
  head +
    'r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' +
    S
);

// Drop only r Pu?
t('drop rPu only',
  ',IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\Pu,r \\Pu,',
  ',IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\Pu,'
);

// After 52 without undup — get r1Pu another way: soft3 r Pu then???
// Or undup AFTER moving things / after 52 restore?

// Try: 52 first WITHOUT undup, move r1On, restore with Rcpo after Ons via 54 dance, 
// THEN undup when Is|Rcpo for fold prep to get Pu for Ps

t('52 without undup from after54',
  head +
    'r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' +
    S,
  head +
    'r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,\\sim,IsCpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' +
    S
);
