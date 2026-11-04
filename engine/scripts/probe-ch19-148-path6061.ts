import { just, hypFor, ensure, checkPath } from './ch19-lab';

const hyp = hypFor(148);
const p = (s: string) => ensure(s);

const fail60 = [
  p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2),`),
  p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, Rc(i_1; j_1), j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2),`),
  p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\On, i_2 \\nPu, j_1 \\On, Rc(i_1; j_1), j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2),`),
  p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2),`),
  p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2),`),
  p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, j_2 \\nPu, Rc(i_1; j_1), i_2 \\On, j_2\\On, Rc(i_2; j_2),`),
  p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, i_1 \\On, j_2 \\nPu, j_1 \\On, Rc(i_1; j_1), i_2 \\On, j_2\\On, Rc(i_2; j_2),`),
  p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, j_2 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), i_2 \\On, j_2\\On, Rc(i_2; j_2),`),
  p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, j_2 \\nPu, i_1 \\On, j_1 \\On, i_2 \\On, Rc(i_1; j_1), j_2\\On, Rc(i_2; j_2),`),
  p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, j_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\On, Rc(i_1; j_1), j_2\\On, Rc(i_2; j_2),`),
  p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, j_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),`),
  p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, i_1 \\On, j_2 \\nPu, i_2 \\On, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),`),
  p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\nPu, j_2 \\nPu, i_2 \\On, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),`),
  p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\nPu, i_2 \\On, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),`),
  p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),`),
];
console.log('fail60', checkPath(148, fail60, hyp, true) < 0 ? 'OK' : 'FAIL');

const fail61 = [
  fail60[fail60.length - 1]!,
  p(`,\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),`),
  p(`,\\In \\Ps i_1, i_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),`),
  p(`,\\In \\Ps i_1, i_1 \\nPu, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),`),
  p(`,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),`),
  p(`,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\Pne i_2, i_1 \\On, j_1 \\Pne j_2, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),`),
  p(`,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),`),
  p(`,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_1 \\Pne i_2, i_2 \\On, j_1 \\Pne j_2, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),`),
  p(`,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),`),
  p(`,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, i_1 \\Pne i_2, j_1 \\nPu, j_1 \\Pne j_2, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),`),
  p(`,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, i_1 \\Pne i_2, j_1 \\nPu, j_2 \\nPu, j_1 \\Pne j_2, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),`),
  p(`,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, i_1 \\Pne i_2, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_1 \\Pne j_2, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),`),
  p(`,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, i_1 \\Pne i_2, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`),
  p(`,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, i_1 \\Pne i_2, j_2 \\nPu, j_1 \\On, j_2\\On, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`),
  p(`,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, i_1 \\Pne i_2, j_1 \\On, j_2\\On, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`),
  p(`,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, i_1 \\Pne i_2, j_2\\On, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`),
  p(`,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`),
];
const f = checkPath(148, fail61, hyp, true);
console.log('fail61', f < 0 ? 'OK' : 'broke ' + f);
if (f >= 0) {
  console.log('from', fail61[f]);
  console.log('to  ', fail61[f + 1]);
  console.log('just', just(148, fail61[f]!, fail61[f + 1]!, hyp));
}
