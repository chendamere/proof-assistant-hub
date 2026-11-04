import { just, hypFor, fingerprint, ensure } from './ch27-lab.ts';
const h = hypFor(55, 3);

const L =
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),';
const R =
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1),';
console.log('IsCj past P in context', just(55, L, R, h) ?? 'FAIL');

// stepwise
const steps = [
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), i \\nPc r_2, IsCpo(j;r_2), j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), i \\nPc r_2, j \\nPc r_1, IsCpo(j;r_2), r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1),',
];
let cur = L;
for (const s of steps) {
  const j = just(55, cur, s, h);
  console.log(j ?? 'FAIL', fingerprint(s).slice(0, 80));
  if (!j) {
    // adj
    break;
  }
  cur = s;
}

// fold forms after IsCj past P
const after = steps[2]!;
const folds = [
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1),',
];
console.log(
  'fold with P before IsCj',
  just(
    55,
    ',i \\nPu, Cpo(r_1), r_1 \\On, i \\On, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1),',
    ',i \\nPu, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1),',
    h
  ) ?? 'FAIL'
);
console.log(
  'fold IsCj Rcpoj before trio P after Rcpoi',
  just(
    55,
    ',IsCpo(j;r_2), Rcpo(j;r_2), i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
    ',IsCpo(j;r_2), Rcpo(j;r_2), i \\nPu, Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
    h
  ) ?? 'FAIL'
);
