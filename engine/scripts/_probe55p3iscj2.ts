import { just, hypFor, fingerprint } from './ch27-lab.ts';

const THM = 55;
const hyp = hypFor(THM, 3);

// Before hyp: Rcpoi, Rcpoj — try IsCj past P
const pre =
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),';
console.log(
  'IsCj past inPc pre-hyp',
  just(
    THM,
    pre,
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), i \\nPc r_2, IsCpo(j;r_2), j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),',
    hyp
  )
);

// Without IsCi nearby
console.log(
  'IsCj past inPc no IsCi',
  just(
    THM,
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),',
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, i \\nPc r_2, IsCpo(j;r_2), j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),',
    hyp
  )
);

// Park IsCi after Rcpoj
console.log(
  'IsCj past inPc IsCi after Rcpos',
  just(
    THM,
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2), IsCpo(i;r_1),',
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, i \\nPc r_2, IsCpo(j;r_2), j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2), IsCpo(i;r_1),',
    hyp
  )
);

// Park nPu right of IsCj
console.log(
  'IsCj past inPc nPu parked right of IsCj',
  just(
    THM,
    ',Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPu, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),',
    ',Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), i \\nPu, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),',
    hyp
  )
);
console.log(
  'IsCj past inPc after parking nPu between IsCs?',
  just(
    THM,
    ',Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), i \\nPu, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),',
    ',Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), i \\nPu, i \\nPc r_2, IsCpo(j;r_2), j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),',
    hyp
  )
);

// Try skip-dup: drop duplicate somehow? Or move Rcpoj via IndependentItemReorder past P going left when i On is after Rcpoj
console.log(
  'Rcpoj left past r1nPc with iOn after Rcpoi',
  just(
    THM,
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1), i \\On,',
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, Rcpo(j;r_2), r_1 \\nPc r_2, Rcpo(i;r_1), i \\On,',
    hyp
  )
);

// What if we unfold Rcpoj first so we have Cpo(r2)? Then fold differently?
console.log(
  'unfold Rcpoj',
  just(
    THM,
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, j \\nPu, Cpo(r_2), r_2 \\On, j \\On, Rcpo(j;r_2), Rcpo(i;r_1),',
    hyp
  )
);
