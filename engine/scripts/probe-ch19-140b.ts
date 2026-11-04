import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const s = stepsFor(140, 'flat');

// FAIL@0: fill Bb arms with cond
{
  const L = s[0]!;
  const R = s[1]!;
  console.log('=== FAIL@0 ===');
  console.log('direct', just(140, L, R));
  // stepwise: fill then only, then else
  const m1 = L.replace('\\Bb{if(i_1 \\Pu)}{,}{, j_1 \\Pu,}', '\\Bb{if(i_1 \\Pu)}{, i_1 \\Pu,}{, j_1 \\Pu,}');
  console.log('L→m1 fill then', just(140, L, m1));
  const m2 = m1.replace('\\Bb{if(i_1 \\Pu)}{, i_1 \\Pu,}{, j_1 \\Pu,}', '\\Bb{if(i_1 \\Pu)}{, i_1 \\Pu,}{, i_1 \\nPu, j_1 \\Pu,}');
  console.log('m1→m2 fill else', just(140, m1, m2));
  console.log('m2→R', just(140, m2, R), ensure(m2) === ensure(R));

  // bare context
  console.log(
    'bare both',
    just(140, `\\Bb{if(i_1 \\Pu)}{,}{, j_1 \\Pu,}`, `\\Bb{if(i_1 \\Pu)}{, i_1 \\Pu,}{, i_1 \\nPu, j_1 \\Pu,}`)
  );
  console.log('bare empty→Pu', just(140, `\\Bb{if(i_1 \\Pu)}{,}{,}`, `\\Bb{if(i_1 \\Pu)}{, i_1 \\Pu,}{,}`));
  console.log(
    'bare empty→Pu/nPu',
    just(140, `\\Bb{if(i_1 \\Pu)}{,}{,}`, `\\Bb{if(i_1 \\Pu)}{, i_1 \\Pu,}{, i_1 \\nPu,}`)
  );
  console.log(
    'bare nPu into else',
    just(140, `\\Bb{if(i_1 \\Pu)}{, i_1 \\Pu,}{,}`, `\\Bb{if(i_1 \\Pu)}{, i_1 \\Pu,}{, i_1 \\nPu,}`)
  );
}

// FAIL@2 similar nested
{
  const L = s[2]!;
  const R = s[3]!;
  console.log('\n=== FAIL@2 ===');
  console.log('direct', just(140, L, R));
  const m1 = L.replace('\\Bb{if(j_1 \\Pu)}{,}{,}', '\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu,}{,}');
  console.log('L→m1', just(140, L, m1));
  const m2 = m1.replace('\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu,}{,}', '\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu,}{, j_1 \\nPu,}');
  console.log('m1→m2', just(140, m1, m2));
  console.log('m2→R', just(140, m2, R), ensure(m2) === ensure(R));
}

// FAIL@4: introduce Pe/nPe into three arms based on Pu status
{
  const L = s[4]!;
  const R = s[5]!;
  console.log('\n=== FAIL@4 ===');
  console.log('direct', just(140, L, R));
  // Look at change: add i1 Pe j1 in then-then and else; add i1 nPe j1 in then-else
  // Maybe from theorem relating Pu pairs to Pe
}
