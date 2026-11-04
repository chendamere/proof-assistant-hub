import { just, hypFor, fingerprint, ensure } from './ch27-lab.ts';

const THM = 55;
const hyp = hypFor(THM, 3);

const postHyp =
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),';

const steps = [
  [
    postHyp,
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, Rcpo(j;r_2), r_1 \\nPc r_2, Rcpo(i;r_1),',
    'r1nPc past Rcpoj',
  ],
  [
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, Rcpo(j;r_2), r_1 \\nPc r_2, Rcpo(i;r_1),',
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, Rcpo(j;r_2), Rcpo(i;r_1), r_1 \\nPc r_2,',
    'r1nPc past Rcpoi',
  ],
  [
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, Rcpo(j;r_2), Rcpo(i;r_1), r_1 \\nPc r_2,',
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, Rcpo(j;r_2), j \\nPc r_1, Rcpo(i;r_1), r_1 \\nPc r_2,',
    'jnPc past Rcpoj',
  ],
  [
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, Rcpo(j;r_2), j \\nPc r_1, Rcpo(i;r_1), r_1 \\nPc r_2,',
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1), j \\nPc r_1, r_1 \\nPc r_2,',
    'jnPc past Rcpoi',
  ],
  [
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1), j \\nPc r_1, r_1 \\nPc r_2,',
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), Rcpo(j;r_2), i \\nPc r_2, Rcpo(i;r_1), j \\nPc r_1, r_1 \\nPc r_2,',
    'inPc past Rcpoj',
  ],
  [
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), Rcpo(j;r_2), i \\nPc r_2, Rcpo(i;r_1), j \\nPc r_1, r_1 \\nPc r_2,',
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
    'inPc past Rcpoi — IsCj Rcpoj contig!',
  ],
];

let cur = postHyp;
for (const [L, R, note] of steps) {
  const j = just(THM, L!, R!, hyp);
  console.log(note, j);
  if (!j) break;
  cur = R!;
}

// drop from contig
const dropL = cur;
const dropR =
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), \\sim, IsCpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,';
console.log('drop from', fingerprint(dropL));
console.log('drop?', just(THM, dropL, dropR, hyp));

// Need i On between IsCj/Rcpoj and Rcpoi for drop like p2
const withIOn =
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), Rcpo(j;r_2), i \\On, Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,';
console.log(
  'iOn between Rcpoj Rcpoi',
  just(
    THM,
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), i \\On, IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
    withIOn,
    hyp
  )
);
const drop2 =
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), \\sim, IsCpo(j;r_2), i \\On, Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,';
console.log('drop with iOn', just(THM, withIOn, drop2, hyp));
