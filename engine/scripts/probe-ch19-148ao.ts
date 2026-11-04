import { just, ensure, hypFor } from './ch19-lab';

const hyp = hypFor(148);
const A = ensure(
  `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, Rc(i_1; j_1), Rc(i_2; j_2),`
);
const t0 = ensure(
  `,\\In \\Ps i_1, j_1 \\Pne j_2, i_1 \\Pne i_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, Rc(i_1; j_1), Rc(i_2; j_2),`
);
console.log('A→t0', just(148, A, t0, hyp));

// Continue full path with spaces from A using z's targets then j finish
const step = (l: string, a: string, b: string) => {
  const j = just(148, ensure(a), ensure(b), hyp);
  console.log(`${l}: ${j ?? 'FAIL'}`);
  if (!j) throw new Error('fail ' + l);
  return ensure(b);
};

let cur = A;
cur = step('t0', cur, t0);
const rest = [
  `,\\In \\Ps i_1, j_1 \\Pne j_2, i_1 \\nPu, i_1 \\Pne i_2, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, Rc(i_1; j_1), Rc(i_2; j_2),`,
  `,\\In \\Ps i_1, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, i_1 \\Pne i_2, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, Rc(i_1; j_1), Rc(i_2; j_2),`,
  `,\\In \\Ps i_1, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_1 \\Pne i_2, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, Rc(i_1; j_1), Rc(i_2; j_2),`,
  `,\\In \\Ps i_1, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, i_1 \\Pne i_2, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, Rc(i_1; j_1), Rc(i_2; j_2),`,
  `,\\In \\Ps i_1, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, i_1 \\Pne i_2, j_2 \\nPu, j_1 \\On, j_2 \\On, Rc(i_1; j_1), Rc(i_2; j_2),`,
  `,\\In \\Ps i_1, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, i_1 \\Pne i_2, j_1 \\On, j_2 \\On, Rc(i_1; j_1), Rc(i_2; j_2),`,
  `,\\In \\Ps i_1, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, i_1 \\Pne i_2, j_2 \\On, Rc(i_1; j_1), Rc(i_2; j_2),`,
  `,\\In \\Ps i_1, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, i_1 \\Pne i_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
];
rest.forEach((t, i) => {
  cur = step('i' + i, cur, t);
});
// j bubble from aa
const jsteps = [
  `,\\In \\Ps i_1, i_1 \\nPu, j_1 \\Pne j_2, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, i_1 \\Pne i_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
  `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, j_1 \\Pne j_2, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, i_1 \\Pne i_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
  `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\Pne j_2, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, i_1 \\Pne i_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
  `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\Pne j_2, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, i_1 \\Pne i_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
  `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_1 \\Pne j_2, j_2 \\nPu, j_1 \\On, j_2 \\On, i_1 \\Pne i_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
  `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\Pne j_2, j_1 \\On, j_2 \\On, i_1 \\Pne i_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
  `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_1 \\Pne j_2, j_2 \\On, i_1 \\Pne i_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
  `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, j_1 \\Pne j_2, i_1 \\Pne i_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
  `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
];
jsteps.forEach((t, i) => {
  cur = step('j' + i, cur, t);
});
console.log('DONE fail52', cur);

// CRITICAL: tex uses j_2\On without space. Does path work with nospace?
const An = ensure(
  `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),`
);
console.log('nospace A→t0', just(148, An, ensure(t0.replace(/j_2 \\On/g, 'j_2\\On')), hyp));
console.log('A fingerprint', An);
console.log('A space', A);
console.log('equal?', An === A);
