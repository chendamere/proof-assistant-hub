import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

// Transitivity / chain for Ps
t('Pc chain to Ps', ',r_1 \\Pc r_10,r_10 \\Pc r,', ',r_1 \\Ps r,r_1 \\Pc r_10,r_10 \\Pc r,');
t('Pc + nPc', ',r_1 \\Pc r_10,r_10 \\nPc r,', ',r_1 \\Pc r,r_1 \\Pc r_10,r_10 \\nPc r,');
t('Pc + nPc → Ps', ',r_1 \\Pc r_10,r_10 \\nPc r,', ',r_1 \\Ps r,r_1 \\Pc r_10,r_10 \\nPc r,');

// soft add r10 Ps r from Is(i;r10)?
t('soft Is(i;r10) → r10 nPs r', ',IsCpo(i;r_10),', ',IsCpo(i;r_10),r_10 \\nPs r,');
t('soft Is(i;r10) → r10 Pu already have', ',IsCpo(i;r_10),', ',IsCpo(i;r_10),r \\Pu,');

// After soft r1 nPs r and soft r Pu: any rule?
// Search via trying common null-comparison
t('null-comp nPs with On', ',r_1 \\nPs r,r_1 \\On,r \\On,', ',r_1 \\Ps r,r_1 \\On,r \\On,');

// What if we soft-add r1 nPu via Cpo-property matching differently?
// thm-Cpo-property: Cpo(r) → ∼, r nPu. Instantiating r as r1 needs Cpo(r1).
t('need Cpo(r1)', ',Cpo(r_1),', ',Cpo(r_1),r_1 \\nPu,');

// Create Cpo(r1) from Is(r1)?
t('Is → Cpo(r1)', ',IsCpo(r_1;r),', ',IsCpo(r_1;r),Cpo(r_1),');
t('Is → Cpo(r)', ',IsCpo(r_1;r),', ',IsCpo(r_1;r),Cpo(r),');

// Expand Rcpo(r1) already expanded. 
// Fold path with i nPu: park Cpo|rOn next to i nPu|...|Rcpo(i)
// After hyp get Rcpo(i;r). Need In Pn for hyp 81:1.

// How to get In Pn from In Ps?
t('Ps→Pn', ',\\In \\Ps i,', ',\\In \\Pn i,');
t('with i On nsiin reverse', ',\\In \\Ps i,i \\On,', ',i \\On,\\In \\Pn i,');
t('nsiin forward', ',\\In \\Pn i,i \\On,', ',\\In \\Ps i,i \\On,');

// Check hyp exactly
import { hypFor as h } from './ch27-lab';
console.log('hyp', JSON.stringify(h(81, 1)));

// Soft ebn forbidden but maybe hard ebn?
t('ebn In', ',\\In \\Ps i,', ',\\In \\Ps i,i \\nPu,'); // already have nPu

// Approach: add r1 Pu via soft-3 on Is(r1;r1) - no.

// Wait - soft-3: Is(i;r) → ∼ r Pu. What if Is(r1;r1) or Is(r1;r_1)?
// We have Is(r1;r). Second index is r.

// soft add FIRST index Pu via other Is?
t('soft Is(i;r) → i Pu', ',IsCpo(i;r),', ',IsCpo(i;r),i \\Pu,');
t('soft Is(r1;r) → r1 Pu via R-i-result', ',IsCpo(r_1;r),', ',IsCpo(r_1;r),r_1 \\Pu,');

// Mid formula soft add r1 Pu via soft-3 style - only second index.
// BUT: soft Is → r1 nPc r10 worked with r10 as second? Instantiation of i nPc r with i=r1, r=r10 from Is(r1;r)? 
// That would require the rule to ignore that r10 ≠ r from IsCpo(r1;r). Soft matching is loose!

t('soft Is(r1;r) → r1 Pu mid with Cpo after', 
  ',IsCpo(r_1;r),Cpo(r),',
  ',IsCpo(r_1;r),r_1 \\Pu,Cpo(r),');
t('soft Is(r1;r) → r1 Pu mid with only Os after - no left',
  ',IsCpo(r_1;r),r_1 \\Os,',
  ',IsCpo(r_1;r),r_1 \\Pu,r_1 \\Os,');

// Try soft add r1 Pu from Is(i;r10) with i? 
t('soft Is(i;r10) → i Pu', ',IsCpo(i;r_10),', ',IsCpo(i;r_10),i \\Pu,');
t('soft Is(i;r10) → r10 Pu', ',IsCpo(i;r_10),', ',IsCpo(i;r_10),r_10 \\Pu,');

// CRITICAL: soft Is(r1;r) → r1 nPc r10 worked — second operand free?
// Then soft Is(r1;r) → r1 Pu as first-index free soft?
t('soft free first Pu mid full L',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),'
);
