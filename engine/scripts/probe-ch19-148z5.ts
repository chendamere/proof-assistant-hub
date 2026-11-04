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

// FAIL 137: exact reverse of forward path from tex ~1528-1554
// Forward bodies (from earlier successful insert, reading order A_sep → B_int):
// We'll reverse a verified forward path
{
  console.log('=== FAIL 137 exact reverse ===');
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
  const reverse = [...forward].reverse();
  const path = reverse.map((b) => ensure(pfx + b + ',' + sfx.slice(2))); // sfx already has leading comma space
  // fix: sfx = ', i_1 \Pne...'
  const path2 = reverse.map((b) => ensure(`${pfx}${b}${sfx}`));
  path2[0] = ensure(s[137]!);
  path2[path2.length - 1] = ensure(s[138]!);
  const f = checkPath(148, path2, hyp, true);
  console.log('path', f < 0 ? 'OK' : 'broke ' + f);
  for (let i = 0; i < path2.length - 1; i++) {
    if (!step(`${i}→${i + 1}`, path2[i]!, path2[i + 1]!)) {
      console.log('broke body', reverse[i]);
      console.log('next', reverse[i + 1]);
      break;
    }
  }
}

// FAIL 138: Rc bubble reverse (separated with On → Rc between)
{
  console.log('\n=== FAIL 138 ===');
  const A = ensure(s[138]!);
  const B = ensure(s[139]!);
  // A: i1 nPu j1 nPu i1 On j1 On i2 nPu j2 nPu i2 On j2 On Rc1 Rc2 +sfx
  // B: i1 nPu j1 nPu i1 On j1 On Rc1, i2 nPu j2 nPu i2 On j2 On Rc2 +sfx
  const path = [
    A,
    ensure(
      pfx +
        'i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, j_2 \\nPu, i_2 \\On, Rc(i_1; j_1), j_2\\On, Rc(i_2; j_2)' +
        sfx
    ),
    ensure(
      pfx +
        'i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, j_2 \\nPu, Rc(i_1; j_1), i_2 \\On, j_2\\On, Rc(i_2; j_2)' +
        sfx
    ),
    ensure(
      pfx +
        'i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, Rc(i_1; j_1), j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2)' +
        sfx
    ),
    B,
  ];
  const f = checkPath(148, path, hyp, true);
  console.log('path', f < 0 ? 'OK' : 'broke ' + f);
  for (let i = 0; i < path.length - 1; i++) step(`${i}→${i + 1}`, path[i]!, path[i + 1]!);
}

// FAIL 139 confirmed two-step drop
{
  console.log('\n=== FAIL 139 ===');
  const A = ensure(s[139]!);
  const B = ensure(s[140]!);
  const m1 = ensure(
    pfx + 'i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, Rc(i_2; j_2)' + sfx
  );
  step('A→m1', A, m1);
  step('m1→B', m1, B);
}

// FAIL 140-142
{
  console.log('\n=== FAIL 140-142 ===');
  const A140 = ensure(s[140]!);
  const B140 = ensure(s[141]!);
  // A: pairs with Rc between, no On
  // B: i2 nPu j2 nPu i1 nPu j1 nPu Rc1 Rc2
  const m1 = ensure(
    pfx + 'i_1 \\nPu, j_1 \\nPu, i_2 \\nPu, j_2 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx
  );
  step('140 A→m1', A140, m1);
  step('140 m1→B', m1, B140);

  // 141: transfer reverse 138
  const A141 = ensure(s[141]!);
  const B141 = ensure(s[142]!);
  const t1 = ensure(
    pfx + 'i_2 \\nPu, j_1 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx
  );
  const t2 = ensure(
    pfx + 'j_1 \\nPu, i_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx
  );
  // better: reverse of earlier transfer path
  step('141 direct', A141, B141);
  const tpath = [
    A141,
    ensure(pfx + 'i_2 \\nPu, i_1 \\nPu, j_2 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx),
    ensure(pfx + 'i_1 \\nPu, i_2 \\nPu, j_2 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx),
    ensure(pfx + 'i_1 \\nPu, j_2 \\nPu, i_2 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx),
    ensure(pfx + 'i_1 \\nPu, j_1 \\nPu, i_2 \\nPu, j_2 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx),
    // then dup via 138?
    B141,
  ];
  for (let i = 0; i < tpath.length - 1; i++) step(`141.${i}`, tpath[i]!, tpath[i + 1]!);

  // 142 collapse
  step('142', s[142]!, s[143]!);
}

// FAIL 143-145 Bb
{
  console.log('\n=== FAIL 143-145 ===');
  const A = ensure(s[143]!);
  const B = ensure(s[144]!);
  const C = ensure(s[145]!);
  const D = ensure(s[146]!);
  // try bifiu from false having j1 nPu already outside?
  const cands = [
    pfx + '\\Bb{j_1 \\Pu}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},',
    pfx + 'i_1 \\nPu, \\Bb{j_1 \\Pu}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},',
    pfx + 'i_1 \\nPu, j_1 \\nPu, \\Bb{j_1 \\Pu}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},',
  ];
  for (let i = 0; i < cands.length; i++) {
    step(`A→c${i}`, A, cands[i]!);
    step(`c${i}→B`, cands[i]!, B);
  }
  step('B→C', B, C);
  step('C→D', C, D);
  // factor then focus
  const mid = ensure(
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{j_1 \\Pu}{,}{, j_1 \\nPu,}, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
  );
  step('B→mid', B, mid);
  step('mid→C', mid, C);
}
