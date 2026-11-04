import { stepsFor, just, hypFor, ensure } from './ch19-lab';

const hyp = hypFor(148);
const s = stepsFor(148, 'then');
const step = (l: string, a: string, b: string) => {
  const j = just(148, a, b, hyp);
  console.log(`${l}: ${j ?? 'FAIL'}`);
  return !!j;
};

console.log('=== dump 43-55 ===');
for (let i = 43; i <= 55 && i < s.length; i++) {
  console.log(i, ensure(s[i]!).replace(/\\\\/g, '\\'));
}

console.log('\n=== fail49 bubble i1-block left past i2 ===');
{
  const A = ensure(s[49]!);
  const B = ensure(s[50]!);
  // A: In Ps, Pne,Pne, i2 nPu, j2 nPu, i1 nPu, j1 nPu, i1 On, j1 On, Rc1, Rc2
  // B: In Ps, Pne,Pne, i1 nPu, j1 nPu, i1 On, j1 On, Rc1, i2 nPu, j2 nPu, Rc2
  const r1 = ensure(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, i_1 \\nPu, j_2 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  const r2 = ensure(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, j_2 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  const r3 = ensure(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, j_2 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  const r4 = ensure(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_2 \\nPu, j_2 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  const r5 = ensure(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\On, i_2 \\nPu, j_2 \\nPu, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  const r6 = ensure(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, j_2 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  const r7 = ensure(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, Rc(i_2; j_2),`
  );
  step('A→r1', A, r1);
  step('r1→r2', r1, r2);
  step('r2→r3', r2, r3);
  step('r3→r4', r3, r4);
  step('r4→r5', r4, r5);
  step('r5→r6', r5, r6);
  step('r6→r7/B', r6, r7);
  step('r7=B?', r7, B);
}

console.log('\n=== fail51 interleave ===');
{
  const A = ensure(s[51]!);
  const B = ensure(s[52]!);
  // A: In Ps, Pnes, i1 nPu, j1 nPu, i1 On, j1 On, Rc1, i2 nPu, j2 nPu, i2 On, j2 On, Rc2
  // B: In Ps, Pnes, i1 nPu, i2 nPu, i1 On, i2 On, j1 nPu, j2 nPu, j1 On, j2 On, Rc1, Rc2
  const m1 = ensure(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, Rc(i_1; j_1), j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2),`
  );
  // try stepwise bubbling i2 block left interleaved
  const p: string[] = [
    A,
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\On, i_2 \\nPu, j_1 \\On, Rc(i_1; j_1), j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2),`,
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2),`,
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2),`,
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, j_2 \\nPu, Rc(i_1; j_1), i_2 \\On, j_2\\On, Rc(i_2; j_2),`,
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, i_1 \\On, j_2 \\nPu, j_1 \\On, Rc(i_1; j_1), i_2 \\On, j_2\\On, Rc(i_2; j_2),`,
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, j_2 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), i_2 \\On, j_2\\On, Rc(i_2; j_2),`,
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, j_2 \\nPu, i_1 \\On, j_1 \\On, i_2 \\On, Rc(i_1; j_1), j_2\\On, Rc(i_2; j_2),`,
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, j_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\On, Rc(i_1; j_1), j_2\\On, Rc(i_2; j_2),`,
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, j_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),`,
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, j_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),`,
    // now swap j's past: want i1 nPu, i2 nPu, i1 On, i2 On, j1 nPu, j2 nPu, j1 On, j2 On
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\nPu, j_2 \\nPu, i_2 \\On, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),`,
    B,
  ];
  for (let i = 0; i < p.length - 1; i++) {
    step(`p${i}→p${i + 1}`, ensure(p[i]!), ensure(p[i + 1]!));
  }
}

console.log('\n=== fail52 Pne bubble ===');
{
  const A = ensure(s[52]!);
  const B = ensure(s[53]!);
  // move two Pne right past nPu/On block
  const q: string[] = [
    A,
    `,\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),`,
    `,\\In \\Ps i_1, i_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),`,
    `,\\In \\Ps i_1, i_1 \\nPu, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),`,
    `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),`,
    B,
  ];
  for (let i = 0; i < q.length - 1; i++) {
    step(`q${i}→q${i + 1}`, ensure(q[i]!), ensure(q[i + 1]!));
  }
}

console.log('\n=== fail53 In Ps→Pn ===');
{
  const A = ensure(s[53]!);
  const B = ensure(s[54]!);
  const m1 = ensure(
    `, i_1 \\nPu, \\In \\Ps i_1, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  const m2 = ensure(
    `, i_1 \\nPu, i_2 \\nPu, \\In \\Ps i_1, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  // keep bubbling In Ps right then convert?
  step('A→m1', A, m1);
  step('m1→m2', m1, m2);
  step('A→B', A, B);
}

console.log('\n=== fail55 hyp? ===');
{
  step('55', ensure(s[55]!), ensure(s[56]!));
  console.log('hyp', JSON.stringify(hyp));
}
