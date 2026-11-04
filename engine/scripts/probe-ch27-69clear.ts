import { just, hypFor, fingerprint as fp, stepsFor, checkPath } from './ch27-lab';

const hyp = hypFor(69);
const hop = (a: string, b: string) => just(69, a, b, hyp);
const then = stepsFor(69, 'then');
console.log('then n=', then.length);
then.forEach((s, i) => console.log(i, fp(s)));

console.log('\n-- probes --');
const show = (n: string, a: string, b: string) => console.log(n, hop(a, b) ?? 'FAIL');

const start = then[0]!;
show('create front', start, ',i \\On, i \\Op, i \\nPu, \\In \\Ps i, IsCpo(i;r), i \\Os, &Tm(r),');
show(
  'add Rcpo via Os Tm?',
  ',IsCpo(i;r), i \\Os, &Tm(r),',
  ',IsCpo(i;r), Rcpo(i;r), i \\Os, &Tm(r),'
);
show(
  'add Rcpo with Pu',
  ',IsCpo(i;r), i \\Pu, i \\Os, &Tm(r),',
  ',IsCpo(i;r), i \\Pu, Rcpo(i;r), i \\Os, &Tm(r),'
);
show(
  'add Rcpo with nPu',
  ',IsCpo(i;r), i \\nPu, i \\Os, &Tm(r),',
  ',IsCpo(i;r), i \\nPu, Rcpo(i;r), i \\Os, &Tm(r),'
);
show(
  'Tm expand?',
  ',&Tm(r),',
  ',Cpo(r), r \\On, &Tm(r),'
);
show(
  'Tm to Cpo On',
  ',IsCpo(i;r), i \\Os, &Tm(r),',
  ',IsCpo(i;r), i \\Os, Cpo(r), r \\On, &Tm(r),'
);
show(
  'Os to On?',
  ',i \\Os,',
  ',i \\On, i \\Os,'
);
show(
  'create On from Os context',
  start,
  ',i \\nPu, \\In \\Ps i, IsCpo(i;r), i \\On, i \\Os, &Tm(r),'
);
