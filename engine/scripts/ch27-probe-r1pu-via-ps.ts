import { just, hypFor, stepsFor, fingerprint as fp } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, fp(a), fp(b), hyp) ?? 'null');
}

t('r1 Ps r10, r10 Pu → r1 Pu',
  ',r_1 \\Ps r_10,r_10 \\Pu,',
  ',r_1 \\Ps r_10,r_1 \\Pu,');
t('r1 Ps r10, r10 Pu → r1 Pu keep r10',
  ',r_1 \\Ps r_10,r_10 \\Pu,',
  ',r_1 \\Ps r_10,r_1 \\Pu,r_10 \\Pu,');
t('r1 Ps r, r Pu → r1 Pu',
  ',r_1 \\Ps r,r \\Pu,',
  ',r_1 \\Ps r,r_1 \\Pu,');

// To get r1 Ps r10: need r1 Pu and r10 Pu with Pc — chicken egg for r1 Pu!
// Unless soft add r1 Ps r10 somehow
t('soft Is(r1) → r1 Ps r10', ',IsCpo(r_1;r),', ',IsCpo(r_1;r),r_1 \\Ps r_10,');

// soft add r1 nPs r10
t('soft Is(r1) → r1 nPs r10', ',IsCpo(r_1;r),', ',IsCpo(r_1;r),r_1 \\nPs r_10,');
t('soft mid nPs r10',
  ',IsCpo(r_1;r),Cpo(r),',
  ',IsCpo(r_1;r),r_1 \\nPs r_10,Cpo(r),');

// Connectivity undup: have Pc, soft add Ps?
t('add Ps alongside Pc',
  ',r_1 \\Pc r_10,r_10 \\Pu,r_1 \\Pu,',
  ',r_1 \\Pc r_10,r_1 \\Ps r_10,r_10 \\Pu,r_1 \\Pu,');

// Hard: get r1 Pu from soft Is(r1;r1) — no.

// WHAT IF: soft-3 on Is(r1;r) gives r Pu. Soft-1 gives r1 nPc r.
// Use r1 nPc r + r Pu with something → ?

// Look at identical-80 pattern exactly
import { theorems } from '../../src/data/theorems';
const id80 = theorems.filter((x) => x.id.includes('identical-node-comparison-80') || x.id.includes('isjjui'));
console.log(id80.slice(0,3).map((x) => ({ id: x.id, L: x.leftSide, R: x.rightSide })));
const id81 = theorems.filter((x) => x.id.includes('identical-node-comparison-81') || x.id.includes('isjjnu'));
console.log(id81.slice(0,3).map((x) => ({ id: x.id, L: x.leftSide, R: x.rightSide })));

// Alternative fold path: park r1 On next to r On WITHOUT dropping Rcpo
// by parking Rcpo(r1) to the RIGHT of r1 On (rcpo-54 style reverse / Ot swap)
t('Rcpo past r1On — already null. Park Cpo10|r10On past r1On first, then?',
  ',Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,',
  ',Rcpo(r_1;r),r_1 \\On,Cpo(r_10),r_10 \\On,');
t('r1On left past Cpo10|r10On then past Rcpo',
  ',Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,',
  ',Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,Cpo(r_10),r_10 \\On,');

// Soft null Rcpo via rcpo-52 using Rq in TeX - if checker won't, use thm-Rcpo-null with r1 Pu from:
// Isolate Rcpo alone at ABSOLUTE start of formula, R-i-result add Pu, then null
t('Rcpo at absolute start +Pu',
  ',Rcpo(r_1;r),',
  ',Rcpo(r_1;r),r_1 \\Pu,');
t('move Rcpo(r1) to absolute start of L',
  fp(stepsFor(81, 'then', 1)[131]!),
  ',Rcpo(r_1;r),\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),'
);
