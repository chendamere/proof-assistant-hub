import { just, hypFor, ensure, checkPath } from './ch19-lab';

const hyp = hypFor(148);
const r = String.raw;

const before = ensure(
  r`,\In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(j_1 \Pu)}{,i_1 \nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{,i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`
);
const after = ensure(
  r`,\Bb{if(j_1 \Pu)}{,i_1 \nPu, \In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{,j_1 \nPu, \In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`
);

const path = [
  before,
  // bifiu
  r`,\In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(j_1 \Pu)}{,i_1 \nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{,j_1 \nPu, i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`,
  // move In Ps next to Bb (swap past Pne via 115)
  r`,i_1 \Pne i_2, \In \Ps i_1, j_1 \Pne j_2, \Bb{if(j_1 \Pu)}{,i_1 \nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{,j_1 \nPu, i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`,
  r`,i_1 \Pne i_2, j_1 \Pne j_2, \In \Ps i_1, \Bb{if(j_1 \Pu)}{,i_1 \nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{,j_1 \nPu, i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`,
  // push In Ps into Bb (next-order-15 / ne-60)
  r`,i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(j_1 \Pu)}{,\In \Ps i_1, i_1 \nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{,\In \Ps i_1, j_1 \nPu, i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`,
  // push Pne pairs into Bb
  r`,j_1 \Pne j_2, \Bb{if(j_1 \Pu)}{,i_1 \Pne i_2, \In \Ps i_1, i_1 \nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{,i_1 \Pne i_2, \In \Ps i_1, j_1 \nPu, i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`,
  r`,\Bb{if(j_1 \Pu)}{,i_1 \Pne i_2, j_1 \Pne j_2, \In \Ps i_1, i_1 \nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{,i_1 \Pne i_2, j_1 \Pne j_2, \In \Ps i_1, j_1 \nPu, i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`,
  // reorder arms to match after
  after,
];

console.log('path check');
const f = checkPath(148, path.map(ensure), hyp, true);
console.log(f < 0 ? 'FULL OK' : 'broke at ' + f);
