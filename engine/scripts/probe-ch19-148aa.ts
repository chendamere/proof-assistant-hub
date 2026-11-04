import { stepsFor, just, hypFor, ensure } from './ch19-lab';

const hyp = hypFor(148);
const step = (l: string, a: string, b: string) => {
  const j = just(148, ensure(a), ensure(b), hyp);
  console.log(`${l}: ${j ?? 'FAIL'}`);
  return !!j;
};

// fail51 adjacent — keep j_2\On without space
{
  console.log('=== fail51 adjacent ===');
  const p = (tail: string) =>
    ensure(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, ${tail}`);
  // A
  const a0 = p('i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2),');
  // B
  const goal = p('i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),');
  console.log('a0', a0);
  console.log('goal', goal);

  // Move Rc1 right past i2 block to gather Rcs
  const g1 = p('i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, Rc(i_1; j_1), j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2),');
  const g2 = p('i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, j_2 \\nPu, Rc(i_1; j_1), i_2 \\On, j_2\\On, Rc(i_2; j_2),');
  const g3 = p('i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, j_2 \\nPu, i_2 \\On, Rc(i_1; j_1), j_2\\On, Rc(i_2; j_2),');
  const g4 = p('i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),');
  step('a0→g1', a0, g1);
  step('g1→g2', g1, g2);
  step('g2→g3', g2, g3);
  step('g3→g4', g3, g4);

  // From g4 reshuffle to goal: i1 nPu, i2 nPu, i1 On, i2 On, j1 nPu, j2 nPu, j1 On, j2 On, Rc1, Rc2
  // g4: i1 nPu, j1 nPu, i1 On, j1 On, i2 nPu, j2 nPu, i2 On, j2 On, Rc1, Rc2
  const r1 = p('i_1 \\nPu, j_1 \\nPu, i_1 \\On, i_2 \\nPu, j_1 \\On, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),');
  const r2 = p('i_1 \\nPu, j_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\On, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),');
  const r3 = p('i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),');
  const r4 = p('i_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\nPu, j_1 \\On, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),');
  const r5 = p('i_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\nPu, i_2 \\On, j_1 \\On, j_2 \\nPu, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),');
  // need i2 On next to i1 On: i1 nPu, i2 nPu, i1 On, i2 On, j1 nPu, j2 nPu, j1 On, j2 On
  const r4b = p('i_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),');
  const r5b = p('i_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\nPu, j_2 \\nPu, i_2 \\On, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),');
  const r6b = p('i_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\nPu, i_2 \\On, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),');
  const r7b = p('i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),');
  step('g4→r1', g4, r1);
  step('r1→r2', r1, r2);
  step('r2→r3', r2, r3);
  step('r3→r4', r3, r4);
  step('r4→r5', r4, r5);
  // alternate from r3
  step('r3→r4b', r3, r4b);
  step('r4b→r5b', r4b, r5b);
  step('r5b→r6b', r5b, r6b);
  step('r6b→r7b/goal', r6b, goal);
  step('r7b=goal', r7b, goal);
}

// fail52: after bubbling i1 Pne to before Rc, bubble j1 Pne from front
{
  console.log('\n=== fail52 finish ===');
  // After t8 from prior: In Ps, j1 Pne, i1 nPu...j2 On, i1 Pne, Rc1, Rc2
  const cur = ensure(
    `,\\In \\Ps i_1, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, i_1 \\Pne i_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  const goal = ensure(
    `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  // bubble j1 Pne right one step at a time
  const steps = [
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
  let c = cur;
  for (let i = 0; i < steps.length; i++) {
    const n = ensure(steps[i]!);
    if (!step(`j${i}`, c, n)) break;
    c = n;
  }
  step('final=goal', c, goal);
}

// fail53: bubble In Ps then Ps→Pn
{
  console.log('\n=== fail53 bubble ===');
  const A = ensure(
    `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  const B = ensure(
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, \\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  console.log('A', A);
  console.log('B', B);
  const chain = [
    `,i_1 \\nPu, \\In \\Ps i_1, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
    `,i_1 \\nPu, i_2 \\nPu, \\In \\Ps i_1, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, \\In \\Ps i_1, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, \\In \\Ps i_1, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, \\In \\Ps i_1, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, \\In \\Ps i_1, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, \\In \\Ps i_1, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, \\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
  ];
  let c = A;
  for (let i = 0; i < chain.length; i++) {
    const n = ensure(chain[i]!);
    if (!step(`p${i}`, c, n)) {
      console.log('stuck', ensure(c).slice(0, 140));
      break;
    }
    c = n;
  }
  step('=B', c, B);
}
