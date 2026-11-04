import { just, hypFor, fingerprint, ensure } from './ch27-lab.ts';

const THM = 55;
const hyp = hypFor(THM, 3);

// Reorder P so IsCj is next to j nPc or r1 nPc instead of i nPc
const base =
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),';

console.log(
  'swap inPc jnPc',
  just(
    THM,
    base,
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), j \\nPc r_1, i \\nPc r_2, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
    hyp
  )
);

console.log(
  'IsCj past jnPc',
  just(
    THM,
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), j \\nPc r_1, i \\nPc r_2, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), j \\nPc r_1, IsCpo(j;r_2), i \\nPc r_2, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
    hyp
  )
);

console.log(
  'IsCj past r1nPc (after reorder)',
  just(
    THM,
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), r_1 \\nPc r_2, i \\nPc r_2, j \\nPc r_1, Rcpo(j;r_2), Rcpo(i;r_1),',
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), r_1 \\nPc r_2, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, Rcpo(j;r_2), Rcpo(i;r_1),',
    hyp
  )
);

// Can we get r1 nPc next to IsCj?
console.log(
  'r1nPc left to IsCj',
  just(
    THM,
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, r_1 \\nPc r_2, j \\nPc r_1, Rcpo(j;r_2), Rcpo(i;r_1),',
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), r_1 \\nPc r_2, i \\nPc r_2, j \\nPc r_1, Rcpo(j;r_2), Rcpo(i;r_1),',
    hyp
  )
);

// Try IsCj past Cpo?
console.log(
  'IsCj past Cpo(r1) when adjacent',
  just(
    THM,
    ',i \\nPu, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), Cpo(r_1), r_1 \\On, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
    ',i \\nPu, \\In \\Ps i, i \\On, IsCpo(i;r_1), Cpo(r_1), IsCpo(j;r_2), r_1 \\On, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
    hyp
  )
);

// Drop Rcpoi instead? Then fold differently?
console.log(
  'drop Rcpoi with IsCi Rcpoi contig and iOn',
  just(
    THM,
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), IsCpo(i;r_1), Rcpo(i;r_1), i \\On,',
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), \\sim, IsCpo(i;r_1), i \\On,',
    hyp
  )
);

// Actually drop needs IsC, Rcpo, i On, other Rcpo pattern from p2:
// IsCj, Rcpoj, i On, Rcpoi → ~, IsCj, i On, Rcpoi
// For Rcpoi: IsCi, Rcpoi, ??? need something after?

console.log(
  'drop Rcpoi p2-style IsCi Rcpoi jOn? no',
  just(
    THM,
    ',\\In \\Ps i, i \\nPu, IsCpo(j;r_2), Cpo(r_1), r_1 \\On, IsCpo(i;r_1), Rcpo(i;r_1), j \\On, Rcpo(j;r_2),',
    ',\\In \\Ps i, i \\nPu, IsCpo(j;r_2), Cpo(r_1), r_1 \\On, \\sim, IsCpo(i;r_1), j \\On, Rcpo(j;r_2),',
    hyp
  )
);
