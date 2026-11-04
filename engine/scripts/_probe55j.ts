import { just, hypFor } from './ch27-lab.ts';
const h = hypFor(55, 2);
const L = ',i \\nPu, IsCpo(i;r), \\In \\Ps i, IsCpo(j;r), Cpo(r), r \\On, i \\On, Rcpo(i;r), Rcpo(j;r),';
const cands = [
  ',i \\nPu, IsCpo(i;r), \\In \\Ps i, Cpo(r), IsCpo(j;r), r \\On, i \\On, Rcpo(i;r), Rcpo(j;r),',
  ',i \\nPu, IsCpo(i;r), IsCpo(j;r), \\In \\Ps i, Cpo(r), r \\On, i \\On, Rcpo(i;r), Rcpo(j;r),',
  ',i \\nPu, IsCpo(i;r), \\In \\Ps i, IsCpo(j;r), r \\On, Cpo(r), i \\On, Rcpo(i;r), Rcpo(j;r),',
  ',i \\nPu, IsCpo(i;r), \\In \\Ps i, IsCpo(j;r), Cpo(r), i \\On, r \\On, Rcpo(i;r), Rcpo(j;r),',
  ',i \\nPu, IsCpo(i;r), Cpo(r), \\In \\Ps i, IsCpo(j;r), r \\On, i \\On, Rcpo(i;r), Rcpo(j;r),',
  // skip IsCpo(j) to after i On via multi? try In first
  ',i \\nPu, IsCpo(i;r), IsCpo(j;r), Cpo(r), \\In \\Ps i, r \\On, i \\On, Rcpo(i;r), Rcpo(j;r),',
];
for (const R of cands) {
  console.log(just(55, L, R, h) ?? 'FAIL', R.slice(0, 80));
}
