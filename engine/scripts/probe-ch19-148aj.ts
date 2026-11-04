import { just, ensure, hypFor } from './ch19-lab';

const hyp = hypFor(148);
const step = (l: string, a: string, b: string) => {
  const j = just(148, ensure(a), ensure(b), hyp);
  console.log(`${l}: ${j ?? 'FAIL'}`);
  return !!j;
};

// Rule 35: In Ps i, i On → i On, In Pn i
// Also need reverse for after hyp: In Pn i, ... → In Ps
console.log('=== rule 35 variants ===');
step(
  '35 forward',
  `,\\In \\Ps i_1, i_1 \\On,`,
  `,i_1 \\On, \\In \\Pn i_1,`
);
step(
  '35 reverse',
  `,i_1 \\On, \\In \\Pn i_1,`,
  `,\\In \\Ps i_1, i_1 \\On,`
);

// After fail52: In Ps, i1 nPu, i2 nPu, i1 On, i2 On, j..., Pne, Rc
// Need i1 On adjacent to In Ps, apply 35, then rearrange to hyp form
{
  console.log('\n=== fail53 via 35 ===');
  const A = ensure(
    `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  // get In Ps, i1 On adjacent
  const m1 = ensure(
    `,\\In \\Ps i_1, i_1 \\On, i_1 \\nPu, i_2 \\nPu, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  step('A→m1', A, m1);
  // maybe bubble i1 On left past nPus
  const a1 = ensure(
    `,\\In \\Ps i_1, i_1 \\nPu, i_1 \\On, i_2 \\nPu, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  const a2 = ensure(
    `,\\In \\Ps i_1, i_1 \\On, i_1 \\nPu, i_2 \\nPu, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  step('A→a1', A, a1);
  step('a1→a2', a1, a2);
  const a3 = ensure(
    `,i_1 \\On, \\In \\Pn i_1, i_1 \\nPu, i_2 \\nPu, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  step('a2→a3 rule35', a2, a3);
  // continue to B: nPu/On..., In Pn, Pne, Rc
  const B = ensure(
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, \\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  // from a3 bubble In Pn right past nPu/On to before Pne, and i1 On into the On block
  const chain = [
    `,i_1 \\nPu, i_1 \\On, \\In \\Pn i_1, i_2 \\nPu, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, \\In \\Pn i_1, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, \\In \\Pn i_1, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, \\In \\Pn i_1, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, \\In \\Pn i_1, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, \\In \\Pn i_1, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, \\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
  ];
  let cur = a3;
  for (let i = 0; i < chain.length; i++) {
    const n = ensure(chain[i]!);
    if (!step(`c${i}`, cur, n)) break;
    cur = n;
  }
  step('=B', cur, B);
}

// Reverse after hyp: In Pn → In Ps via reverse 35
{
  console.log('\n=== fail55 via reverse 35 ===');
  // After hyp: nPu/On..., In Pn, Pne, Rc, hyp Pne
  const A = ensure(
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, \\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  const B = ensure(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  // Get i1 On next to In Pn then reverse 35
  const m1 = ensure(
    `,i_1 \\nPu, i_2 \\nPu, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\On, \\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  const m2 = ensure(
    `,i_1 \\nPu, i_2 \\nPu, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, \\In \\Ps i_1, i_1 \\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  step('A→m1', A, m1);
  step('m1→m2 rev35', m1, m2);
  // Also try: bubble In Pn left next to i1 On (already adjacent in A as ... i1 On, i2 On, j1 nPu... In Pn)
  // Move i1 On right next to In Pn
  const r1 = ensure(
    `,i_1 \\nPu, i_2 \\nPu, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\On, \\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  // from A: move i1 On through i2 On, j nPu/On
  const s1 = ensure(
    `,i_1 \\nPu, i_2 \\nPu, i_2 \\On, i_1 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, \\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  step('A→s1', A, s1);
}
