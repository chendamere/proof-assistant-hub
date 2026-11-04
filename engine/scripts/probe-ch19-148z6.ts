import { just, hypFor, ensure, checkPath, stepsFor } from './ch19-lab';

const hyp = hypFor(148);
const s = stepsFor(148, 'then');
const step = (l: string, a: string, b: string) => {
  const j = just(148, ensure(a), ensure(b), hyp);
  console.log(`${l}: ${j ?? 'FAIL'}`);
  return !!j;
};
const pfx = ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,';
const sfx = ', i_1 \\Pne i_2, j_1 \\Pne j_2,';

// FAIL 137 complete
{
  console.log('=== FAIL 137 ===');
  const forward = [
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2)',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, Rc(i_1; j_1), j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2)',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, i_2 \\nPu, j_1 \\On, Rc(i_1; j_1), j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2)',
    'i_1 \\nPu, j_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2)',
    'i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2)',
    'i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, j_2 \\nPu, Rc(i_1; j_1), i_2 \\On, j_2\\On, Rc(i_2; j_2)',
    'i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, i_1 \\On, j_2 \\nPu, j_1 \\On, Rc(i_1; j_1), i_2 \\On, j_2\\On, Rc(i_2; j_2)',
    'i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, j_2 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), i_2 \\On, j_2\\On, Rc(i_2; j_2)',
    'i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, j_2 \\nPu, i_1 \\On, j_1 \\On, i_2 \\On, Rc(i_1; j_1), j_2\\On, Rc(i_2; j_2)',
    'i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, j_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\On, Rc(i_1; j_1), j_2\\On, Rc(i_2; j_2)',
    'i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, j_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2)',
    'i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, i_1 \\On, j_2 \\nPu, i_2 \\On, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2)',
    'i_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\nPu, j_2 \\nPu, i_2 \\On, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2)',
    'i_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\nPu, i_2 \\On, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2)',
    'i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2)',
  ];
  // insert missing Rc mid before last of reverse
  const rev = [...forward].reverse();
  // between rev[13] and rev[14] insert:
  // ..., i2 nPu, j2 nPu, Rc1, i2 On, j2 On, Rc2
  const extra =
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, j_2 \\nPu, Rc(i_1; j_1), i_2 \\On, j_2\\On, Rc(i_2; j_2)';
  const bodies = [...rev.slice(0, 14), extra, rev[14]!];
  const path = bodies.map((b) => ensure(`${pfx}${b}${sfx}`));
  path[0] = ensure(s[137]!);
  path[path.length - 1] = ensure(s[138]!);
  const f = checkPath(148, path, hyp, true);
  console.log('path', f < 0 ? 'OK' : 'broke ' + f);
  for (let i = 0; i < path.length - 1; i++) if (!step(`${i}`, path[i]!, path[i + 1]!)) break;
  // export bodies for apply
  (globalThis as any).__137 = path;
}

