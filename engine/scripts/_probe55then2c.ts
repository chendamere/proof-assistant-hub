import { just, hypFor, fingerprint } from './ch27-lab.ts';
const h = hypFor(55, 2);
const L = ',\\In \\Ps i, IsCpo(i;r), i \\nPu, Cpo(r), r \\On, IsCpo(j;r), i \\On, Rcpo(j;r), Rcpo(i;r),';
const cands = [
  ',\\In \\Ps i, IsCpo(i;r), i \\nPu, Cpo(r), r \\On, IsCpo(j;r), Rcpo(j;r), i \\On, Rcpo(i;r),',
  ',\\In \\Ps i, IsCpo(i;r), i \\nPu, Cpo(r), IsCpo(j;r), r \\On, i \\On, Rcpo(j;r), Rcpo(i;r),',
  ',\\In \\Ps i, IsCpo(i;r), i \\nPc r, i \\nPu, Cpo(r), r \\On, IsCpo(j;r), i \\On, Rcpo(j;r), Rcpo(i;r),',
  ',\\In \\Ps i, IsCpo(i;r), i \\nPu, Cpo(r), r \\On, i \\On, IsCpo(j;r), Rcpo(j;r), Rcpo(i;r),',
  // skip-dup: move j On? we have i On
  ',\\In \\Ps i, IsCpo(i;r), i \\nPu, IsCpo(j;r), Cpo(r), r \\On, i \\On, Rcpo(j;r), Rcpo(i;r),',
];
for (const R of cands) console.log(just(55, L, R, h) ?? 'FAIL', fingerprint(R).slice(0, 110));

// Follow TeX from a similar point with i nPc
const L2 = ',\\In \\Ps i, IsCpo(i;r), i \\nPc r, i \\nPu, Cpo(r), r \\On, IsCpo(j;r), i \\On, Rcpo(j;r), Rcpo(i;r),';
console.log(
  'tex-like',
  just(
    55,
    L2,
    ',\\In \\Ps i, IsCpo(i;r), i \\nPc r, i \\nPu, Cpo(r), r \\On, IsCpo(j;r), Rcpo(j;r), i \\On, Rcpo(i;r),',
    h
  ) ?? 'FAIL'
);
console.log(
  'tex-npc-past',
  just(
    55,
    L2,
    ',\\In \\Ps i, IsCpo(i;r), i \\nPu, i \\nPc r, Cpo(r), r \\On, IsCpo(j;r), i \\On, Rcpo(j;r), Rcpo(i;r),',
    h
  ) ?? 'FAIL'
);
