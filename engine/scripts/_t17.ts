import { just, hypFor } from './ch27-lab.ts';
const h = hypFor(55, 3);
console.log(
  'fold with IsCj P Rcpoj after Rcpoi',
  just(
    55,
    ',i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2),',
    ',i \\nPu, Rcpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2),',
    h
  ) ?? 'FAIL'
);
console.log(
  'fold with everything after',
  just(
    55,
    ',i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), \\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2),',
    ',i \\nPu, Rcpo(i;r_1), \\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2),',
    h
  ) ?? 'FAIL'
);
console.log(
  'from post-hyp: move Rcpoi left past Rcpoj P IsCj to after i On',
  'see build'
);

// Can we get i On next to Rcpoi with only Cpo,r1 On,nPu before, and rest after?
// From: i nPu, Cpo, r1 On, In, i On, IsCi, IsCj, P, Rcpoj, Rcpoi
// Move Rcpoi left past Rcpoj, P, IsCj, IsCi, In to after i On:
// Target: i nPu, Cpo, r1 On, In, i On, Rcpoi, IsCi, IsCj, P, Rcpoj

console.log(
  'Rcpoi past Rcpoj alone with P IsCj before',
  just(
    55,
    ',IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
    ',IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),',
    h
  ) ?? 'FAIL'
);
