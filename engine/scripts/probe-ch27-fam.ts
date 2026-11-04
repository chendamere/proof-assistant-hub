import { just, fingerprint as fp, ensure } from './ch27-lab';

function show(thm: number, a: string, b: string) {
  console.log(just(thm, a, b), '\n ', fp(a), '\n ', fp(b));
}

show(
  65,
  ',\\In \\Ps i, IsCpo(i;r), i \\nPu, &Fam(r), Cpo(r), r \\On, i \\On, Rcpo(i;r),',
  ',\\In \\Ps i, IsCpo(i;r), i \\nPu, Cpo(r), &Fam(r), r \\On, i \\On, Rcpo(i;r),'
);
show(
  65,
  ',\\In \\Ps i, IsCpo(i;r), i \\nPu, &Fam(r), Cpo(r), r \\On, i \\On, Rcpo(i;r),',
  ',\\In \\Ps i, IsCpo(i;r), i \\nPu, Cpo(r), r \\On, &Fam(r), i \\On, Rcpo(i;r),'
);
show(
  65,
  ',\\In \\Ps i, IsCpo(i;r), i \\nPu, &Fam(r), Cpo(r), r \\On, i \\On, Rcpo(i;r),',
  ',\\In \\Ps i, IsCpo(i;r), i \\nPu, Cpo(r), r \\On, i \\On, &Fam(r), Rcpo(i;r),'
);

// thm about Fam commute with Cpo?
import { theorems } from '../../src/data/theorems';
for (const t of theorems) {
  if (!t.leftSide.includes('&Fam') || !t.rightSide.includes('&Fam')) continue;
  if (!t.leftSide.includes('Cpo') && !t.rightSide.includes('Cpo')) continue;
  console.log(t.id, t.leftSide, '=>', t.rightSide);
}
