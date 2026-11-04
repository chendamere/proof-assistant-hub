import { just, hypFor } from './ch27-lab.ts';
const h = hypFor(55, 3);
console.log(
  'exact first step',
  just(
    55,
    ',IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
    ',IsCpo(i;r_1), i \\nPc r_2, IsCpo(j;r_2), j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
    h
  ) ?? 'FAIL'
);
console.log(
  'without Rcpoi',
  just(
    55,
    ',IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2),',
    ',IsCpo(i;r_1), i \\nPc r_2, IsCpo(j;r_2), j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2),',
    h
  ) ?? 'FAIL'
);
console.log(
  'jump all P',
  just(
    55,
    ',IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
    ',IsCpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1),',
    h
  ) ?? 'FAIL'
);
console.log(
  'with full left context',
  just(
    55,
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1),',
    h
  ) ?? 'FAIL'
);
console.log(
  'jump all P no left',
  just(
    55,
    ',IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
    ',IsCpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1),',
    h
  ) ?? 'FAIL'
);
