import { just, hypFor, stepsFor, ensure, checkPath } from './ch19-lab';

const hyp = hypFor(148);
const s = stepsFor(148, 'then');
const step = (l: string, a: string, b: string) => {
  const j = just(148, a, b, hyp);
  console.log(`${l}: ${j ?? 'FAIL'}`);
  return !!j;
};

console.log('n', s.length);

// FAIL 49: regroup nPu blocks around Rc
{
  console.log('\n=== FAIL 49 ===');
  const A = s[49]!;
  const B = s[50]!;
  console.log('A', ensure(A));
  console.log('B', ensure(B));
  const m1 =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_2 \\nPu, j_2 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  const m2 =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, j_2 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2),';
  const m3 =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, Rc(i_2; j_2),';
  step('A→m1', A, m1);
  step('m1→m2', m1, m2);
  step('m2→m3/B', m2, B);
  step('m2→B raw', m2, B);
  const f = checkPath(148, [A, m1, m2, B].map(ensure), hyp, true);
  console.log('path', f < 0 ? 'OK' : 'broke ' + f);
}

// FAIL 51: interleave i/j
{
  console.log('\n=== FAIL 51 ===');
  const A = s[51]!;
  const B = s[52]!;
  console.log('A', ensure(A));
  console.log('B', ensure(B));
  // A: i1 nPu j1 nPu i1 On j1 On Rc1, i2 nPu j2 nPu i2 On j2 On Rc2
  // B: i1 nPu i2 nPu i1 On i2 On j1 nPu j2 nPu j1 On j2 On Rc1 Rc2
  const cands = [
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, j_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
  ];
  for (let i = 0; i < cands.length; i++) {
    step(`A→c${i}`, A, cands[i]!);
    step(`c${i}→B`, cands[i]!, B);
  }
}

// FAIL 52-53 Ps fold
{
  console.log('\n=== FAIL 52-53 ===');
  for (const i of [52, 53]) {
    console.log(`-- ${i} --`);
    console.log('A', ensure(s[i]!));
    console.log('B', ensure(s[i + 1]!));
    step('direct', s[i]!, s[i + 1]!);
  }
}

// FAIL 55 hyp
{
  console.log('\n=== FAIL 55 ===');
  console.log('A', ensure(s[55]!));
  console.log('B', ensure(s[56]!));
  console.log('hyp', hyp);
  step('direct', s[55]!, s[56]!);
}

// FAIL 56-64 sample
{
  console.log('\n=== FAIL 56+ ===');
  for (const i of [56, 57, 58, 59, 60, 61, 62, 63, 64]) {
    if (i >= s.length - 1) break;
    const j = just(148, s[i]!, s[i + 1]!, hyp);
    console.log(`${i}: ${j ?? 'FAIL'}`);
    if (!j) {
      console.log('  A', ensure(s[i]!).slice(0, 140));
      console.log('  B', ensure(s[i + 1]!).slice(0, 140));
    }
  }
}
