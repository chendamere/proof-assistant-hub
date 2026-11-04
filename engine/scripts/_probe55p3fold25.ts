import { just, hypFor, fingerprint } from './ch27-lab.ts';

const THM = 55;
const hyp = hypFor(THM, 3);

// Confirm rcpo-25 fold with passengers before and after
console.log(
  'rcpo-25 passengers both sides',
  just(
    THM,
    ',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),',
    ',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\nPu, Rcpo(i;r_1),',
    hyp
  )
);

console.log(
  'rcpo-25 IsCi between nPu and Cpo',
  just(
    THM,
    ',\\In \\Ps i, i \\nPu, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), IsCpo(j;r_2), Rcpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
    ',\\In \\Ps i, i \\nPu, IsCpo(i;r_1), Rcpo(i;r_1), IsCpo(j;r_2), Rcpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
    hyp
  )
);

// From In, i nPu, IsCi, Cpo, r1 On, IsCj, P, Rcpoj, i On, Rcpoi
// Try IsCi past nPu left via: first swap In past nPu?
console.log(
  'IsCi past nPu with In before',
  just(
    THM,
    ',\\In \\Ps i, i \\nPu, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1),',
    ',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1),',
    hyp
  )
);

console.log(
  'nPu past In first',
  just(
    THM,
    ',\\In \\Ps i, i \\nPu, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1),',
    ',i \\nPu, \\In \\Ps i, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1),',
    hyp
  )
);

console.log(
  'then IsCi past In (rcpo-13)',
  just(
    THM,
    ',i \\nPu, \\In \\Ps i, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1),',
    ',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, Cpo(r_1), r_1 \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1),',
    hyp
  )
);

console.log(
  'then IsCi past nPu (rcpo-4)',
  just(
    THM,
    ',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, Cpo(r_1), r_1 \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1),',
    ',IsCpo(i;r_1), i \\nPu, \\In \\Ps i, Cpo(r_1), r_1 \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1),',
    hyp
  )
);

// Now move IsCj, P, Rcpoj left past r1 On, Cpo, In, nPu to before IsCi
// Or move i On left past them to r1 On, then move them right past Rcpoi

console.log(
  'iOn left past Rcpoj',
  just(
    THM,
    ',IsCpo(i;r_1), i \\nPu, \\In \\Ps i, Cpo(r_1), r_1 \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1),',
    ',IsCpo(i;r_1), i \\nPu, \\In \\Ps i, Cpo(r_1), r_1 \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, i \\On, Rcpo(j;r_2), Rcpo(i;r_1),',
    hyp
  )
);

// Bubble i On left past P
console.log(
  'iOn past r1nPc',
  just(
    THM,
    ',IsCpo(i;r_1), i \\nPu, \\In \\Ps i, Cpo(r_1), r_1 \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, i \\On, Rcpo(j;r_2), Rcpo(i;r_1),',
    ',IsCpo(i;r_1), i \\nPu, \\In \\Ps i, Cpo(r_1), r_1 \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, i \\On, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
    hyp
  )
);
