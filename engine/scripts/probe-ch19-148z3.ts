import { just, hypFor, ensure, checkPath, stepsFor } from './ch19-lab';

const hyp = hypFor(148);
const s = stepsFor(148, 'then');
const step = (l: string, a: string, b: string) => {
  const j = just(148, ensure(a), ensure(b), hyp);
  console.log(`${l}: ${j ?? 'FAIL'}`);
  return !!j;
};

console.log('n', s.length, 'fail91 A/B');
console.log('A', ensure(s[91]!));
console.log('B', ensure(s[93]!)); // after hyp at 92

// FAIL 91 path from am
{
  console.log('\n=== FAIL 91 ===');
  const A = ensure(s[91]!);
  const B = ensure(s[92]!); // before hyp - the Pn form without extra Pne
  const path = [
    A,
    `,\\In \\Ps i_1, i_1 \\nPu, i_1 \\On, i_2 \\nPu, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
    `,\\In \\Ps i_1, i_1 \\On, i_1 \\nPu, i_2 \\nPu, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
    `,i_1 \\On, \\In \\Pn i_1, i_1 \\nPu, i_2 \\nPu, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
    `,i_1 \\On, i_1 \\nPu, \\In \\Pn i_1, i_2 \\nPu, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
    `,i_1 \\nPu, i_1 \\On, \\In \\Pn i_1, i_2 \\nPu, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
    `,i_1 \\nPu, i_1 \\On, i_2 \\nPu, \\In \\Pn i_1, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, \\In \\Pn i_1, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, \\In \\Pn i_1, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, \\In \\Pn i_1, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, \\In \\Pn i_1, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, \\In \\Pn i_1, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, \\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
    B,
  ];
  const f = checkPath(148, path.map(ensure), hyp, true);
  console.log('path', f < 0 ? 'OK' : 'broke ' + f);
  for (let i = 0; i < path.length - 1; i++) {
    if (!step(`${i}→${i + 1}`, path[i]!, path[i + 1]!)) break;
  }
}

// FAIL 93 first few
{
  console.log('\n=== FAIL 93 head ===');
  const A = ensure(s[93]!);
  const B = ensure(s[94]!);
  console.log('A', A);
  console.log('B', B);
  const m1 = ensure(
    `,i_1 \\nPu, i_2 \\nPu, i_2 \\On, i_1 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, \\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  step('A→m1', A, m1);
}
