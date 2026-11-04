import { stepsFor, just, hypFor, ensure, checkPath } from './ch19-lab';

const hyp = hypFor(148);
const s = stepsFor(148, 'then');
const step = (l: string, a: string, b: string) => {
  const j = just(148, ensure(a), ensure(b), hyp);
  console.log(`${l}: ${j ?? 'FAIL'}`);
  return !!j;
};

// FAIL 61: bubble two Pne right
const A = ensure(s[61]!);
const B = ensure(s[62]!);
console.log('A', A);
console.log('B', B);

const path = [
  A,
  // move i1 Pne past j1 Pne first? or move j1 Pne right first then i1
  // A: In Ps, i1 Pne i2, j1 Pne j2, i1 nPu, i2 nPu, i1 On, i2 On, j1 nPu, j2 nPu, j1 On, j2 On, Rc1, Rc2
  // B: In Ps, i1 nPu, i2 nPu, i1 On, i2 On, j1 nPu, j2 nPu, j1 On, j2 On, i1 Pne i2, j1 Pne j2, Rc1, Rc2

  // Bubble j1 Pne right first (through i-block and j-block)
  `,\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, Rc(i_1; j_1), Rc(i_2; j_2),`,
  `,\\In \\Ps i_1, i_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, Rc(i_1; j_1), Rc(i_2; j_2),`,
  `,\\In \\Ps i_1, i_1 \\nPu, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, Rc(i_1; j_1), Rc(i_2; j_2),`,
  `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, Rc(i_1; j_1), Rc(i_2; j_2),`,
  `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\Pne i_2, i_1 \\On, j_1 \\Pne j_2, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, Rc(i_1; j_1), Rc(i_2; j_2),`,
  `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, Rc(i_1; j_1), Rc(i_2; j_2),`,
  `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_1 \\Pne i_2, i_2 \\On, j_1 \\Pne j_2, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, Rc(i_1; j_1), Rc(i_2; j_2),`,
  `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, Rc(i_1; j_1), Rc(i_2; j_2),`,
  `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, i_1 \\Pne i_2, j_1 \\nPu, j_1 \\Pne j_2, j_2 \\nPu, j_1 \\On, j_2 \\On, Rc(i_1; j_1), Rc(i_2; j_2),`,
  `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, i_1 \\Pne i_2, j_1 \\nPu, j_2 \\nPu, j_1 \\Pne j_2, j_1 \\On, j_2 \\On, Rc(i_1; j_1), Rc(i_2; j_2),`,
  `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, i_1 \\Pne i_2, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_1 \\Pne j_2, j_2 \\On, Rc(i_1; j_1), Rc(i_2; j_2),`,
  `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, i_1 \\Pne i_2, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
  `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, i_1 \\Pne i_2, j_2 \\nPu, j_1 \\On, j_2 \\On, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
  `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, i_1 \\Pne i_2, j_1 \\On, j_2 \\On, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
  `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, i_1 \\Pne i_2, j_2 \\On, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
  `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
  B,
];

for (let i = 0; i < path.length - 1; i++) {
  const ok = step(`p${i}`, path[i]!, path[i + 1]!);
  if (!ok) {
    console.log('broke', i);
    console.log('from', ensure(path[i]!));
    console.log('to  ', ensure(path[i + 1]!));
    break;
  }
}
console.log('check', checkPath(148, path.map(ensure), hyp, false) < 0 ? 'OK' : 'FAIL');
