import { just, ensure, hypFor } from './ch19-lab';

const hyp = hypFor(148);
const m2 = ensure(
  `,\\In \\Ps i_1, i_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),`
);
const t0 = ensure(
  `,\\In \\Ps i_1, j_1 \\Pne j_2, i_1 \\Pne i_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),`
);
const t0b = ensure(
  `,\\In \\Ps i_1, j_1 \\Pne j_2, i_1 \\Pne i_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, Rc(i_1; j_1), Rc(i_2; j_2),`
);
const m2sp = ensure(
  `,\\In \\Ps i_1, i_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, Rc(i_1; j_1), Rc(i_2; j_2),`
);
console.log('m2→t0', just(148, m2, t0, hyp));
console.log('m2sp→t0b', just(148, m2sp, t0b, hyp));
// adjacent
const mid = ensure(
  `,\\In \\Ps i_1, i_1 \\nPu, j_1 \\Pne j_2, i_1 \\Pne i_2, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),`
);
console.log('m2→mid', just(148, m2, mid, hyp));
console.log('mid→t0', just(148, mid, t0, hyp));

// Use the EXACT successful path from z with spaces
const A = ensure(
  `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, Rc(i_1; j_1), Rc(i_2; j_2),`
);
const m1 = ensure(
  `,\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, Rc(i_1; j_1), Rc(i_2; j_2),`
);
const m2s = ensure(
  `,\\In \\Ps i_1, i_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, Rc(i_1; j_1), Rc(i_2; j_2),`
);
const t0s = ensure(
  `,\\In \\Ps i_1, j_1 \\Pne j_2, i_1 \\Pne i_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, Rc(i_1; j_1), Rc(i_2; j_2),`
);
console.log('spaced A→m1', just(148, A, m1, hyp));
console.log('spaced m1→m2', just(148, m1, m2s, hyp));
console.log('spaced m2→t0', just(148, m2s, t0s, hyp));

// What does ensure do to j_2\On?
console.log('ensure nospace', ensure(`,j_2\\On,`));
console.log('ensure space', ensure(`,j_2 \\On,`));
