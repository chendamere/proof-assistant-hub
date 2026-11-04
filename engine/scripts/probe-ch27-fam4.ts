import { just, fingerprint as fp } from './ch27-lab';

const tests: [string, string, string][] = [
  [
    'bare',
    ',&Fam(r), Cpo(r),',
    ',Cpo(r), &Fam(r),',
  ],
  [
    'with trailing',
    ',&Fam(r), Cpo(r), r \\On,',
    ',Cpo(r), &Fam(r), r \\On,',
  ],
  [
    'with leading nPu',
    ',i \\nPu, &Fam(r), Cpo(r),',
    ',i \\nPu, Cpo(r), &Fam(r),',
  ],
  [
    'with IsCpo nPu',
    ',IsCpo(i;r), i \\nPu, &Fam(r), Cpo(r),',
    ',IsCpo(i;r), i \\nPu, Cpo(r), &Fam(r),',
  ],
  [
    'full mid',
    ',\\In \\Ps i, IsCpo(i;r), i \\nPu, &Fam(r), Cpo(r), r \\On, i \\On, Rcpo(i;r),',
    ',\\In \\Ps i, IsCpo(i;r), i \\nPu, Cpo(r), &Fam(r), r \\On, i \\On, Rcpo(i;r),',
  ],
  [
    'Fam past Cpo after moving Cpo left of Fam differently',
    ',\\In \\Ps i, IsCpo(i;r), i \\nPu, Cpo(r), &Fam(r), r \\On, i \\On, Rcpo(i;r),',
    ',\\In \\Ps i, IsCpo(i;r), i \\nPu, Cpo(r), r \\On, &Fam(r), i \\On, Rcpo(i;r),',
  ],
];

for (const [name, a, b] of tests) {
  console.log(name, just(65, a, b));
}

// Try: expand differently — don't put Fam before Cpo. Instead contract Fam past Rcpo first using assign-45
console.log(
  '\nFam past Rcpo bare',
  just(65, ',&Fam(r), Rcpo(i;r),', ',Rcpo(i;r), &Fam(r),')
);
console.log(
  'Fam past Rcpo with IsCpo — self thm',
  just(65, ',IsCpo(i;r), &Fam(r), Rcpo(i;r),', ',IsCpo(i;r), Rcpo(i;r), &Fam(r),')
);
console.log(
  'Fam past Rcpo with nPu',
  just(65, ',i \\nPu, &Fam(r), Rcpo(i;r),', ',i \\nPu, Rcpo(i;r), &Fam(r),')
);
console.log(
  'before expand: move Fam after Rcpo',
  just(
    65,
    ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r),',
    ',\\In \\Ps i, IsCpo(i;r), i \\nPu, Rcpo(i;r), &Fam(r),'
  )
);
console.log(
  'alt',
  just(
    65,
    ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r),',
    ',\\In \\Ps i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),'
  )
);
console.log(
  'then Fam Rcpo',
  just(
    65,
    ',\\In \\Ps i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),',
    ',\\In \\Ps i, IsCpo(i;r), i \\nPu, Rcpo(i;r), &Fam(r),'
  )
);
