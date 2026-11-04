import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

// Pu transfer like nPu
t(
  'r10 Pu → r1 Pu with r1 Ps r10',
  ',r_1 \\Ps r_10,r_10 \\Pu,',
  ',r_1 \\Ps r_10,r_1 \\Pu,'
);
t(
  'r10 Pu → r1 Pu with r10 Ps r1',
  ',r_10 \\Ps r_1,r_10 \\Pu,',
  ',r_10 \\Ps r_1,r_1 \\Pu,'
);
t(
  'i Pu ← r10 Pu with i Ps r10',
  ',i \\Ps r_10,r_10 \\Pu,',
  ',i \\Ps r_10,i \\Pu,'
);

// Create Ps from Pc via known rules
t(
  'Pc + something → Ps (nsiin?)',
  ',r_1 \\Pc r_10,r_10 \\Pu,IsCpo(r_1;r),Rcpo(r_1;r),',
  ',r_1 \\Ps r_10,r_1 \\Pc r_10,r_10 \\Pu,IsCpo(r_1;r),Rcpo(r_1;r),'
);
t(
  'def or library: Pc ↔ Ps | nPc?',
  ',r_1 \\Pc r_10,',
  ',r_1 \\Ps r_10,r_1 \\nPc r_10,'
);
t(
  'Pc unfold?',
  ',r_1 \\Pc r_10,r_10 \\Pu,',
  ',r_1 \\Ps r_10,r_1 \\nPc r,r \\Pu,r_10 \\Pu,'
);

// rcpo-3 add r1 Pu with full Is|Rcpo(r1) context from L fragment
t(
  'rcpo-3 add r1 Pu in L-like fragment',
  ',IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,',
  ',IsCpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,'
);
t(
  'rcpo-3 add when Is|Rcpo contiguous',
  ',IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r_10),',
  ',IsCpo(r_1;r),r_1 \\Pu,Rcpo(r_1;r),Cpo(r_10),'
);
t(
  'rcpo-3 add r10 Pu at Is(r1)|Rcpo(r1) — wrong index',
  ',IsCpo(r_1;r),Rcpo(r_1;r),',
  ',IsCpo(r_1;r),r_10 \\Pu,Rcpo(r_1;r),'
);
t(
  'rcpo-3 drop r10 Pu from Is(i)|r10Pu|Rcpo(i) we know works; for r1:',
  ',IsCpo(r_1;r),r_1 \\Pu,Rcpo(r_1;r),',
  ',IsCpo(r_1;r),Rcpo(r_1;r),'
);

// Move Cpo|rOn past Cpo10 to meet r1On
t(
  'Cpo(r) past Cpo10',
  ',Cpo(r),r \\On,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\On,',
  ',Cpo(r_10),Cpo(r),r \\On,r_10 \\On,Rcpo(r_1;r),r_1 \\On,'
);
t(
  'Cpo(r)|rOn leapfrog past Cpo10|r10On',
  ',Cpo(r),r \\On,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\On,',
  ',Cpo(r_10),r_10 \\On,Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,'
);
t(
  'after that: r1On left past Rcpo with Cpo|rOn left',
  ',Cpo(r_10),r_10 \\On,Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,',
  ',Cpo(r_10),r_10 \\On,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),'
);

// Expand Rcpo(r1) to get structure?
t(
  'expand Rcpo(r1)',
  ',Rcpo(r_1;r),',
  ',Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),'
);
t(
  'expand reverse already have — fold without nPu?',
  ',Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),',
  ',Rcpo(r_1;r),'
);

// nsiin-35 gradual
t(
  'nsiin In + i nPu →?',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\Ps r_1,'
);
t(
  'next-order-induction create Ps',
  ',\\In \\Ps i,i \\On,',
  ',\\In \\Ps i,i \\On,i \\Ps r_1,'
);
