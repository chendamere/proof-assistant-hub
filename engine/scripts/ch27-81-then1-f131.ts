import { just, hypFor, fingerprint as fp, stepsFor, ensure } from './ch27-lab';

const hyp = hypFor(81, 1);
const all = stepsFor(81, 'then', 1).map(fp);
const L = all[131]!;
const R = all[132]!;
console.log('L', L);
console.log('R', R);

function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

// 131 L has Cpo(r), r On, r1 On extra vs R; and different Cpo(r10) placement
// R: ...Is(r1)|Cpo(r10)|r10 On|Rcpo(r1)|Os|Tm
// L: ...Is(r1)|Cpo(r)|r On|Rcpo(r1)|Cpo(r10)|r10 On|r1 On|Os|Tm

t(
  'direct L→R',
  L,
  R
);

// rcpo-25 style: need r1 nPu to fold Cpo(r)|r On|r1 On into nothing with Rcpo?
// Check typical rcpo-25
t(
  'rcpo-25 bare sketch',
  ',IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,',
  ',IsCpo(r_1;r),Rcpo(r_1;r),'
);
t(
  'with r1 nPu',
  ',IsCpo(r_1;r),r_1 \\nPu,Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,',
  ',IsCpo(r_1;r),r_1 \\nPu,Rcpo(r_1;r),'
);
t(
  'rcpo-25 exact library shape',
  ',r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),',
  ',r_1 \\nPu,Rcpo(r_1;r),'
);

// How to add r1 nPu?
t(
  'add r1 nPu soft?',
  ',IsCpo(r_1;r),Rcpo(r_1;r),',
  ',IsCpo(r_1;r),r_1 \\nPu,Rcpo(r_1;r),'
);
t(
  'unfold Is(r1) for nPu path',
  ',IsCpo(r_1;r),',
  ',r_1 \\nPc r,r \\Pu,'
);
