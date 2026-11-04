import { just, hypFor, stepsFor, fingerprint as fp, checkPath } from './ch27-lab';
const hyp = hypFor(81, 1);
const L0 = fp(stepsFor(81, 'then', 1)[131]!);
const R0 = fp(stepsFor(81, 'then', 1)[132]!);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

const PREFIX =
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,';
const SUFFIX = ',r_1 \\Os,&Tm(r_10),';

// L mid: Is(r1)|Cpo|rOn|Rcpo(r1)|Cpo10|r10On|r1On
// Step 1: rcpo-54 park Cpo past Rcpo
t(
  '1 park Cpo',
  PREFIX + 'IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On' + SUFFIX,
  PREFIX + 'IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + SUFFIX
);
// Step 2: soft-3 add r Pu
t(
  '2 add r Pu',
  PREFIX + 'IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + SUFFIX,
  PREFIX + 'IsCpo(r_1;r),r \\Pu,Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + SUFFIX
);
// Step 3: drop Rcpo(r1) via R-i-null
t(
  '3 drop Rcpo(r1)',
  PREFIX + 'IsCpo(r_1;r),r \\Pu,Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + SUFFIX,
  PREFIX + 'IsCpo(r_1;r),r \\Pu,Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + SUFFIX
);
// Step 4: move r1On next to rOn
t(
  '4a r1On past r10On',
  PREFIX + 'IsCpo(r_1;r),r \\Pu,Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + SUFFIX,
  PREFIX + 'IsCpo(r_1;r),r \\Pu,Cpo(r),r \\On,Cpo(r_10),r_1 \\On,r_10 \\On' + SUFFIX
);
t(
  '4b r1On past Cpo10',
  PREFIX + 'IsCpo(r_1;r),r \\Pu,Cpo(r),r \\On,Cpo(r_10),r_1 \\On,r_10 \\On' + SUFFIX,
  PREFIX + 'IsCpo(r_1;r),r \\Pu,Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' + SUFFIX
);
// Step 5: restore Rcpo at fold position
t(
  '5 restore Rcpo after r1On',
  PREFIX + 'IsCpo(r_1;r),r \\Pu,Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' + SUFFIX,
  PREFIX + 'IsCpo(r_1;r),r \\Pu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + SUFFIX
);
// Step 6: add r10 nPu, get Ps, transfer — need r1 Pu for Pc→Ps
// First get r1 Pu from r Pu via r1 Ps r — need create Ps
t(
  '6a soft add r1 nPc r from Is?',
  PREFIX + 'IsCpo(r_1;r),r \\Pu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + SUFFIX,
  PREFIX +
    'IsCpo(r_1;r),r_1 \\nPc r,r \\Pu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' +
    SUFFIX
);
t(
  '6b soft Is → r1 nPs r',
  ',IsCpo(r_1;r),',
  ',IsCpo(r_1;r),r_1 \\nPs r,'
);
t(
  '6c soft Is → r1 nPc r',
  ',IsCpo(r_1;r),',
  ',IsCpo(r_1;r),r_1 \\nPc r,'
);
t(
  '6d soft Is → r Pu already have',
  ',IsCpo(r_1;r),',
  ',IsCpo(r_1;r),r \\Pu,'
);

// Add r10 nPu and try fold with different approach: add r1 nPu via Cpo-property on bare? 
// After restore: add r1 nPu between Is and Cpo for fold — when does it work mid-formula?
t(
  '7 add r1 nPu after having r Pu',
  PREFIX + 'IsCpo(r_1;r),r \\Pu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + SUFFIX,
  PREFIX +
    'IsCpo(r_1;r),r \\Pu,r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' +
    SUFFIX
);

// Add r10 nPu; bubble; need Ps for transfer
t(
  '8 add r10 nPu',
  PREFIX + 'IsCpo(r_1;r),r \\Pu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + SUFFIX,
  PREFIX +
    'IsCpo(r_1;r),r \\Pu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\nPu,r_10 \\On' +
    SUFFIX
);

// Get r1 Pu: soft-3 style adds r Pu; convert with identical-80 using r1 Ps r
// We have r10 nPc r. Can we get r1 Ps r from Pc chain?
t(
  'Ps from hyp or connectivity',
  ',r_1 \\Pc r_10,r_10 \\nPc r,',
  ',r_1 \\Ps r,r_1 \\Pc r_10,r_10 \\nPc r,'
);
t(
  'add r1 Pu via R-i with r Pu present',
  ',IsCpo(r_1;r),r \\Pu,',
  ',IsCpo(r_1;r),r_1 \\Pu,r \\Pu,'
);

// fold with nPu after getting it somehow via transferring i nPu?
t(
  'transfer i nPu → r1 nPu with i Ps r1',
  ',\\In \\Ps i,i \\nPu,r_1 \\Ps i,',
  ',\\In \\Ps i,r_1 \\nPu,r_1 \\Ps i,'
);
t(
  'i Ps r1 create',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),',
  ',\\In \\Ps i,i \\nPu,i \\Ps r_1,IsCpo(i;r),'
);

console.log('\\nL0==?', L0.slice(0, 80));
console.log('R0==?', R0.slice(0, 80));