// FAIL 140
{
  console.log('\n=== FAIL 140 ===');
  const A = ensure(s[140]!);
  const B = ensure(s[141]!);
  const path = [
    A,
    ensure(pfx + 'i_1 \\nPu, j_1 \\nPu, i_2 \\nPu, Rc(i_1; j_1), j_2 \\nPu, Rc(i_2; j_2)' + sfx),
    ensure(pfx + 'i_1 \\nPu, j_1 \\nPu, i_2 \\nPu, j_2 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx),
    ensure(pfx + 'i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, j_2 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx),
    ensure(pfx + 'i_2 \\nPu, i_1 \\nPu, j_1 \\nPu, j_2 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx),
    ensure(pfx + 'i_2 \\nPu, i_1 \\nPu, j_2 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx),
    B,
  ];
  const f = checkPath(148, path, hyp, true);
  console.log('path', f < 0 ? 'OK' : 'broke ' + f);
  for (let i = 0; i < path.length - 1; i++) step(`${i}`, path[i]!, path[i + 1]!);
}

// FAIL 141 transfer reverse (mirror of early 138 path)
{
  console.log('\n=== FAIL 141 ===');
  const A = ensure(s[141]!);
  const B = ensure(s[142]!);
  // A: i2 nPu j2 nPu i1 nPu j1 nPu Rc Rc
  // B: i1 nPu j1 nPu i1 nPu j1 nPu Rc Rc  (138 transfer i2→i1, j2→j1)
  // Earlier forward: i1 j1 i1 j1 → move i1 past Pne → 138 → bubble
  // Reverse: need 138 then reorder
  const path = [
    A,
    ensure(pfx + 'i_2 \\nPu, j_1 \\Pne j_2, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2,'), // bad
  ];
  // Use known earlier transfer reverse from before hyp (tex 1501-1504 area reverse)
  // Forward then: ... i1 nPu, j1 nPu, i1 nPu, j1 nPu → bubble → 138 → i2 nPu, j2 nPu, i1 nPu, j1 nPu
  // Reverse of probe-v fail31:
  const tpath = [
    A,
    ensure(pfx + 'j_2 \\nPu, i_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx),
    ensure(pfx + 'j_2 \\nPu, i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx),
    ensure(pfx + 'i_1 \\nPu, j_2 \\nPu, i_2 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx),
    ensure(pfx + 'i_1 \\nPu, j_2 \\nPu, j_1 \\nPu, i_2 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx),
    ensure(pfx + 'i_1 \\nPu, j_1 \\nPu, j_2 \\nPu, i_2 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx),
    // now 138 j2→j1 and i2→i1 with Pne adjacent
    ensure(pfx + 'i_1 \\nPu, j_1 \\nPu, j_2 \\nPu, i_1 \\Pne i_2, i_2 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), j_1 \\Pne j_2,'),
  ];
  // Simpler: mirror exact earlier mids from tex 1498-1504 reversed
  const simple = [
    A,
    ensure(pfx + 'i_2 \\nPu, i_1 \\nPu, j_2 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx),
    ensure(pfx + 'i_1 \\nPu, i_2 \\nPu, j_2 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx),
    ensure(pfx + 'i_1 \\nPu, j_2 \\nPu, i_2 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx),
    ensure(pfx + 'i_1 \\nPu, j_1 \\nPu, i_2 \\nPu, j_2 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx),
    // apply 138 twice with Pne next to atoms — need move Pne
    ensure(pfx + 'i_1 \\nPu, j_1 \\nPu, i_1 \\Pne i_2, i_2 \\nPu, j_2 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), j_1 \\Pne j_2,'),
    ensure(pfx + 'i_1 \\nPu, j_1 \\nPu, i_1 \\Pne i_2, i_1 \\nPu, j_2 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), j_1 \\Pne j_2,'),
    ensure(pfx + 'i_1 \\nPu, j_1 \\nPu, i_1 \\nPu, i_1 \\Pne i_2, j_2 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), j_1 \\Pne j_2,'),
    ensure(pfx + 'i_1 \\nPu, j_1 \\nPu, i_1 \\nPu, j_1 \\Pne j_2, j_2 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2,'),
    ensure(pfx + 'i_1 \\nPu, j_1 \\nPu, i_1 \\nPu, j_1 \\Pne j_2, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2,'),
    B,
  ];
  for (let i = 0; i < simple.length - 1; i++) {
    if (!step(`s${i}`, simple[i]!, simple[i + 1]!)) break;
  }
}

// FAIL 142 collapse
{
  console.log('\n=== FAIL 142 ===');
  const A = ensure(s[142]!);
  const B = ensure(s[143]!);
  const m1 = ensure(pfx + 'i_1 \\nPu, i_1 \\nPu, j_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx);
  const m2 = ensure(pfx + 'i_1 \\nPu, j_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx);
  step('A→m1', A, m1);
  step('m1→m2', m1, m2);
  step('m2→B', m2, B);
  step('A→B', A, B);
}

// FAIL 143-145
{
  console.log('\n=== FAIL 143-145 ===');
  const A = ensure(s[143]!);
  const B = ensure(s[144]!);
  const C = ensure(s[145]!);
  const D = ensure(s[146]!);
  const c2 = ensure(
    pfx +
      'i_1 \\nPu, j_1 \\nPu, \\Bb{j_1 \\Pu}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  step('A→c2', A, c2);
  // push i1 nPu into true only via bifiu / 20
  const c3 = ensure(
    pfx +
      'j_1 \\nPu, \\Bb{j_1 \\Pu}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  const c4 = ensure(
    pfx +
      '\\Bb{j_1 \\Pu}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  const c5 = ensure(
    pfx +
      '\\Bb{j_1 \\Pu}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  step('c2→c3', c2, c3);
  step('c2→c4', c2, c4);
  step('c2→c5/B', c2, B);
  step('c3→c4', c3, c4);
  step('c4→c5/B', c4, B);
  step('c4→B', c4, B);

  // B→C factor
  console.log('B', B);
  console.log('C', C);
  const f1 = ensure(
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{j_1 \\Pu}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  const f2 = ensure(
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{j_1 \\Pu}{,}{, j_1 \\nPu,}, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
  );
  step('B→f1', B, f1);
  step('B→f2/C', B, C);
  step('f1→f2', f1, f2);
  step('f2→C', f2, C);
  step('C→D', C, D);
}
