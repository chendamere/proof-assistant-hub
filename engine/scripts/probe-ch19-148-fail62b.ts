import { just, hypFor, ensure, checkPath } from './ch19-lab';

const hyp = hypFor(148);
const p = (s: string) => ensure(s);

const A = p(
  `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
);
const B = p(
  `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, \\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
);

const path = [
  A,
  // bubble i1 On left next to In Ps
  p(`,\\In \\Ps i_1, i_1 \\nPu, i_1 \\On, i_2 \\nPu, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`),
  p(`,\\In \\Ps i_1, i_1 \\On, i_1 \\nPu, i_2 \\nPu, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`),
  // nsiin
  p(`,i_1 \\On, \\In \\Pn i_1, i_1 \\nPu, i_2 \\nPu, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`),
  // bubble In Pn right past nPu/On to before Pne
  p(`,i_1 \\On, i_1 \\nPu, \\In \\Pn i_1, i_2 \\nPu, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`),
  p(`,i_1 \\nPu, i_1 \\On, \\In \\Pn i_1, i_2 \\nPu, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`),
  p(`,i_1 \\nPu, i_1 \\On, i_2 \\nPu, \\In \\Pn i_1, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`),
  p(`,i_1 \\nPu, i_2 \\nPu, i_1 \\On, \\In \\Pn i_1, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`),
  p(`,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, \\In \\Pn i_1, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`),
  p(`,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, \\In \\Pn i_1, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`),
  p(`,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, \\In \\Pn i_1, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`),
  p(`,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, \\In \\Pn i_1, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`),
  p(`,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, \\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`),
  B,
];

const f = checkPath(148, path, hyp, true);
console.log(f < 0 ? 'FULL OK' : 'broke ' + f);
if (f >= 0) {
  console.log('from', path[f]);
  console.log('to  ', path[f + 1]);
  console.log('just', just(148, path[f]!, path[f + 1]!, hyp));
}
