import { just, ensure, hypFor, stepsFor } from './ch19-lab';

const hyp = hypFor(148);
const s = stepsFor(148, 'then');
const step = (l: string, a: string, b: string) => {
  const j = just(148, ensure(a), ensure(b), hyp);
  console.log(`${l}: ${j ?? 'FAIL'}`);
  return !!j;
};

const A = ensure(s[139]!);
const B = ensure(s[140]!);
console.log('A', A);
console.log('B', B);

// Drop Ons one at a time via adjacency with nPu
const m1 = ensure(
  `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\On, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
);
const m2 = ensure(
  `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
);
step('drop j1 On', A, m1);
step('drop i1 On', m1, m2);

// Via Bb false-arm On introduction reverse - factor Rc first?
const bb1 = ensure(
  `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, \\Bb{if(j_1 \\Pu)}{,}{, i_1 \\On, j_1 \\On,}, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
);
step('A→bb1', A, bb1);
const bb2 = ensure(
  `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, \\Bb{if(j_2 \\Pu)}{,}{, i_2 \\On, j_2\\On,}, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
);
const bb1b = ensure(
  `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
);
step('bb1→bb1b collapse', bb1, bb1b);

// Check how On was ADDED earlier in then — find hop that introduces On
for (let i = 0; i < s.length - 1; i++) {
  const a = ensure(s[i]!);
  const b = ensure(s[i + 1]!);
  const aOn = (a.match(/\\On/g) || []).length;
  const bOn = (b.match(/\\On/g) || []).length;
  if (bOn > aOn && !a.includes('\\Bb') && i > 40 && i < 80) {
    console.log(`add On at ${i}: ${just(148, a, b, hyp)}`);
    console.log('  A', a.slice(0, 120));
    console.log('  B', b.slice(0, 120));
  }
}
