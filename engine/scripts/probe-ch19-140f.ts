import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const s = stepsFor(140, 'flat');

// FAIL@2 via nPu-branch then Pu-branch
{
  const L = s[2]!;
  const R = s[3]!;
  const m1 = L.replace('\\Bb{if(j_1 \\Pu)}{,}{,}', '\\Bb{if(j_1 \\Pu)}{,}{, j_1 \\nPu,}');
  const m2 = m1.replace('\\Bb{if(j_1 \\Pu)}{,}{, j_1 \\nPu,}', '\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu,}{, j_1 \\nPu,}');
  console.log('FAIL@2 path', checkPath(140, [L, m1, m2], null, true), ensure(m2) === ensure(R));
}

// FAIL@0 already have path; confirm
{
  const L = s[0]!;
  const R = s[1]!;
  const m1 = L.replace('\\Bb{if(i_1 \\Pu)}{,}{, j_1 \\Pu,}', '\\Bb{if(i_1 \\Pu)}{, i_1 \\Pu,}{, j_1 \\Pu,}');
  const m2 = m1.replace(
    '\\Bb{if(i_1 \\Pu)}{, i_1 \\Pu,}{, j_1 \\Pu,}',
    '\\Bb{if(i_1 \\Pu)}{, i_1 \\Pu,}{, i_1 \\nPu, j_1 \\Pu,}'
  );
  console.log('FAIL@0 path', checkPath(140, [L, m1, m2], null, false));
}

// FAIL@4: introduce Pe based on null status - look for library rules
{
  const L = s[4]!;
  const R = s[5]!;
  console.log('\n=== FAIL@4 ===');
  // theorem: i Pu, j Pu → i Pe j? or with Pne?
  console.log(
    'bare both Pu → Pe',
    just(140, `, i_1 \\Pu, j_1 \\Pu,`, `, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,`)
  );
  console.log(
    'bare Pu nPu → nPe',
    just(140, `, i_1 \\Pu, j_1 \\nPu,`, `, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,`)
  );
  console.log(
    'bare nPu Pu → Pe',
    just(140, `, i_1 \\nPu, j_1 \\Pu,`, `, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1,`)
  );

  // Maybe need Pne context
  console.log(
    'with Pne',
    just(
      140,
      `, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu, j_1 \\Pu,`,
      `, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,`
    )
  );

  // One arm at a time inside structure - try derived?
  const m1 = L.replace(
    '\\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu,}{, i_1 \\Pu, j_1 \\nPu,}',
    '\\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pu, j_1 \\nPu,}'
  );
  console.log('Pe then-then', just(140, L, m1));

  // Search: null comparison theorems about Pe from Pu
  for (const [a, b] of [
    [`,i_1 \\Pu, j_1 \\Pu,`, `,i_1 \\Pe j_1,`],
    [`,i_1 \\Pu, j_1 \\nPu,`, `,i_1 \\nPe j_1,`],
    [`,j_1 \\Pu, i_1 \\Pu,`, `,i_1 \\Pe j_1,`],
    [`,i_1 \\Pu, j_1 \\Pu, \\Bb{if(i_1 \\Pe j_1)}{,\\Tc c_1,}{,\\Tc c_2,},`, `,i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{,\\Tc c_1,}{,\\Tc c_2,},`],
  ] as const) {
    console.log('try', a.slice(0, 40), '→', just(140, a, b));
  }
}

// FAIL@5: distribute outer Pe Bb into arms (copy Tc)
{
  const L = s[5]!;
  const R = s[6]!;
  console.log('\n=== FAIL@5 ===');
  console.log('direct', just(140, L, R));
  console.log(
    'bare dist',
    just(
      140,
      `,\\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,},`,
      `,\\Tc c_1,` // no
    )
  );
}

// FAIL@6: drop Pe after used
{
  const L = s[6]!;
  const R = s[7]!;
  console.log('\n=== FAIL@6 drop Pe ===');
  console.log('direct', just(140, L, R));
  const m1 = L.replace(', i_1 \\Pe j_1, \\Tc c_1,', ', \\Tc c_1,');
  // need all three arms
  let cur = L;
  const reps: [string, string][] = [
    [', i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, \\Tc c_1,', ', i_1 \\Pu, j_1 \\Pu, \\Tc c_1,'],
    [', i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1, \\Tc c_2,', ', i_1 \\Pu, j_1 \\nPu, \\Tc c_2,'],
    [', i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1, \\Tc c_1,', ', i_1 \\nPu, j_1 \\Pu, \\Tc c_1,'],
  ];
  for (const [a, b] of reps) {
    const nxt = cur.replace(a, b);
    console.log('drop', just(140, cur, nxt));
    cur = nxt;
  }
  console.log('→R', just(140, cur, R), ensure(cur) === ensure(R));
}
