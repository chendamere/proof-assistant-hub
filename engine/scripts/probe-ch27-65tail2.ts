import { just, hypFor, fingerprint as fp } from './ch27-lab';

const hyp = hypFor(65);
const show = (a: string, b: string) => console.log(just(65, a, b, hyp) ?? 'FAIL', '::', fp(b).slice(0, 70));

const base = ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r),';
show(base, ',\\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r), i \\nPu,');
show(base, ',\\In \\Pn i, IsCpo(i;r), i \\nPu, Rcpo(i;r), &Fam(r),');
show(base, ',\\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\nPu,');

// Rcpo past nPu alone
show(',i \\nPu, Rcpo(i;r),', ',Rcpo(i;r), i \\nPu,');
show(',&Fam(r), i \\nPu, Rcpo(i;r),', ',&Fam(r), Rcpo(i;r), i \\nPu,');
show(',IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r),', ',IsCpo(i;r), &Fam(r), Rcpo(i;r), i \\nPu,');

// Expand, move Rcpo adjacent to Fam, contract nPu side
show(
  base,
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),'
);
const exp = ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),';
// move Rcpo left past On, Cpo to Fam
show(exp, ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, Rcpo(i;r), i \\On,');
show(
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, Rcpo(i;r), i \\On,',
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), Rcpo(i;r), r \\On, i \\On,'
);
show(
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), Rcpo(i;r), r \\On, i \\On,',
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r), Cpo(r), r \\On, i \\On,'
);
show(
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r), Cpo(r), r \\On, i \\On,',
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r), i \\nPu, Cpo(r), r \\On, i \\On,'
);

// After Fam, Rcpo contiguous with nPu after - hyp then drop Cpo block?
show(
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r), i \\nPu, Cpo(r), r \\On, i \\On,',
  ',\\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, i \\On,'
);
show(
  ',\\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, i \\On,',
  ',\\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\nPu,'
);
