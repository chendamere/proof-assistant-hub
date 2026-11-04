import { just, hypFor, fingerprint as fp } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, fp(a), fp(b), hyp) ?? 'null');
}

t('Is|In|Cpo',
  ',IsCpo(i;r),\\In \\Pn i,Cpo(r),',
  ',\\In \\Pn i,IsCpo(i;r),Cpo(r),');
t('Is(r1)|Pc|nPc|Is|In|Cpo',
  ',IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,Cpo(r),',
  ',IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r),Cpo(r),');
t('with i nPu left',
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,Cpo(r),r \\On,i \\On,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r),Cpo(r),r \\On,i \\On,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),');

// After step7: Is|In|iOn|Cpo|rOn|Is10 — try Is past In
t('Is|In|iOn after step7-like',
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,i \\On,Cpo(r),r \\On,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r),i \\On,Cpo(r),r \\On,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),');

// Soft-4 Is past In needs empty LEFT. Is(r1) blocks? But fragment with Is(r1)|Pc|nPc left worked!
// Difference in full: maybe Rcpo at end? Compare fp of working fragment vs failing full prefix.

// Try drop both Rcpos temporarily via front-null, reorder Is, restore
// First: soft-3 r Pu at Is(i;r) adds r Pu; doesn't help Rcpo(i).

// Get i Pu: move Is(i) to ABSOLUTE END alone (past Tm), formula ends with Is only
t('Is past Tm to very end',
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(i;r),',
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(i;r),');

// Already at end. Split formula: can we soft-null everything left into a unit?
// Try: use Bb focus? Too heavy.

// NEW: soft drop of Rcpo via rcpo-52 - check with sim.ts directly
import { theorems } from '../../src/data/theorems';
const r52 = theorems.find((x) => x.id.includes('rcpo-52'))!;
console.log('52', r52.leftSide, r52.rightSide);

import { checkInferenceRules } from '../src/inferenceRules';
const r = checkInferenceRules(
  ',IsCpo(i;r), Rcpo(i;r),',
  ',IsCpo(i;r),',
  r52.leftSide,
  r52.rightSide
);
console.log('check', r.match, r.error, r.matchPosition);

// Try without spaces
const r2 = checkInferenceRules(
  ',IsCpo(i;r),Rcpo(i;r),',
  ',IsCpo(i;r),',
  ',IsCpo(i;r),Rcpo(i;r),',
  ',\\sim,IsCpo(i;r),'
);
console.log('check2', r2.match, r2.error);

// Maybe soft only works one way and reverse needs different - try as soft ADD of missing by going B→A with rule reversed in getRules
const r3 = checkInferenceRules(
  ',IsCpo(i;r),',
  ',IsCpo(i;r),Rcpo(i;r),',
  r52.leftSide,
  r52.rightSide
);
console.log('check3 reverse dirs', r3.match, r3.error);
