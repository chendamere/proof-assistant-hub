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

// FAIL 137: reverse of fail60 interleave path
{
  console.log('=== FAIL 137 reverse interleave ===');
  const A = ensure(s[137]!);
  const B = ensure(s[138]!);
  // reverse of z2 path (omit trailing Pne on inner; A/B both have sfx)
  const bodies = [
    // A body (interleaved)
    'i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2)',
    // reverse last hops of forward path
    'i_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\nPu, i_2 \\On, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2)',
    'i_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\nPu, j_2 \\nPu, i_2 \\On, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2)',
    'i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, i_1 \\On, j_2 \\nPu, i_2 \\On, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2)',
    'i_1 \\nPu, j_1 \\nPu, i_2 \\nPu, i_1 \\On, j_2 \\nPu, i_2 \\On, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2)',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2)',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2)',
    // now Rc1 left through i2 On block
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, j_2 \\nPu, i_2 \\On, Rc(i_1; j_1), j_2\\On, Rc(i_2; j_2)',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, j_2 \\nPu, Rc(i_1; j_1), i_2 \\On, j_2\\On, Rc(i_2; j_2)',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, Rc(i_1; j_1), j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2)',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2)',
  ];
  const path = bodies.map((b) => ensure(pfx + b + sfx));
  path[0] = A;
  path[path.length - 1] = B;
  const f = checkPath(148, path, hyp, true);
  console.log('path', f < 0 ? 'OK' : 'broke ' + f);
  for (let i = 0; i < path.length - 1; i++) {
    if (!step(`${i}→${i + 1}`, path[i]!, path[i + 1]!)) break;
  }
}

// FAIL 138-142 sample directs + known reverse rules
{
  console.log('\n=== FAIL 138-145 directs ===');
  for (const i of [138, 139, 140, 141, 142, 143, 144, 145]) {
    step(`${i}`, s[i]!, s[i + 1]!);
  }
}

// FAIL 139 drop On — try null-44/45 style reverse (remove On when nPu present)
{
  console.log('\n=== FAIL 139 drop On ===');
  const A = ensure(s[139]!);
  const B = ensure(s[140]!);
  const m1 = ensure(
    pfx +
      'i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, Rc(i_2; j_2)' +
      sfx
  );
  const m2 = ensure(
    pfx + 'i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2)' + sfx
  );
  step('A→m1 drop i2 On', A, m1);
  step('A→m2 drop i1 On first', A, m2);
  step('m1→B', m1, B);
}

// FAIL 143 Bb introduce
{
  console.log('\n=== FAIL 143 Bb ===');
  const A = ensure(s[143]!);
  const B = ensure(s[144]!);
  console.log('A', A);
  console.log('B', B);
  // try with if(
  const mIf = ensure(
    pfx +
      '\\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  step('A→mIf', A, mIf);
  step('mIf→B', mIf, B);
}
