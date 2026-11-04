import { just, hypFor, fingerprint as fp } from './ch27-lab';
import fs from 'fs';

const hyp = hypFor(65);
const hop = (a: string, b: string) => just(65, a, b, hyp);

const path: string[] = [',i \\nPu, \\In \\Ps i, IsCpo(i;r), &Fam(r), Rcpo(i;r),'];
function step(next: string, label: string) {
  const j = hop(path[path.length - 1]!, next);
  console.log(label, j ?? 'FAIL');
  if (!j) {
    console.log(' L', fp(path[path.length - 1]!));
    console.log(' R', fp(next));
    throw new Error(label);
  }
  path.push(next);
}

// 0->1 gradual
step(',i \\nPu, IsCpo(i;r), \\In \\Ps i, &Fam(r), Rcpo(i;r),', 'p1');
step(',IsCpo(i;r), i \\nPu, \\In \\Ps i, &Fam(r), Rcpo(i;r),', 'p2');
step(',IsCpo(i;r), \\In \\Ps i, i \\nPu, &Fam(r), Rcpo(i;r),', 'p3');
step(',\\In \\Ps i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),', 'p4');
step(',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r),', 'p5');
step(
  ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),',
  'exp'
);

// Follow thm27: bubble to get Cpo,r On LEFT of In, with In Ps, i On, IsCpo then nsiin
// Want Fam to stay with ... IsCpo, Fam ... near Rcpo for hyp after.
// Strategy: move i On left to after In; IsCpo past On; nsiin; restore On; contract; clear nPu between IsCpo and Fam.

for (const n of [
  ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), i \\On, r \\On, Rcpo(i;r),',
  ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, i \\On, Cpo(r), r \\On, Rcpo(i;r),',
  ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\On, i \\nPu, Cpo(r), r \\On, Rcpo(i;r),',
  ',\\In \\Ps i, IsCpo(i;r), i \\On, &Fam(r), i \\nPu, Cpo(r), r \\On, Rcpo(i;r),',
  // Pattern 3: In Ps, IsCpo, i On → In Ps, i On, IsCpo
  ',\\In \\Ps i, i \\On, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, Rcpo(i;r),',
])
  step(n, 'pre');

step(',i \\On, \\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, Rcpo(i;r),', 'nsiin');

// restore i On next to Cpo,r On for contract
for (const n of [
  ',\\In \\Pn i, i \\On, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, Rcpo(i;r),',
  ',\\In \\Pn i, IsCpo(i;r), i \\On, &Fam(r), i \\nPu, Cpo(r), r \\On, Rcpo(i;r),',
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\On, i \\nPu, Cpo(r), r \\On, Rcpo(i;r),',
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, i \\On, Cpo(r), r \\On, Rcpo(i;r),',
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), i \\On, r \\On, Rcpo(i;r),',
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),',
])
  step(n, 'OnR');

step(',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r),', 'contract');

// Get IsCpo, Fam, Rcpo contiguous: move nPu left past IsCpo and In
// First: Fam past nPu → IsCpo, nPu, Fam, Rcpo
step(',\\In \\Pn i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),', 'Fam/nPu');

// nPu past IsCpo?
console.log(
  'nPu past IsCpo?',
  hop(
    ',\\In \\Pn i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),',
    ',\\In \\Pn i, i \\nPu, IsCpo(i;r), &Fam(r), Rcpo(i;r),'
  )
);
// IsCpo past nPu (reverse of above direction we want)
console.log(
  'rcpo-10 style with Fam',
  hop(
    ',\\In \\Pn i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),',
    ',\\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r), i \\nPu,'
  )
);
console.log(
  'park: nPu past Fam and Rcpo via rcpo-41 after Fam past Rcpo bare?',
  hop(
    ',\\In \\Pn i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),',
    ',\\In \\Pn i, IsCpo(i;r), i \\nPu, Rcpo(i;r), &Fam(r),'
  )
);

// Try park nPu to the right of everything using expand
step(
  ',\\In \\Pn i, IsCpo(i;r), i \\nPu, &Fam(r), Cpo(r), r \\On, i \\On, Rcpo(i;r),',
  're-exp'
);
// Now Fam is before Cpo again - move Fam right past Ons only if we move Cpo left of Fam first... 

// Alternative from Fam/nPu state: use rcpo-41 on IsCpo,nPu,Rcpo by parking Fam at end
// Can't get Fam past Rcpo.

// From contract state In Pn, IsCpo, Fam, nPu, Rcpo — try hyp with nPu AFTER Rcpo by swapping Rcpo left past nPu using function with IsCpo
console.log(
  'rcpo-41 from Fam before nPu - need Fam not between',
  hop(
    ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r),',
    ',\\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r), i \\nPu,'
  )
);

// LAST RESORT: apply hyp incorrectly positioned? 
console.log(
  'hyp with nPu between Fam and Rcpo?',
  hop(
    ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r),',
    ',\\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\nPu,'
  )
);
console.log(
  'hyp with nPu between IsCpo and Fam?',
  hop(
    ',\\In \\Pn i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),',
    ',\\In \\Pn i, IsCpo(i;r), i \\nPu, Rcpo(i;r), &Fam(r),'
  )
);
