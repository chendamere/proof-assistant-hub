import { just, hypFor, fingerprint as fp } from './ch27-lab';

const hyp = hypFor(65);
// Can hyp fire with In Ps instead of In Pn?
console.log(
  'hyp In Ps?',
  just(
    65,
    ',\\In \\Ps i, IsCpo(i;r), &Fam(r), Rcpo(i;r),',
    ',\\In \\Ps i, IsCpo(i;r), Rcpo(i;r), &Fam(r),',
    hyp
  )
);

// From In Pn, IsCpo, nPu, Fam, Rcpo — park nPu using expand without Fam in the way
// Expand needs Fam BEFORE nPu for contract later. 
// Try: move Fam to after Rcpo using R-unification with only IsCpo context via ~ rule?
console.log(
  'sim Fam',
  just(
    65,
    ',IsCpo(i;r), &Fam(r), Rcpo(i;r),',
    ',\\sim, IsCpo(i;r), Rcpo(i;r), &Fam(r),'
  )
);

// rcpo-4 is IsCpo ~ IsCpo - reorder?
console.log(
  'with ~ and Fam',
  just(
    65,
    ',IsCpo(i;r), &Fam(r), Rcpo(i;r),',
    ',IsCpo(i;r), Rcpo(i;r), &Fam(r),'
  )
);

// Check assign-45 with IsCpo leading - Rcpo as R
console.log(
  'assign45+IsCpo',
  just(65, ',IsCpo(i;r), &Fam(r), Rcpo(i;r),', ',IsCpo(i;r), Rcpo(i;r), &Fam(r),')
);
console.log(
  'assign45+InPn',
  just(
    65,
    ',\\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),',
    ',\\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),'
  )
);

// The hyp works - confirm
console.log(
  'hyp plain',
  just(
    65,
    ',\\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),',
    ',\\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),',
    hyp
  )
);

// KEY: from In Pn, IsCpo, Fam, nPu, Rcpo — drop nPu via ~ rules?
console.log(
  'drop nPu via rcpo-41?',
  just(
    65,
    ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r),',
    ',\\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),',
    hyp
  )
);
console.log(
  'rcpo-41 bare',
  just(65, ',IsCpo(i;r), i \\nPu, Rcpo(i;r),', ',\\sim, i \\nPu,')
);
console.log(
  'rcpo-41 with Fam between',
  just(65, ',IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r),', ',\\sim, &Fam(r), i \\nPu,')
);

// After Fam/nPu swap: In Pn, IsCpo, nPu, Fam, Rcpo
// Drop via rcpo-41: IsCpo, nPu, Rcpo contiguous? Fam is between nPu and Rcpo.
// Move Fam left past IsCpo (rcpo-4 style): 
console.log(
  'Fam past IsCpo left',
  just(
    65,
    ',\\In \\Pn i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),',
    ',\\In \\Pn i, &Fam(r), IsCpo(i;r), i \\nPu, Rcpo(i;r),',
    hyp
  )
);
console.log(
  'IsCpo past Fam right from nPu state',
  just(
    65,
    ',\\In \\Pn i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),',
    ',\\In \\Pn i, i \\nPu, IsCpo(i;r), &Fam(r), Rcpo(i;r),',
    hyp
  )
);
// nPu past IsCpo with rcpo-10-like - need Cpo
console.log(
  'add Cpo then park nPu',
  just(
    65,
    ',\\In \\Pn i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),',
    ',\\In \\Pn i, IsCpo(i;r), i \\nPu, Cpo(r), &Fam(r), Rcpo(i;r),',
    hyp
  )
);
