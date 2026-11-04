import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const s = stepsFor(140, 'flat');
const L = s[4]!;
const R = s[5]!;

// then-then via dup
{
  console.log('=== then-then dup ===');
  const m1 = L.replace('{, i_1 \\Pu, j_1 \\Pu,}', '{, i_1 \\Pu, j_1 \\Pu, j_1 \\Pu,}');
  console.log('L→m1 dup', just(140, L, m1));
  const m2 = m1.replace('{, i_1 \\Pu, j_1 \\Pu, j_1 \\Pu,}', '{, i_1 \\Pu, i_1 \\Pe j_1, j_1 \\Pu,}');
  console.log('m1→m2 62 first', just(140, m1, m2));
  const m3 = m2.replace('{, i_1 \\Pu, i_1 \\Pe j_1, j_1 \\Pu,}', '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}');
  console.log('m2→m3 reorder', just(140, m2, m3));
  console.log('m3 partial vs want then-then with Pe only in that arm');
}

// bare dup path for 62
{
  const p = [
    `, i_1 \\Pu, j_1 \\Pu,`,
    `, i_1 \\Pu, j_1 \\Pu, j_1 \\Pu,`,
    `, i_1 \\Pu, i_1 \\Pe j_1, j_1 \\Pu,`,
    `, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,`,
  ];
  console.log('\nbare62', checkPath(140, p, null, true));
}

// bare dup path for 63
{
  console.log('\n63 dup?');
  console.log('dup nPu', just(140, `, i_1 \\Pu, j_1 \\nPu,`, `, i_1 \\Pu, j_1 \\nPu, j_1 \\nPu,`));
  console.log(
    '63 first',
    just(140, `, i_1 \\Pu, j_1 \\nPu, j_1 \\nPu,`, `, i_1 \\Pu, i_1 \\nPe j_1, j_1 \\nPu,`)
  );
  console.log(
    'reorder',
    just(140, `, i_1 \\Pu, i_1 \\nPe j_1, j_1 \\nPu,`, `, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,`)
  );
}

// nPu, Pu → Pe via swap + 62 + Pe-sym
{
  console.log('\nnPu Pu path');
  const p = [
    `, i_1 \\nPu, j_1 \\Pu,`,
    `, j_1 \\Pu, i_1 \\nPu,`,
    `, j_1 \\Pu, i_1 \\nPu, i_1 \\nPu,`, // dup?
    `, j_1 \\Pu, i_1 \\Pu,`, // ??? can't
  ];
  // From null-0/1? Or: j Pu → Ot, and...
  // Actually: i nPu alone doesn't give Pe with j Pu.
  // Maybe: create j Pe i from j Pu, i Pu after getting i Pu? No.
  // Look at outer-else: i1 nPu, j1 Pu → want i1 Pe j1
  // Path: swap → j1 Pu, i1 nPu. Need rule j Pu, i nPu → ?
  console.log('63 swapped', just(140, `, j_1 \\Pu, i_1 \\nPu,`, `, j_1 \\Pu, j_1 \\nPe i_1,`));
  console.log('nPe sym?', just(140, `, j_1 \\nPe i_1,`, `, i_1 \\nPe j_1,`));
  // That's nPe not Pe. We need Pe for outer-else!
  // Book R outer-else: i1 nPu, j1 Pu, i1 Pe j1
  // How can nPu + Pu imply Pe?
  // null-0: i Pu → Ot m, i Pe m. So from j1 Pu → Ot m, j1 Pe m... not helpful.
  // Maybe: both can be "equal" as... wait if i is non-null and j is null, they shouldn't be Pe-equal!
  // Unless Pe means something else in this system (order equal / value compare that holds for null/non-null pairs in a specific way).
  // Looking at book again - outer else has i1 Pe j1. Hmm.
  // Perhaps from focusing the Pe Bb: when you're in a case you'll use Pe later for true arm of Pe Bb...
  // Or theorem: i nPu, j Pu → i Pe j somehow via Ot create-copy?
  console.log(
    'via Ot',
    just(140, `, i_1 \\nPu, j_1 \\Pu,`, `, i_1 \\nPu, \\Ot m, j_1 \\Pe m, m \\Os,`)
  );
}

// Apply first mids for 0 and 2, then continue
console.log('\napply first fills and re-extract later');
