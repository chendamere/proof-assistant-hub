import { just, hypFor, fingerprint as fp } from './ch27-lab';

const hyp = hypFor(65);
const hop = (a: string, b: string) => just(65, a, b, hyp);
const show = (n: string, a: string, b: string) => console.log(n, hop(a, b) ?? 'FAIL');

const L = ',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),';

show('exp adj', ',i \\nPu, Rcpo(i;r),', ',i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),');
show(
  'exp with IsCpo between',
  ',i \\nPu, IsCpo(i;r), Rcpo(i;r),',
  ',i \\nPu, IsCpo(i;r), Cpo(r), r \\On, i \\On, Rcpo(i;r),'
);
show(
  'exp with In between',
  ',i \\nPu, \\In \\Pn i, Rcpo(i;r),',
  ',i \\nPu, \\In \\Pn i, Cpo(r), r \\On, i \\On, Rcpo(i;r),'
);
show(
  'Rcpo left past IsCpo',
  L,
  ',i \\nPu, \\In \\Pn i, Rcpo(i;r), IsCpo(i;r), &Fam(r),'
);
show(
  'Rcpo left past In',
  ',i \\nPu, \\In \\Pn i, Rcpo(i;r), IsCpo(i;r), &Fam(r),',
  ',i \\nPu, Rcpo(i;r), \\In \\Pn i, IsCpo(i;r), &Fam(r),'
);
show(
  'big: Rcpo next to nPu',
  L,
  ',i \\nPu, Rcpo(i;r), \\In \\Pn i, IsCpo(i;r), &Fam(r),'
);
show(
  'exp after',
  ',i \\nPu, Rcpo(i;r), \\In \\Pn i, IsCpo(i;r), &Fam(r),',
  ',i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r), \\In \\Pn i, IsCpo(i;r), &Fam(r),'
);

// After hyp, do we even need to go back through In Ps? Final is i nPu, In Ps, IsCpo, Rcpo, Fam
const final = ',i \\nPu, \\In \\Ps i, IsCpo(i;r), Rcpo(i;r), &Fam(r),';
show('direct final?', L, final);

// Reverse nsiin without expand: need On. create-next-prev?
show('create On', L, ',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\On, i \\Op,');
show('create On only', ',', ',i \\On, i \\Op,');
show(
  'add On via create in context',
  L,
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\On, i \\Op,'
);

// From L, move things to get nPu next to Rcpo gradually
show('IsCpo past Rcpo', L, ',i \\nPu, \\In \\Pn i, Rcpo(i;r), IsCpo(i;r), &Fam(r),');
show(
  'In past Rcpo',
  ',i \\nPu, \\In \\Pn i, Rcpo(i;r), IsCpo(i;r), &Fam(r),',
  ',i \\nPu, Rcpo(i;r), \\In \\Pn i, IsCpo(i;r), &Fam(r),'
);
