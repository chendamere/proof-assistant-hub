import { just, hypFor, fingerprint as fp } from './ch27-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/derivedBbTransition';

const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  const j = just(81, a, b, hyp);
  let der = false;
  try {
    der = matchesDerivedBbTransition(a, b);
  } catch {
    der = false;
  }
  console.log(n, j ?? 'null', 'derived=', der);
}

// Soft drop with various forms
t('drop', ',IsCpo(i;r),Rcpo(i;r),', ',IsCpo(i;r),');
t('drop fp', fp(',IsCpo(i;r),Rcpo(i;r),'), fp(',IsCpo(i;r),'));
t('add', ',IsCpo(i;r),', ',IsCpo(i;r),Rcpo(i;r),');

// Maybe need both sides with same context and soft allows subset
t(
  'drop Rcpo(i;r10) keeping Pu',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\Pu,'
);
t(
  'thm-R-i-null style',
  ',r_10 \\Pu,Rcpo(i;r_10),',
  ',r_10 \\Pu,'
);

// rcpo-54 then 52: get Is|Rcpo, soft drop
t(
  'after rcpo-54 contiguous drop',
  ',IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,r_1 \\On,',
  ',IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,'
);

// Use soft to null Rcpo(r1), reorder r1On next to rOn, restore, then fold with nPu
t(
  'soft null Rcpo(r1) from Is|Rcpo only',
  ',IsCpo(r_1;r),Rcpo(r_1;r),',
  ',IsCpo(r_1;r),'
);
