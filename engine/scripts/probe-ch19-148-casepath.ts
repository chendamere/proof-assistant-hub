import { just, hypFor, ensure, checkPath } from './ch19-lab';

const hyp = hypFor(148);
const r = String.raw;

const path = [
  // factored (before)
  r`,\In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(j_1 \Pu)}{, i_1 \nPu,  Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{,i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1),  Rc(i_2; j_2),},`,
  // mAdd
  r`,\In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(j_1 \Pu)}{, i_1 \nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{, j_1 \nPu, i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`,
  // u2 unfactor
  r`,\Bb{if(j_1 \Pu)}{, \In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, i_1 \nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{, \In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, j_1 \nPu, i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`,
  // true bubble
  r`,\Bb{if(j_1 \Pu)}{, \In \Ps i_1, i_1 \Pne i_2, i_1 \nPu, j_1 \Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{, \In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, j_1 \nPu, i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`,
  r`,\Bb{if(j_1 \Pu)}{, \In \Ps i_1, i_1 \nPu, i_1 \Pne i_2, j_1 \Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{, \In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, j_1 \nPu, i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`,
  r`,\Bb{if(j_1 \Pu)}{, i_1 \nPu, \In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{, \In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, j_1 \nPu, i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`,
  // false bubble
  r`,\Bb{if(j_1 \Pu)}{, i_1 \nPu, \In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{, \In \Ps i_1, i_1 \Pne i_2, j_1 \nPu, j_1 \Pne j_2, i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`,
  r`,\Bb{if(j_1 \Pu)}{, i_1 \nPu, \In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{, \In \Ps i_1, j_1 \nPu, i_1 \Pne i_2, j_1 \Pne j_2, i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`,
  // mid2
  r`,\Bb{if(j_1 \Pu)}{, i_1 \nPu, \In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, Rc(i_1; j_1),  Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{, j_1 \nPu, \In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2,i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1),  Rc(i_2; j_2),},`,
];

const f = checkPath(148, path.map(ensure), hyp, true);
console.log(f < 0 ? 'FULL OK' : 'broke at ' + f);
for (let i = 0; i < path.length - 1; i++) {
  const j = just(148, ensure(path[i]!), ensure(path[i + 1]!), hyp);
  console.log(`${i}→${i + 1}: ${j ?? 'FAIL'}`);
}
