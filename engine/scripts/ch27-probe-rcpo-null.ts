import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

// thm-Rcpo-null: i Pu, Rcpo(i;r) → i Pu
t('Rcpo-null r1', ',r_1 \\Pu,Rcpo(r_1;r),', ',r_1 \\Pu,');
t('Rcpo-null r', ',r \\Pu,Rcpo(r_1;r),', ',r \\Pu,'); // wrong index - shouldn't match
t('with Is before', ',IsCpo(r_1;r),r_1 \\Pu,Rcpo(r_1;r),', ',IsCpo(r_1;r),r_1 \\Pu,');
t(
  'with Is|r1Pu|Rcpo|Cpo',
  ',IsCpo(r_1;r),r_1 \\Pu,Rcpo(r_1;r),Cpo(r),r \\On,',
  ',IsCpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,'
);

// Soft-3 adds r Pu not r1 Pu. Need r1 Pu for Rcpo-null of Rcpo(r1).
// Get r1 Pu: soft R-i-result only bare Is. Soft-3 with first index?
t(
  'soft-3 add FIRST index Pu?',
  ',IsCpo(r_1;r),Rcpo(r_1;r),',
  ',IsCpo(r_1;r),r_1 \\Pu,Rcpo(r_1;r),'
);
t(
  'soft-3 add second index Pu',
  ',IsCpo(r_1;r),Rcpo(r_1;r),',
  ',IsCpo(r_1;r),r \\Pu,Rcpo(r_1;r),'
);

// Park Is past Rcpo, add r1 Pu somehow at empty-left of Pu|Rcpo
t(
  'park Is past Rcpo then null',
  ',Cpo(r),r \\On,Rcpo(r_1;r),IsCpo(r_1;r),',
  ',Cpo(r),r \\On,Rcpo(r_1;r),IsCpo(r_1;r),r_1 \\Pu,'
);

// Soft rcpo-52 drop — check if available before thm 81
t('52 soft drop', ',IsCpo(r_1;r),Rcpo(r_1;r),', ',IsCpo(r_1;r),');
t('52 soft add', ',IsCpo(r_1;r),', ',IsCpo(r_1;r),Rcpo(r_1;r),');

// indexFor(81) only rules with pos < 81. Is rcpo-52 theorem index 52 or 53?
// theorems.ts says theoremIndex from chapter - recursive-function-rcpo-52 should be available for thm 81.

// Maybe soft sim rules need the transition to include soft marker in check?
// Try checkInferenceRules directly for rcpo-52
import { checkInferenceRules } from '../src/inferenceRules/checkInferenceRules';
const r = checkInferenceRules(
  ',IsCpo(i;r),Rcpo(i;r),',
  ',IsCpo(i;r),',
  ',IsCpo(i;r), Rcpo(i;r),',
  ',\\sim, IsCpo(i;r),'
);
console.log('direct 52 check', r.match, r.matchPosition);

const r2 = checkInferenceRules(
  ',IsCpo(i;r),Rcpo(i;r),',
  ',IsCpo(i;r),',
  ',IsCpo(i;r),Rcpo(i;r),',
  ',IsCpo(i;r),'
);
console.log('hard 52 check', r2.match);
