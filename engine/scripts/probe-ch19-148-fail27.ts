import { just, hypFor, ensure, checkPath } from './ch19-lab';

const hyp = hypFor(148);
const r = String.raw;

const before = ensure(
  r`,\In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(j_1 \Pu)}{,i_1 \nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{,i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`
);
const after = ensure(
  r`,\Bb{if(j_1 \Pu)}{,i_1 \nPu, \In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{,j_1 \nPu, \In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`
);

console.log('direct', just(148, before, after, hyp));

// 1) push In Ps into both arms (ne-60 style / next-order)
const m1 = ensure(
  r`,i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(j_1 \Pu)}{,\In \Ps i_1, i_1 \nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{,\In \Ps i_1, i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`
);
console.log('before→m1', just(148, before, m1, hyp));

// 2) push Pne pairs
const m2 = ensure(
  r`,\Bb{if(j_1 \Pu)}{,i_1 \Pne i_2, j_1 \Pne j_2, \In \Ps i_1, i_1 \nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{,i_1 \Pne i_2, j_1 \Pne j_2, \In \Ps i_1, i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`
);
console.log('m1→m2', just(148, m1, m2, hyp));

// Try number-equal-60 on before
const m1b = ensure(
  r`,i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(j_1 \Pu)}{,\In \Ps i_1, i_1 \nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{,\In \Ps i_1, i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`
);
console.log('before→m1b', just(148, before, m1b, hyp));

// Introduce j1 nPu on false via Bb rewrite first (cond already j1 Pu)
const mFalse = ensure(
  r`,\In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(j_1 \Pu)}{,i_1 \nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{,j_1 \nPu, i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`
);
console.log('before→mFalse', just(148, before, mFalse, hyp));
