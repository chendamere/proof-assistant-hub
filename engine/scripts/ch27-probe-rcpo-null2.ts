import { just, hypFor } from './ch27-lab';
import { checkInferenceRules } from '../../src/inferenceRules/checkInferenceRules';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

t('Rcpo-null r1', ',r_1 \\Pu,Rcpo(r_1;r),', ',r_1 \\Pu,');
t('Rcpo-null r wrong', ',r \\Pu,Rcpo(r_1;r),', ',r \\Pu,');
t('with Is before', ',IsCpo(r_1;r),r_1 \\Pu,Rcpo(r_1;r),', ',IsCpo(r_1;r),r_1 \\Pu,');
t(
  'Is|r1Pu|Rcpo|Cpo',
  ',IsCpo(r_1;r),r_1 \\Pu,Rcpo(r_1;r),Cpo(r),r \\On,',
  ',IsCpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,'
);
t('soft-3 first Pu', ',IsCpo(r_1;r),Rcpo(r_1;r),', ',IsCpo(r_1;r),r_1 \\Pu,Rcpo(r_1;r),');
t('soft-3 second Pu', ',IsCpo(r_1;r),Rcpo(r_1;r),', ',IsCpo(r_1;r),r \\Pu,Rcpo(r_1;r),');
t('soft-3 Is alone first', ',IsCpo(r_1;r),', ',IsCpo(r_1;r),r_1 \\Pu,');
t('soft-3 Is alone second', ',IsCpo(r_1;r),', ',IsCpo(r_1;r),r \\Pu,');
t('52 soft drop', ',IsCpo(r_1;r),Rcpo(r_1;r),', ',IsCpo(r_1;r),');
t('52 soft add', ',IsCpo(r_1;r),', ',IsCpo(r_1;r),Rcpo(r_1;r),');

const r = checkInferenceRules(
  ',IsCpo(i;r),Rcpo(i;r),',
  ',IsCpo(i;r),',
  ',IsCpo(i;r), Rcpo(i;r),',
  ',\\sim, IsCpo(i;r),'
);
console.log('direct 52', r.match, JSON.stringify(r.matchPosition));

const r2 = checkInferenceRules(
  ',IsCpo(r_1;r),Rcpo(r_1;r),',
  ',IsCpo(r_1;r),',
  ',IsCpo(i;r), Rcpo(i;r),',
  ',\\sim, IsCpo(i;r),'
);
console.log('direct 52 r1', r2.match);

// rcpo-24 hard drop
const r3 = checkInferenceRules(
  ',IsCpo(r_1;r),r_1 \\Pu,Rcpo(r_1;r),',
  ',IsCpo(r_1;r),r_1 \\Pu,',
  ',i \\Pu, Rcpo(i;r),',
  ',i \\Pu,'
);
console.log('rcpo-24 with Is', r3.match);

const r4 = checkInferenceRules(
  ',r_1 \\Pu,Rcpo(r_1;r),',
  ',r_1 \\Pu,',
  ',i \\Pu, Rcpo(i;r),',
  ',i \\Pu,'
);
console.log('rcpo-24 bare', r4.match);
