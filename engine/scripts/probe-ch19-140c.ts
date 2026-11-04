import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const s = stepsFor(140, 'flat');

// FAIL@2: nested empty Bb fill
{
  const L = s[2]!;
  const R = s[3]!;
  console.log('=== FAIL@2 ===');
  // via empty-branch: Bb{j Pu}{,}{,} ↔ Blb{}{j Pu,}{j nPu,} ↔ Bb{j Pu}{j Pu,}{j nPu,}
  const m1 = L.replace('\\Bb{if(j_1 \\Pu)}{,}{,}', '\\Blb{}{, j_1 \\Pu,}{, j_1 \\nPu,}');
  console.log('L→m1 to Blb', just(140, L, m1));
  const m2 = m1.replace('\\Blb{}{, j_1 \\Pu,}{, j_1 \\nPu,}', '\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu,}{, j_1 \\nPu,}');
  console.log('m1→m2 to Bb filled', just(140, m1, m2));
  console.log('m2→R', just(140, m2, R), ensure(m2) === ensure(R));

  // fill then first then use bifiu with dummy?
  const a1 = L.replace('\\Bb{if(j_1 \\Pu)}{,}{,}', '\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu,}{,}');
  console.log('L→a1', just(140, L, a1));
  // try bifiu variants
  for (const cand of [
    a1.replace('{, j_1 \\Pu,}{,}', '{, j_1 \\Pu,}{, j_1 \\nPu,}'),
    a1.replace('\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu,}{,}', '\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu,}{, j_1 \\nPu,}'),
  ]) {
    console.log('a1→cand', just(140, a1, cand), ensure(cand) === ensure(R));
  }

  // bare
  console.log(
    'bare Blb path',
    just(140, `\\Bb{if(j_1 \\Pu)}{,}{,}`, `\\Blb{}{, j_1 \\Pu,}{, j_1 \\nPu,}`),
    just(140, `\\Blb{}{, j_1 \\Pu,}{, j_1 \\nPu,}`, `\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu,}{, j_1 \\nPu,}`)
  );
  console.log(
    'bare lbifiu',
    just(140, `\\Blb{if(j_1 \\Pu)}{,}{,}`, `\\Blb{}{, j_1 \\Pu,}{, j_1 \\nPu,}`)
  );
}

// FAIL@0 path confirm
{
  const L = s[0]!;
  const R = s[1]!;
  const m1 = L.replace('\\Bb{if(i_1 \\Pu)}{,}{, j_1 \\Pu,}', '\\Bb{if(i_1 \\Pu)}{, i_1 \\Pu,}{, j_1 \\Pu,}');
  const m2 = m1.replace(
    '\\Bb{if(i_1 \\Pu)}{, i_1 \\Pu,}{, j_1 \\Pu,}',
    '\\Bb{if(i_1 \\Pu)}{, i_1 \\Pu,}{, i_1 \\nPu, j_1 \\Pu,}'
  );
  console.log('\nFAIL@0 path', checkPath(140, [L, m1, m2], null, true));
}

// FAIL@4: add Pe/nPe
{
  const L = s[4]!;
  const R = s[5]!;
  console.log('\n=== FAIL@4 ===');
  console.log('L', L);
  console.log('R', R);
  // try introducing Pe into then-then only first
  const m1 = L.replace(
    '{, i_1 \\Pu, j_1 \\Pu,}{, i_1 \\Pu, j_1 \\nPu,}',
    '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pu, j_1 \\nPu,}'
  );
  console.log('L→m1 Pe then-then', just(140, L, m1));
  const m2 = m1.replace(
    '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pu, j_1 \\nPu,}',
    '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}'
  );
  console.log('m1→m2 nPe then-else', just(140, m1, m2));
  const m3 = m2.replace('{, i_1 \\nPu, j_1 \\Pu,}', '{, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1,}');
  console.log('m2→m3 Pe outer-else', just(140, m2, m3));
  console.log('m3→R', just(140, m3, R), ensure(m3) === ensure(R));
}
