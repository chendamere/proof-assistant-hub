import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const s = stepsFor(140, 'flat');

console.log('62', just(140, `,i_1 \\Pu, j_1 \\Pu,`, `,i_1 \\Pu, i_1 \\Pe j_1,`));
console.log('62 keep j', just(140, `,i_1 \\Pu, j_1 \\Pu,`, `,i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,`));
console.log('63', just(140, `,i_1 \\Pu, j_1 \\nPu,`, `,i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,`));
console.log('nPu Pu', just(140, `,i_1 \\nPu, j_1 \\Pu,`, `,i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1,`));

// FAIL@4 stepwise
{
  const L = s[4]!;
  const R = s[5]!;
  const m1 = L.replace(
    '{, i_1 \\Pu, j_1 \\Pu,}{, i_1 \\Pu, j_1 \\nPu,}',
    '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pu, j_1 \\nPu,}'
  );
  console.log('\nL→m1', just(140, L, m1));
  const m2 = m1.replace(
    '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pu, j_1 \\nPu,}',
    '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}'
  );
  console.log('m1→m2', just(140, m1, m2));
  const m3 = m2.replace('{, i_1 \\nPu, j_1 \\Pu,}', '{, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1,}');
  console.log('m2→m3', just(140, m2, m3));
  console.log('m3→R', just(140, m3, R), ensure(m3) === ensure(R));

  // maybe 62 replaces j Pu with Pe: i Pu, j Pu → i Pu, i Pe j (drops j Pu?)
  const a1 = L.replace('{, i_1 \\Pu, j_1 \\Pu,}', '{, i_1 \\Pu, i_1 \\Pe j_1,}');
  console.log('L→a1 drop j keep Pe', just(140, L, a1));
}

// Also apply FAIL@0 and @2 mids while probing rest
{
  console.log('\n=== FAIL@5 distribute Pe Bb ===');
  const L = s[5]!;
  const R = s[6]!;
  // Like: factor Pe Bb into arms when Pe/nPe present - case focus
  console.log('direct', just(140, L, R));
  // Try arm by arm: true arm of Pe with Pe present
  console.log(
    'bare focus true',
    just(
      140,
      `, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,},`,
      `, i_1 \\Pe j_1, \\Tc c_1,`
    )
  );
}
