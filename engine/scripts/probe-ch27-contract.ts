import { just, hypFor, fingerprint as fp } from './ch27-lab';

const hyp = hypFor(65);

console.log(
  'contract with Fam before nPu',
  just(
    65,
    ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),',
    ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r),',
    hyp
  )
);
console.log(
  'contract with Fam after nPu',
  just(
    65,
    ',\\In \\Ps i, IsCpo(i;r), i \\nPu, &Fam(r), Cpo(r), r \\On, i \\On, Rcpo(i;r),',
    ',\\In \\Ps i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),',
    hyp
  )
);
console.log(
  'contract bare',
  just(
    65,
    ',i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),',
    ',i \\nPu, Rcpo(i;r),',
    hyp
  )
);
console.log(
  'expand reverse check',
  just(
    65,
    ',i \\nPu, Rcpo(i;r),',
    ',i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),',
    hyp
  )
);

// Path: from after 01end+expand, Fam is after IsCpo before nPu in step1 style
// steps[1] = In Ps, IsCpo, Fam, i nPu, Rcpo - BEFORE expand!
// Skip expand entirely; go to In Pn with Fam before Rcpo; apply hyp; done?

console.log('\n--- no-expand path ---');
const s1 = ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r),';
// get to In Pn, IsCpo, Fam, Rcpo with i nPu around
console.log(
  'need On for nsiin - add On via expand still?',
  just(65, s1, ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, i \\On, Rcpo(i;r),', hyp)
);

// From definition, i nPu, Rcpo expands to include On. So we need expand for nsiin.
// Contract after hyp.

// Alternative: use next-order rules that convert In Ps to In Pn differently?
console.log(
  'In Ps to Pn other',
  just(65, ',\\In \\Ps i,', ',\\In \\Pn i,', hyp)
);

import { theorems } from '../../src/data/theorems';
for (const t of theorems) {
  if (t.leftSide.includes('\\In \\Ps') && t.rightSide.includes('\\In \\Pn')) {
    console.log(t.id, t.leftSide, '=>', t.rightSide);
  }
}
