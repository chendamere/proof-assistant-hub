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
const rc = ', Rc(i_1; j_1), Rc(i_2; j_2)';

// FAIL 137: de-interleave with Rc at end
{
  console.log('=== FAIL 137 ===');
  const bodies = [
    // A interleaved
    'i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On',
    'i_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\nPu, i_2 \\On, j_2 \\nPu, j_1 \\On, j_2\\On',
    'i_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\nPu, j_2 \\nPu, i_2 \\On, j_1 \\On, j_2\\On',
    'i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, i_1 \\On, j_2 \\nPu, i_2 \\On, j_1 \\On, j_2\\On',
    'i_1 \\nPu, j_1 \\nPu, i_2 \\nPu, i_1 \\On, j_2 \\nPu, i_2 \\On, j_1 \\On, j_2\\On',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_1 \\On, j_2\\On',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, i_2 \\nPu, j_1 \\On, j_2 \\nPu, i_2 \\On, j_2\\On',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On',
  ];
  const path = bodies.map((b) => ensure(`${pfx}${b}${rc}${sfx}`));
  path[0] = ensure(s[137]!);
  path[path.length - 1] = ensure(s[138]!);
  const f = checkPath(148, path, hyp, true);
  console.log('path', f < 0 ? 'OK' : 'broke ' + f);
  for (let i = 0; i < path.length - 1; i++) if (!step(`${i}`, path[i]!, path[i + 1]!)) break;
}

// FAIL 141: reverse of early transfer — use 138 with Pne adjacent
{
  console.log('\n=== FAIL 141 ===');
  const A = ensure(s[141]!);
  const B = ensure(s[142]!);
  // Mirror probe-v fail31 reversed:
  // Forward: A(i1j1 i1j1) → move i1 nPu next to i1 Pne → 138 i1→i2 → bubble → move j1 → 138 j1→j2
  // Reverse:
  const path = [
    A,
    // move i2 nPu next to i1 Pne (which is after j1 Pne currently at front... Pne are after pfx)
    // A = pfx + i2 nPu, j2 nPu, i1 nPu, j1 nPu, Rc Rc + sfx(Pne)
    // Move trailing Pne left first? sfx Pne are at end. Need i1 Pne next to i2 nPu for 138 reverse.
    ensure(pfx + 'i_2 \\nPu, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, i_1 \\Pne i_2, Rc(i_1; j_1), Rc(i_2; j_2), j_1 \\Pne j_2,'),
    ensure(pfx + 'i_2 \\nPu, j_2 \\nPu, i_1 \\nPu, i_1 \\Pne i_2, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), j_1 \\Pne j_2,'),
    ensure(pfx + 'i_2 \\nPu, j_2 \\nPu, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), j_1 \\Pne j_2,'),
    ensure(pfx + 'i_2 \\nPu, i_1 \\Pne i_2, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), j_1 \\Pne j_2,'),
    ensure(pfx + 'i_1 \\Pne i_2, i_2 \\nPu, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), j_1 \\Pne j_2,'),
    // 138 reverse: i2 nPu → i1 nPu when next to i1 Pne i2
    ensure(pfx + 'i_1 \\Pne i_2, i_1 \\nPu, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), j_1 \\Pne j_2,'),
    ensure(pfx + 'i_1 \\nPu, i_1 \\Pne i_2, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), j_1 \\Pne j_2,'),
    ensure(pfx + 'i_1 \\nPu, j_2 \\nPu, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), j_1 \\Pne j_2,'),
    ensure(pfx + 'i_1 \\nPu, j_2 \\nPu, i_1 \\nPu, i_1 \\Pne i_2, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), j_1 \\Pne j_2,'),
    ensure(pfx + 'i_1 \\nPu, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, i_1 \\Pne i_2, Rc(i_1; j_1), Rc(i_2; j_2), j_1 \\Pne j_2,'),
    // now j2 → j1 via 138
    ensure(pfx + 'i_1 \\nPu, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2,'),
    ensure(pfx + 'i_1 \\nPu, j_2 \\nPu, i_1 \\nPu, j_1 \\Pne j_2, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2,'),
    ensure(pfx + 'i_1 \\nPu, j_2 \\nPu, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2,'),
    ensure(pfx + 'i_1 \\nPu, j_1 \\Pne j_2, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2,'),
    ensure(pfx + 'i_1 \\nPu, j_1 \\Pne j_2, j_1 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2,'),
    B,
  ];
  for (let i = 0; i < path.length - 1; i++) if (!step(`${i}`, path[i]!, path[i + 1]!)) break;
}

// FAIL 143 complete via 20-jnubifi
{
  console.log('\n=== FAIL 143 ===');
  const A = ensure(s[143]!);
  const B = ensure(s[144]!);
  const c2 = ensure(
    pfx +
      'i_1 \\nPu, j_1 \\nPu, \\Bb{j_1 \\Pu}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  // 20-jnubifi: push j_1 nPu into false only? try from A with i1 outside
  const c1 = ensure(
    pfx +
      'i_1 \\nPu, \\Bb{j_1 \\Pu}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  step('A→c1', A, c1);
  step('A→c2', A, c2);
  step('c1→B', c1, B);
  // from c2 push i1 into true and false via bifiu copy?
  const c2b = ensure(
    pfx +
      'j_1 \\nPu, i_1 \\nPu, \\Bb{j_1 \\Pu}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  step('c2→c2b', c2, c2b);
  // Try 53-style add to false then push
  const add = ensure(
    pfx +
      'i_1 \\nPu, \\Bb{j_1 \\Pu}{, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  step('c1→add', c1, add);
  step('add→B', add, B);
}

// FAIL 144-145
{
  console.log('\n=== FAIL 144-145 ===');
  const B = ensure(s[144]!);
  const C = ensure(s[145]!);
  const D = ensure(s[146]!);
  // factor common prefix out of Bb one atom at a time
  const f1 = ensure(
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{j_1 \\Pu}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  // true arm still has i1 nPu — need remove from true or factor differently
  // Book: B has i1 nPu in BOTH arms. Factor i1 nPu out:
  const g1 = ensure(
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{j_1 \\Pu}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  step('B→g1', B, g1);
  // factor Rc pairs out of both arms
  const g2 = ensure(
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{j_1 \\Pu}{,}{, j_1 \\nPu,}, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
  );
  step('g1→g2', g1, g2);
  step('g2=C', g2, C);
  step('B→C', B, C);
  // eliminate empty Bb via focus/merge when true empty and false is j1 nPu with cond j1 Pu
  step('C→D', C, D);
  // mid: focus to false
  const focus = ensure(
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
  );
  step('C→focus', C, focus);
  step('focus→D', focus, D);
}
