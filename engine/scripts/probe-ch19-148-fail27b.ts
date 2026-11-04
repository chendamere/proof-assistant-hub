import { just, hypFor, ensure, checkPath } from './ch19-lab';

const hyp = hypFor(148);
const r = String.raw;

const before = ensure(
  r`,\In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(j_1 \Pu)}{,i_1 \nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{,i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`
);
const mFalse = ensure(
  r`,\In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(j_1 \Pu)}{,i_1 \nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{,j_1 \nPu, i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`
);
const after = ensure(
  r`,\Bb{if(j_1 \Pu)}{,i_1 \nPu, \In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{,j_1 \nPu, \In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`
);

console.log('before→mFalse', just(148, before, mFalse, hyp));

// Push In Ps into arms
const m1 = ensure(
  r`,i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(j_1 \Pu)}{,\In \Ps i_1, i_1 \nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{,\In \Ps i_1, j_1 \nPu, i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`
);
console.log('mFalse→m1', just(148, mFalse, m1, hyp));

// Try next-order-15 / number-equal-60 style with exact positions
const cands = [
  r`,i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(j_1 \Pu)}{,\In \Ps i_1, i_1 \nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{,j_1 \nPu, \In \Ps i_1, i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`,
  r`,\In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(j_1 \Pu)}{,i_1 \nPu, \In \Ps i_1, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{,j_1 \nPu, i_1 \nPu, \In \Ps i_1, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`,
  // push all three at once via reverse factor
  after,
];
for (let i = 0; i < cands.length; i++) {
  console.log(`c${i}`, just(148, mFalse, ensure(cands[i]!), hyp) ?? 'FAIL');
}

// From m1 if reachable: push Pne
if (just(148, mFalse, m1, hyp)) {
  const m2 = ensure(
    r`,\Bb{if(j_1 \Pu)}{,i_1 \Pne i_2, j_1 \Pne j_2, \In \Ps i_1, i_1 \nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{,i_1 \Pne i_2, j_1 \Pne j_2, \In \Ps i_1, j_1 \nPu, i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`
  );
  console.log('m1→m2', just(148, m1, m2, hyp));
  console.log('m2→after', just(148, m2, after, hyp));
}
