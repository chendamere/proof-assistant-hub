import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const s = stepsFor(139, 'flat');

// FAIL@21 complete path
{
  const L = s[21]!;
  const R = s[22]!;
  console.log('=== FAIL@21 ===');
  const a1 = L.replace('{, \\Or,}', '{, i_0 \\Pe j_0, \\Or,}');
  const a2 = a1.replace('{, i_0 \\Pe j_0, \\Or,}', '{, i_0 \\Pe j_0, i_0 \\Pu, i_0 \\nPu,}');
  // bubble Pe to end
  const a3 = a2.replace('{, i_0 \\Pe j_0, i_0 \\Pu, i_0 \\nPu,}', '{, i_0 \\Pu, i_0 \\Pe j_0, i_0 \\nPu,}');
  const a4 = a3.replace('{, i_0 \\Pu, i_0 \\Pe j_0, i_0 \\nPu,}', '{, i_0 \\Pu, i_0 \\nPu, i_0 \\Pe j_0,}');
  console.log(
    'path',
    checkPath(139, [L, a1, a2, a3, a4], null, true),
    'a4==R',
    ensure(a4) === ensure(R)
  );
}

// FAIL@22 path confirm
{
  const L = s[22]!;
  const R = s[23]!;
  console.log('\n=== FAIL@22 ===');
  const m1 = L.replace('{,i_0 \\Pu, i_0 \\nPu, i_0 \\Pe j_0,}', '{,i_0 \\Pu, i_0 \\Pe j_0, i_0 \\nPu,}');
  const m2 = m1.replace('{,i_0 \\Pu, i_0 \\Pe j_0, i_0 \\nPu,}', '{,i_0 \\Pu, i_0 \\Pe j_0, j_0 \\nPu,}');
  const m3 = m2.replace('{,i_0 \\Pu, i_0 \\Pe j_0, j_0 \\nPu,}', '{,i_0 \\Pu, j_0 \\nPu, i_0 \\Pe j_0,}');
  console.log('path', checkPath(139, [L, m1, m2, m3], null, true), '==R', ensure(m3) === ensure(R));
}

// FAIL@23 factor j0 nPu out of Bb then-arm (shared with else? else already has j0 nPu)
{
  const L = s[23]!;
  const R = s[24]!;
  console.log('\n=== FAIL@23 ===');
  console.log('L', L);
  console.log('R', R);
  // mid: keep Pe inside both arms then factor
  const m1 = L.replace(
    '\\Bb{if(i_0 \\Pu)}{,i_0 \\Pu, j_0 \\nPu, i_0 \\Pe j_0,}{, j_0 \\nPu, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}',
    'j_0 \\nPu, \\Bb{if(i_0 \\Pu)}{,i_0 \\Pu, i_0 \\Pe j_0,}{, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}'
  );
  console.log('L→m1 factor with Pe in arms', just(139, L, m1));
  console.log('m1→R', just(139, m1, R), ensure(m1) === ensure(R));

  // alt: first drop Pe from then (iejr reverse?), then factor
  const a1 = L.replace(
    '{,i_0 \\Pu, j_0 \\nPu, i_0 \\Pe j_0,}',
    '{,i_0 \\Pu, j_0 \\nPu,}'
  );
  console.log('L→a1 drop Pe then', just(139, L, a1));
  const a2 = a1.replace(
    '\\Bb{if(i_0 \\Pu)}{,i_0 \\Pu, j_0 \\nPu,}{, j_0 \\nPu, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}',
    'j_0 \\nPu, \\Bb{if(i_0 \\Pu)}{,i_0 \\Pu,}{, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}'
  );
  console.log('a1→a2 factor', just(139, a1, a2));
  // need Pe outside Bb in R - R has Pe after Bb
  const a3 = a2.replace(
    '\\Bb{if(i_0 \\Pu)}{,i_0 \\Pu,}{, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}, i_0 \\Os',
    '\\Bb{if(i_0 \\Pu)}{,i_0 \\Pu,}{, i_0 \\On, j_0 \\On, Rc(i_0; j_0),}, i_0 \\Pe j_0, i_0 \\Os'
  );
  console.log('a2→a3 pull Pe', just(139, a2, a3));
  console.log('a3→R', just(139, a3, R), ensure(a3) === ensure(R));

  // alt2: push j0 nPu to front of then-arm then factor (derived?)
  const b1 = L.replace('{,i_0 \\Pu, j_0 \\nPu, i_0 \\Pe j_0,}', '{, j_0 \\nPu, i_0 \\Pu, i_0 \\Pe j_0,}');
  console.log('L→b1 reorder then', just(139, L, b1));
  const b2 = b1.replace(
    '\\Bb{if(i_0 \\Pu)}{, j_0 \\nPu, i_0 \\Pu, i_0 \\Pe j_0,}{, j_0 \\nPu, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}',
    'j_0 \\nPu, \\Bb{if(i_0 \\Pu)}{, i_0 \\Pu, i_0 \\Pe j_0,}{, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}'
  );
  console.log('b1→b2 factor', just(139, b1, b2));
  const b3 = b2.replace(
    '\\Bb{if(i_0 \\Pu)}{, i_0 \\Pu, i_0 \\Pe j_0,}{, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}, i_0 \\Os',
    '\\Bb{if(i_0 \\Pu)}{, i_0 \\Pu,}{, i_0 \\On, j_0 \\On, Rc(i_0; j_0),}, i_0 \\Pe j_0, i_0 \\Os'
  );
  console.log('b2→b3 pull Pe', just(139, b2, b3));
  console.log('b3→R', just(139, b3, R), ensure(b3) === ensure(R));
}

// FAIL@28
{
  const L = s[28]!;
  const R = s[29]!;
  console.log('\n=== FAIL@28 ===');
  console.log('L', JSON.stringify(L));
  const path = [
    L,
    `,i \\Oc i_0, j \\Oc j_0, j \\nPu, Rc(i_0; j_0), i_0 \\Pe j_0, i_0 \\Os, j_0 \\Os,`,
    `,i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), j \\nPu, i_0 \\Pe j_0, i_0 \\Os, j_0 \\Os,`,
    `,i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), i_0 \\Pe j_0, j \\nPu, i_0 \\Os, j_0 \\Os,`,
    `,i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), i_0 \\Pe j_0, i_0 \\Os, j \\nPu, j_0 \\Os,`,
    `,i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), i_0 \\Pe j_0, i_0 \\Os, j_0 \\Os, j \\nPu,`,
  ];
  console.log('path', checkPath(139, path, null, true), '==R', ensure(path[path.length - 1]!) === ensure(R));
}
