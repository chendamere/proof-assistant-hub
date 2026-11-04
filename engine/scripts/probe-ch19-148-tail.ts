import { just, hypFor, ensure, checkPath } from './ch19-lab';

const hyp = hypFor(148);
const p = (s: string) => ensure(s);
const step = (l: string, a: string, b: string) => {
  const j = just(148, ensure(a), ensure(b), hyp);
  console.log(`${l}: ${j ?? 'FAIL'}`);
  return !!j;
};

// FAIL 105: reverse interleave (reverse of fail60)
{
  console.log('=== 105 reverse interleave ===');
  const A = p(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  const B = p(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  // reverse of fail60 last segment: from interleaved to grouped
  const path = [
    A,
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\nPu, i_2 \\On, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, i_1 \\On, i_2 \\On, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_2 \\nPu, i_1 \\On, j_2 \\nPu, i_2 \\On, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_2 \\nPu, j_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_2 \\nPu, j_2 \\nPu, i_1 \\On, j_1 \\On, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    // now bubble i2 On / j2 On / Rc past? Want i1 On, j1 On before i2 block
    // current: i1 nPu, j1 nPu, i2 nPu, j2 nPu, i1 On, j1 On, i2 On, j2 On, Rc1, Rc2
    // need: i1 nPu, j1 nPu, i1 On, j1 On, i2 nPu, j2 nPu, i2 On, j2 On, Rc1, Rc2
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_2 \\nPu, i_1 \\On, j_2 \\nPu, j_1 \\On, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\On, i_2 \\nPu, j_2 \\nPu, j_1 \\On, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\On, i_2 \\nPu, j_1 \\On, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    B,
  ];
  const f = checkPath(148, path, hyp, true);
  console.log('105', f < 0 ? 'OK' : 'broke ' + f);
}

// FAIL 106: bubble Rc1 left into position before i2 block
{
  console.log('\n=== 106 Rc bubble ===');
  const A = p(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  const B = p(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  const path = [
    A,
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, j_2 \\nPu, i_2 \\On, Rc(i_1; j_1), j_2\\On, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, j_2 \\nPu, Rc(i_1; j_1), i_2 \\On, j_2\\On, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, Rc(i_1; j_1), j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    B,
  ];
  console.log('106', checkPath(148, path, hyp, true) < 0 ? 'OK' : 'FAIL');
}

// FAIL 107: drop Ons
{
  console.log('\n=== 107 drop On ===');
  const A = p(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  const B = p(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  // drop each On via create-copy / null rules near Rc?
  step('direct', A, B);
  const m1 = p(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\On, Rc(i_1; j_1), j_1 \\On, i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  step('A→m1', A, m1);
}

// FAIL 108-109 bubble + transfer
{
  console.log('\n=== 108-109 ===');
  const A108 = p(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  const B108 = p(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  const path108 = [
    A108,
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_2 \\nPu, Rc(i_1; j_1), j_2 \\nPu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, Rc(i_1; j_1), j_2 \\nPu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), j_2 \\nPu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, i_1 \\nPu, j_1 \\nPu, j_2 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, i_1 \\nPu, j_2 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    B108,
  ];
  console.log('108', checkPath(148, path108, hyp, true) < 0 ? 'OK' : 'FAIL');

  const A109 = B108;
  const B109 = p(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  // transfer i2→i1 via 138 with adjacent Pne
  const path109 = [
    A109,
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    B109,
  ];
  // fix: need j1 Pne adjacent for j2→j1 transfer
  console.log('109', checkPath(148, path109, hyp, true) < 0 ? 'OK' : 'FAIL');
}

// FAIL 110 dedup
{
  console.log('\n=== 110 dedup ===');
  const A = p(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  const B = p(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  const m1 = p(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_1 \\nPu, j_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  step('A→m1', A, m1);
  step('m1→B', m1, B);
  step('direct', A, B);
}

// FAIL 111-113 Bb
{
  console.log('\n=== 111-113 Bb ===');
  const A111 = p(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  const B111 = p(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},`
  );
  step('111 direct', A111, B111);
  step('111 derived', A111, B111);
  const { matchesDerivedBbTransition } = await import('../src/inferenceRules/caseFocus');
  console.log('derived?', matchesDerivedBbTransition(A111, B111));

  const A112 = B111;
  const B112 = p(
    `,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{,}{, j_1 \\nPu,}, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  step('112', A112, B112);
  console.log('112 derived?', matchesDerivedBbTransition(A112, B112));

  const A113 = B112;
  const B113 = p(
    `,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  step('113', A113, B113);
  console.log('113 derived?', matchesDerivedBbTransition(A113, B113));
}
