import { just, hypFor } from './ch27-lab.ts';
const h = hypFor(55, 3);

// After parking Rcpoi left of IsCj
const L = ',IsCpo(i;r_1), Rcpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2),';
console.log(
  'drop',
  just(55, L, ',IsCpo(i;r_1), Rcpo(i;r_1), \\sim, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,', h) ??
    'FAIL'
);
console.log(
  'restore as IsCj Rcpoj P',
  just(
    55,
    ',IsCpo(i;r_1), Rcpo(i;r_1), \\sim, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
    ',IsCpo(i;r_1), Rcpo(i;r_1), IsCpo(j;r_2), Rcpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
    h
  ) ?? 'FAIL'
);

// Can we park Rcpoi next to IsCi from full state?
const full =
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),';
console.log(
  'Rcpoi past Rcpoj in full',
  just(
    55,
    full,
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),',
    h
  ) ?? 'FAIL'
);
