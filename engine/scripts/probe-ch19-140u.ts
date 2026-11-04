import { just, stepsFor, ensure, checkPath, fingerprint } from './ch19-lab';

const s = stepsFor(140, 'flat');

// FAIL@13: distribute Pe Bb into arms
{
  const L = s[13]!;
  const R = s[14]!;
  console.log('=== FAIL@13 ===');
  console.log('direct', just(140, L, R));
  // Focus then-then only
  const m1 = L.replace(
    '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, }{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}, }{, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1,}, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,}',
    '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, \\Tc c_1, }{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}, }{, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1,}, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,}'
  );
  console.log('focus then-then', just(140, L, m1));
  // create-copy Tc into arms via Pe witness then drop Bb
  console.log(
    'bare 44',
    just(
      140,
      `, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1,}{, \\Tc c_2,}`,
      `, i_1 \\Pe j_1, \\Tc c_1,`
    )
  );
  console.log(
    'bare 45',
    just(
      140,
      `, i_1 \\nPe j_1, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1,}{, \\Tc c_2,}`,
      `, i_1 \\nPe j_1, \\Tc c_2,`
    )
  );
  // Push Pe Bb into Pu Bb first (swap-73 style)?
  console.log(
    'swap Pe/Pu Bb',
    just(
      140,
      `,\\Bb{if(i_1 \\Pu)}{,\\Tc a,}{,\\Tc b,}, \\Bb{if(i_1 \\Pe j_1)}{,\\Tc c_1,}{,\\Tc c_2,},`,
      `,\\Bb{if(i_1 \\Pe j_1)}{,\\Bb{if(i_1 \\Pu)}{,\\Tc a,}{,\\Tc b,},}{,\\Bb{if(i_1 \\Pu)}{,\\Tc a,}{,\\Tc b,},},`
    )
  );
}

// FAIL@14 drop Pe/nPe
{
  const L = s[14]!;
  const R = s[15]!;
  console.log('\n=== FAIL@14 ===');
  console.log('direct', just(140, L, R));
  const m1 = L.replace(', i_1 \\Pe j_1, \\Tc c_1,', ', \\Tc c_1,');
  // need all three - try one at a time with exact contexts
  let cur = L;
  for (const [a, b] of [
    [', i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, \\Tc c_1,', ', i_1 \\Pu, j_1 \\Pu, \\Tc c_1,'],
    [', i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1, \\Tc c_2,', ', i_1 \\Pu, j_1 \\nPu, \\Tc c_2,'],
    [', i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1, \\Tc c_1,', ', i_1 \\nPu, j_1 \\Pu, \\Tc c_1,'],
  ] as const) {
    const nxt = cur.replace(a, b);
    console.log('drop', just(140, cur, nxt));
    cur = nxt;
  }
  console.log('==R', fingerprint(cur) === fingerprint(R));
}

// FAIL@15 push Pne into arms
{
  const L = s[15]!;
  const R = s[16]!;
  console.log('\n=== FAIL@15 ===');
  console.log('direct', just(140, L, R));
  console.log(
    'bare menbifi Pne',
    just(
      140,
      `, i_1 \\Pne i_2, \\Bb{if(i_1 \\Pu)}{,\\Tc c_1,}{,\\Tc c_2,},`,
      `, \\Bb{if(i_1 \\Pu)}{, i_1 \\Pne i_2, \\Tc c_1,}{, i_1 \\Pne i_2, \\Tc c_2,},`
    )
  );
}
