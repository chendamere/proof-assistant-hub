import { just, hypFor, fingerprint } from './ch27-lab.ts';
const h = hypFor(55, 2);
const tests: Array<[string, string, string]> = [
  [
    'IsCpo(j) left past nPu',
    ',\\In \\Ps i, IsCpo(i;r), i \\nPu, IsCpo(j;r), Rcpo(i;r), Rcpo(j;r),',
    ',\\In \\Ps i, IsCpo(i;r), IsCpo(j;r), i \\nPu, Rcpo(i;r), Rcpo(j;r),',
  ],
  [
    'IsCpo(j) past Rcpo(i)',
    ',\\In \\Ps i, IsCpo(i;r), i \\nPu, IsCpo(j;r), Rcpo(i;r), Rcpo(j;r),',
    ',\\In \\Ps i, IsCpo(i;r), i \\nPu, Rcpo(i;r), IsCpo(j;r), Rcpo(j;r),',
  ],
  [
    'unfold with IsCpo(j) between',
    ',\\In \\Ps i, IsCpo(i;r), IsCpo(j;r), i \\nPu, Rcpo(i;r), Rcpo(j;r),',
    ',\\In \\Ps i, IsCpo(i;r), IsCpo(j;r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r), Rcpo(j;r),',
  ],
  [
    'thm27-style 5-6 with IsCpo(j) passenger after IsCpo(i)',
    ',\\In \\Ps i, IsCpo(i;r), IsCpo(j;r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r), Rcpo(j;r),',
    ',i \\nPu, IsCpo(i;r), IsCpo(j;r), \\In \\Ps i, Cpo(r), r \\On, i \\On, Rcpo(i;r), Rcpo(j;r),',
  ],
  [
    '5-6 without IsCpo(j) between In and IsCpo(i)',
    ',\\In \\Ps i, IsCpo(i;r), i \\nPu, IsCpo(j;r), Cpo(r), r \\On, i \\On, Rcpo(i;r), Rcpo(j;r),',
    ',i \\nPu, IsCpo(i;r), \\In \\Ps i, IsCpo(j;r), Cpo(r), r \\On, i \\On, Rcpo(i;r), Rcpo(j;r),',
  ],
];
for (const [n, a, b] of tests) {
  console.log(n, '=>', just(55, a, b, h) ?? 'FAIL');
}
