import { just, hypFor, fingerprint as fp } from './ch27-lab';

const hyp = hypFor(65);
console.log('hyp', hyp);

const tests: [string, string][] = [
  [
    ',\\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),',
    ',\\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),',
  ],
  [
    ',i \\nPu, \\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),',
    ',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),',
  ],
  [
    ',i \\nPu, Cpo(r), r \\On, i \\On, \\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),',
    ',i \\nPu, Cpo(r), r \\On, i \\On, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),',
  ],
  [
    ',\\In \\Pn i, IsCpo(i;r), &Fam(r), Cpo(r), r \\On, i \\On, Rcpo(i;r),',
    ',\\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), Cpo(r), r \\On, i \\On,',
  ],
  [
    ',\\In \\Pn i, IsCpo(i;r), Cpo(r), r \\On, i \\On, &Fam(r), Rcpo(i;r),',
    ',\\In \\Pn i, IsCpo(i;r), Cpo(r), r \\On, i \\On, Rcpo(i;r), &Fam(r),',
  ],
];

for (const [a, b] of tests) {
  console.log(just(65, a, b, hyp), '::', fp(a).slice(0, 70));
}

// Can we get to In Pn with Fam still before Rcpo WITHOUT passing Fam over Cpo?
// Need: move Cpo+Ons to the left of Fam, or move In/IsCpo around.
console.log('\n--- reorder without Fam/Cpo cross ---');
const start = ',\\In \\Ps i, IsCpo(i;r), i \\nPu, &Fam(r), Cpo(r), r \\On, i \\On, Rcpo(i;r),';
// Move Cpo left past Fam? 
console.log(
  'Cpo left past Fam',
  just(
    65,
    start,
    ',\\In \\Ps i, IsCpo(i;r), i \\nPu, Cpo(r), &Fam(r), r \\On, i \\On, Rcpo(i;r),',
    hyp
  )
);
// Move Fam right past nothing - move r On left past Cpo first etc.
console.log(
  'Cpo past rOn right',
  just(
    65,
    ',\\In \\Ps i, IsCpo(i;r), i \\nPu, &Fam(r), Cpo(r), r \\On, i \\On, Rcpo(i;r),',
    ',\\In \\Ps i, IsCpo(i;r), i \\nPu, &Fam(r), r \\On, Cpo(r), i \\On, Rcpo(i;r),',
    hyp
  )
);
