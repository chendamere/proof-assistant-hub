import { just, hypFor, ensure, checkPath } from './ch19-lab';

const hyp = hypFor(148);
const p = (s: string) => ensure(s);

const A = p(
  `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
);
const B = p(
  `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
);

const path = [
  A,
  // drop i1 On, j1 On before Rc1 via inujnu
  p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
  // drop i2 On, j2 On before Rc2
  B,
];
const f = checkPath(148, path, hyp, true);
console.log(f < 0 ? 'FULL OK' : 'broke ' + f);
if (f >= 0) console.log(just(148, path[f]!, path[f + 1]!, hyp));
