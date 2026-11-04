import { just, fingerprint as fp, stepsFor, checkPath } from './ch27-lab';
import fs from 'fs';

const hop = (a: string, b: string) => just(70, a, b, null);
const show = (n: string, a: string, b: string) => console.log(n, hop(a, b) ?? 'FAIL');
const flat = stepsFor(70, 'flat');
console.log('flat n=', flat.length);
flat.forEach((s, i) => console.log(i, fp(s)));

console.log('\n-- insert Rcpo probes --');
show(
  'thm69 direct',
  ',IsCpo(i;r), i \\Os, &Tm(r),',
  ',IsCpo(i;r), Rcpo(i;r), i \\Os, &Tm(r),'
);
show('thm68', ',&Tm(r),', ',Cpo(r), r \\On, &Tm(r),');
show('thm67', ',&Tm(r),', ',Cpo(r), &Tm(r),');
show('release', ',i \\Os,', ',i \\On, i \\Os,');
show(
  'form Rcpo from Cpo Ons',
  ',IsCpo(i;r), i \\On, i \\Os, Cpo(r), r \\On, &Tm(r),',
  ',IsCpo(i;r), Rcpo(i;r), i \\Os, &Tm(r),'
);
show(
  'form with both Ons',
  ',IsCpo(i;r), i \\Os, Cpo(r), r \\On, i \\On, &Tm(r),',
  ',IsCpo(i;r), Rcpo(i;r), i \\Os, &Tm(r),'
);
show(
  'rcpo-25 reverse no prior',
  ',i \\nPu, Cpo(r), r \\On, i \\On,',
  ',i \\nPu, Rcpo(i;r),'
);
show(
  'Bb if expand',
  ',Rcpo(i;r),',
  ',Cpo(r), r \\On, i \\On, Rcpo(i;r),'
);
show(
  'create+ Pu path?',
  ',IsCpo(i;r), i \\Os, &Tm(r),',
  ',IsCpo(i;r), i \\Pu, i \\Os, &Tm(r),'
);

// Inline 69 mid-path pieces available at 70?
show(
  'with In Pn hyp? no hyp for flat',
  ',\\In \\Pn i, IsCpo(i;r), i \\Os, &Tm(r),',
  ',\\In \\Pn i, IsCpo(i;r), Rcpo(i;r), i \\Os, &Tm(r),'
);
