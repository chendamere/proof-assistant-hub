import { just, hypFor, stepsFor, fingerprint as fp, checkPath } from './ch27-lab';
const hyp = hypFor(81, 1);
const L0 = fp(stepsFor(81, 'then', 1)[131]!);
const R0 = fp(stepsFor(81, 'then', 1)[132]!);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

const P =
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,';
const S = ',r_1 \\Os,&Tm(r_10),';

// L: ...|Is(r1)|Cpo|rOn|Rcpo(r1)|Cpo10|r10On|r1On|Os|Tm
// A: soft add r1 Pu at Rcpo(r1)
t(
  'A add r1 Pu at Rcpo',
  P + 'IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On' + S,
  P + 'IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\Pu,Cpo(r_10),r_10 \\On,r_1 \\On' + S
);
t(
  'A2 add r1 Pu before Rcpo',
  P + 'IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On' + S,
  P + 'IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\Pu,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On' + S
);
t(
  'A3 bare Rcpo mid +Pu',
  P + 'IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On' + S,
  P + 'IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\Pu,Rcpo(r_1;r),r_1 \\Pu,Cpo(r_10),r_10 \\On,r_1 \\On' + S
);

// Park Cpo first so Is|Rcpo contiguous, then add Pu via soft-3 style / R-i-result
t(
  'B1 park Cpo',
  P + 'IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On' + S,
  P + 'IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S
);
t(
  'B2 add r1 Pu after Rcpo via R-i-result',
  P + 'IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S,
  P + 'IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S
);
t(
  'B3 add r1 Pu before Rcpo',
  P + 'IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S,
  P + 'IsCpo(r_1;r),r_1 \\Pu,Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S
);

// After having r1Pu|Rcpo contiguous: drop
t(
  'C drop Rcpo',
  P + 'IsCpo(r_1;r),r_1 \\Pu,Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S,
  P + 'IsCpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S
);

// Move r1On next to rOn
t(
  'D r1On next to rOn',
  P + 'IsCpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S,
  P + 'IsCpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' + S
);

// Restore Rcpo after r1On
t(
  'E restore Rcpo',
  P + 'IsCpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' + S,
  P + 'IsCpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + S
);

// Need fold: need r1 nPu|Cpo|rOn|r1On|Rcpo. Have r1 Pu instead.
// Add r1 nPu? Or convert Pu→nPu? Or add nPu separately then fold?
t(
  'F add r1 nPu while r1 Pu present',
  P + 'IsCpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + S,
  P +
    'IsCpo(r_1;r),r_1 \\Pu,r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' +
    S
);

// Drop r1 Pu first then add nPu via Cpo-property
t(
  'G drop r1 Pu after restore (leave Rcpo)',
  P + 'IsCpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + S,
  P + 'IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + S
);
t(
  'G2 drop r1 Pu via R-i-result reverse with Rcpo',
  P + 'IsCpo(r_1;r),r_1 \\Pu,Rcpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' + S,
  P + 'IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' + S
);

// After drop Pu and have Cpo|rOn|r1On|Rcpo — add r10 nPu + Ps transfer
t(
  'H add r10 nPu',
  P + 'IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + S,
  P + 'IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\nPu,r_10 \\On' + S
);

// With r1 Pu still: Pc→Ps, then transfer nPu
t(
  'I Pc→Ps with r1Pu and r10Pu',
  P.replace('r_1 \\Pc r_10', 'r_1 \\Pu,r_10 \\Pu,r_1 \\Pc r_10') +
    'IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' +
    S,
  P.replace('r_1 \\Pc r_10', 'r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10') +
    'IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' +
    S
);

// Better: after C (dropped Rcpo), we have r1 Pu. Move Pu next to Pc, do Pc→Ps, add r10 nPu, transfer
t(
  'J with Pu at Pc: Pc→Ps',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pu,r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' +
    S,
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pu,r_1 \\Ps r_10,IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' +
    S
);
