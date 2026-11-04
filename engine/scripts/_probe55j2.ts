import { just, hypFor, fingerprint } from './ch27-lab.ts';
const h = hypFor(55, 2);
const base = ',i \\nPu, IsCpo(i;r), IsCpo(j;r), Cpo(r), r \\On, \\In \\Ps i, i \\On, Rcpo(i;r), Rcpo(j;r),';
const cands = [
  ',i \\nPu, IsCpo(i;r), Cpo(r), IsCpo(j;r), r \\On, \\In \\Ps i, i \\On, Rcpo(i;r), Rcpo(j;r),',
  ',i \\nPu, IsCpo(i;r), IsCpo(j;r), r \\On, Cpo(r), \\In \\Ps i, i \\On, Rcpo(i;r), Rcpo(j;r),',
  ',i \\nPu, IsCpo(j;r), IsCpo(i;r), Cpo(r), r \\On, \\In \\Ps i, i \\On, Rcpo(i;r), Rcpo(j;r),',
  ',i \\nPu, Cpo(r), IsCpo(i;r), IsCpo(j;r), r \\On, \\In \\Ps i, i \\On, Rcpo(i;r), Rcpo(j;r),',
  ',i \\nPu, IsCpo(i;r), Cpo(r), r \\On, IsCpo(j;r), \\In \\Ps i, i \\On, Rcpo(i;r), Rcpo(j;r),',
  ',i \\nPu, IsCpo(i;r), IsCpo(j;r), Cpo(r), \\In \\Ps i, r \\On, i \\On, Rcpo(i;r), Rcpo(j;r),',
  // move both IsCpos past Cpo via rcpo-8 on i only
  ',i \\nPu, IsCpo(j;r), Cpo(r), r \\On, IsCpo(i;r), \\In \\Ps i, i \\On, Rcpo(i;r), Rcpo(j;r),',
];
for (const R of cands) console.log(just(55, base, R, h) ?? 'FAIL', '|', fingerprint(R).slice(0, 90));

// Can IsCpo(j) cross Cpo when adjacent?
console.log(
  'j/Cpo',
  just(
    55,
    ',IsCpo(j;r), Cpo(r),',
    ',Cpo(r), IsCpo(j;r),',
    h
  ) ?? 'FAIL'
);
console.log(
  'i/Cpo',
  just(
    55,
    ',IsCpo(i;r), Cpo(r),',
    ',Cpo(r), IsCpo(i;r),',
    h
  ) ?? 'FAIL'
);
console.log(
  'j/iOn',
  just(
    55,
    ',IsCpo(j;r), i \\On,',
    ',i \\On, IsCpo(j;r),',
    h
  ) ?? 'FAIL'
);
