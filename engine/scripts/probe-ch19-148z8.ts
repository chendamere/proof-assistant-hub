import { just, hypFor, ensure, checkPath, stepsFor } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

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

// FAIL 137 finer at break
{
  console.log('=== FAIL 137 fine ===');
  const bodies = [
    'i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On',
    'i_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\nPu, i_2 \\On, j_2 \\nPu, j_1 \\On, j_2\\On',
    'i_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\nPu, j_2 \\nPu, i_2 \\On, j_1 \\On, j_2\\On',
    'i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, i_1 \\On, j_2 \\nPu, i_2 \\On, j_1 \\On, j_2\\On',
    'i_1 \\nPu, j_1 \\nPu, i_2 \\nPu, i_1 \\On, j_2 \\nPu, i_2 \\On, j_1 \\On, j_2\\On',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_1 \\On, j_2\\On',
    // finer:
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, i_2 \\nPu, j_2 \\nPu, j_1 \\On, i_2 \\On, j_2\\On',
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

// FAIL 141: start from exact early reverse of tex transfer mids
{
  console.log('\n=== FAIL 141 from book reverse ===');
  // Forward tex ~1496-1504 area (before On version):
  // i1 nPu j1 nPu i1 nPu j1 nPu → ... → i2 nPu j2 nPu i1 nPu j1 nPu
  // Reverse of probe-v fail31 exactly:
  const A = ensure(s[141]!);
  const B = ensure(s[142]!);
  const path = [
    A,
    ensure(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_2 \\nPu, i_2 \\nPu,i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    ensure(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\nPu, i_2 \\nPu,i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    ensure(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_1 \\nPu,i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    ensure(`,\\In \\Ps i_1, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, j_1 \\nPu,i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    ensure(`,\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_1 \\nPu,i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    ensure(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu,i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    B,
  ];
  // First check just(A, path1) - path1 uses 138 on j2?
  for (let i = 0; i < path.length - 1; i++) if (!step(`${i}`, path[i]!, path[i + 1]!)) break;
}

// FAIL 143: c2 → c1
{
  console.log('\n=== FAIL 143 c2→c1→B ===');
  const A = ensure(s[143]!);
  const B = ensure(s[144]!);
  const c2 = ensure(
    pfx +
      'i_1 \\nPu, j_1 \\nPu, \\Bb{j_1 \\Pu}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  const c1 = ensure(
    pfx +
      'i_1 \\nPu, \\Bb{j_1 \\Pu}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  step('A→c2', A, c2);
  step('c2→c1', c2, c1);
  step('c1→B', c1, B);
  // alternate: from c2 use 20 to push j1 into false while also putting i1 into both?
  const c2c = ensure(
    pfx +
      'i_1 \\nPu, \\Bb{j_1 \\Pu}{, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  step('c2→c2c', c2, c2c);
  step('c2c→B', c2c, B);
  // push i1 into true from c1
  const c1b = ensure(
    pfx +
      '\\Bb{j_1 \\Pu}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  step('c1→c1b/B', c1, B);
}

// FAIL 144: factor i1 nPu — try derived
{
  console.log('\n=== FAIL 144 factor ===');
  const B = ensure(s[144]!);
  const C = ensure(s[145]!);
  const D = ensure(s[146]!);
  // Move i1 nPu from false? B false has i1 nPu j1 nPu. True has i1 nPu.
  // Factor common i1 nPu:
  const g1 = ensure(
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{j_1 \\Pu}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  console.log('derived B→g1', matchesDerivedBbTransition(B, g1));
  console.log('derived B→C', matchesDerivedBbTransition(B, C));
  // factor step by step: first factor In Ps Pne from outside... they're already outside.
  // Maybe need create-copy then Os? Or unfactor reverse.
  // Try: merge false i1 into structure via 53 remove from false first
  const h1 = ensure(
    pfx +
      '\\Bb{j_1 \\Pu}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  step('B→h1 drop false i1', B, h1);
  step('h1→g1', h1, g1);
  step('g1→C', g1, C);

  // FAIL 145: focus then drop j1 nPu
  const focus = ensure(
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
  );
  step('C→focus', C, focus);
  // drop j1 nPu when? maybe 57 or with i1 nPu
  const drop = ensure(
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
  );
  step('focus→drop/D', focus, D);
  step('focus→drop', focus, drop);
  step('drop=D', drop, D);
}
