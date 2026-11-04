import { just, hypFor } from './ch27-lab';
import { buildRuleIndex, getRulesForTransition } from '../src/inferenceRules/ruleIndex';
import fs from 'fs';

// How does indexFor work - replicate
const CHAPTER = 'Recursive_Function_Rcpo';
const all = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
// Look at ch27-lab for how rules loaded
import { ensure, fingerprint as fp } from './ch27-lab';

const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

// Soft drops that work vs 52
t('soft drop r Pu (rcpo-3 reverse)', ',IsCpo(i;r),r \\Pu,', ',IsCpo(i;r),');
t('soft drop nPc', ',IsCpo(i;r),i \\nPc r,', ',IsCpo(i;r),');
t('soft drop Rcpo-52', ',IsCpo(i;r),Rcpo(i;r),', ',IsCpo(i;r),');
t('soft drop Rcpo-52 spaces', ',IsCpo(i;r), Rcpo(i;r),', ',IsCpo(i;r),');

// Soft add Rcpo via 52 reverse
t('soft add Rcpo-52', ',IsCpo(i;r),', ',IsCpo(i;r),Rcpo(i;r),');

// Compare with rcpo-26 which is also soft Is|Rcpo?
t('rcpo-26?', ',IsCpo(i;r),Rcpo(i;r),', ',IsCpo(i;r),Cpo(r),r \\On,i \\On,Rcpo(i;r),');
