import { stepsFor, just, hypFor, ensure, checkPath } from './ch19-lab';

const hyp = hypFor(148);
const s = stepsFor(148, 'then');
console.log('n', s.length);
const fails: number[] = [];
for (let i = 0; i < s.length - 1; i++) {
  if (!just(148, s[i]!, s[i + 1]!, hyp)) fails.push(i);
}
console.log('fails', fails.join(',') || 'NONE');

const step = (l: string, a: string, b: string) => {
  const j = just(148, ensure(a), ensure(b), hyp);
  console.log(`${l}: ${j ?? 'FAIL'}`);
  return !!j;
};

for (const i of fails.slice(0, 6)) {
  console.log(`\nFAIL ${i}`);
  console.log('A', ensure(s[i]!));
  console.log('B', ensure(s[i + 1]!));
}

// hyp add trailing Pne
{
  console.log('\n=== hyp ===');
  const L = ensure(
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, \\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  const R = ensure(
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, \\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  step('hyp ctx', L, R);
}

// fail after hyp: restore In Ps + reorder
if (fails.length) {
  const i = fails.find((x) => ensure(s[x]!).includes('\\In \\Pn') && ensure(s[x + 1]!).includes('\\In \\Ps')) ?? -1;
  if (i >= 0) {
    console.log('\n=== Pn→Ps restore @', i, '===');
    const A = ensure(s[i]!);
    const B = ensure(s[i + 1]!);
    // reverse of nsiin: i On, In Pn → In Ps, i On ? or In Pn, i On → ...
    // nsiin was In Ps, i On → i On, In Pn. Reverse: i On, In Pn → In Ps, i On
    const m1 = ensure(
      `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), \\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,`
    );
    // Try: move In Pn next to i1 On then reverse nsiin
    const r1 = ensure(
      `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, \\In \\Pn i_1, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
    );
    const r2 = ensure(
      `,i_1 \\nPu, i_2 \\nPu, \\In \\Ps i_1, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
    );
    step('A→r1', A, r1);
    step('r1→r2 rev nsiin', r1, r2);
    step('r2→B?', r2, B);
  }
}
