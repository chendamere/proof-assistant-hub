import { just, hypFor, fingerprint as fp } from './ch27-lab';

const hyp = hypFor(65);
const show = (a: string, b: string) => console.log(just(65, a, b, hyp), '\n ', fp(a), '\n ', fp(b));

const afterContract = ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r),';

show(afterContract, ',\\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r), i \\nPu,');
show(afterContract, ',\\In \\Pn i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),');
show(
  ',\\In \\Pn i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),',
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r), i \\nPu,'
);
show(
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r), i \\nPu,',
  ',\\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\nPu,'
);
show(
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),',
  ',\\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),'
);

// After hyp, reverse to In Ps
const afterHyp = ',\\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\nPu,';
show(afterHyp, ',\\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, i \\On,');
show(
  ',\\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, i \\On,',
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), Cpo(r), r \\On, i \\On,'
);

// reverse nsiin: i On, In Pn -> In Ps, i On  is the reverse of next-order-35
show(',i \\On, \\In \\Pn i,', ',\\In \\Ps i, i \\On,');
show(
  ',i \\nPu, i \\On, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),',
  ',i \\nPu, \\In \\Ps i, i \\On, IsCpo(i;r), Rcpo(i;r), &Fam(r),'
);
