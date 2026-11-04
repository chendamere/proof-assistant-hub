import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const s = stepsFor(140, 'flat');
const L = s[4]!;
const R = s[5]!;

// then-then arm path inside full expr
{
  console.log('=== then-then ===');
  // L fragment: {, i_1 Pu, j_1 Pu,} → {, i_1 Pu, j_1 Pu, i_1 Pe j_1,}
  const m1 = L.replace('{, i_1 \\Pu, j_1 \\Pu,}', '{, i_1 \\Pu, i_1 \\Pe j_1,}');
  console.log('L→m1 62', just(140, L, m1));
  // restore j Pu via 60 reverse: i Pe j, i Pu → i Pe j, j Pu, but we have i Pu, i Pe j
  const m1b = m1.replace('{, i_1 \\Pu, i_1 \\Pe j_1,}', '{, i_1 \\Pe j_1, i_1 \\Pu,}');
  console.log('m1→m1b swap', just(140, m1, m1b));
  const m2 = m1b.replace('{, i_1 \\Pe j_1, i_1 \\Pu,}', '{, i_1 \\Pe j_1, j_1 \\Pu,}');
  console.log('m1b→m2 60', just(140, m1b, m2));
  // need i Pu back too - create-copy?
  const m3 = m2.replace('{, i_1 \\Pe j_1, j_1 \\Pu,}', '{, i_1 \\Pu, i_1 \\Pe j_1, j_1 \\Pu,}');
  console.log('m2→m3 reintro i Pu', just(140, m2, m3));
  // alt from m1: create-copy j Pu before 62?
  const a0 = L.replace('{, i_1 \\Pu, j_1 \\Pu,}', '{, i_1 \\Pu, j_1 \\Pu, j_1 \\Pu,}');
  console.log('L→a0 dup j Pu', just(140, L, a0));
  const a1 = a0.replace('{, i_1 \\Pu, j_1 \\Pu, j_1 \\Pu,}', '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}');
  console.log('a0→a1 62 on second', just(140, a0, a1));
}

// bare paths
{
  console.log('\nbare 62+restore');
  const p = [
    `, i_1 \\Pu, j_1 \\Pu,`,
    `, i_1 \\Pu, i_1 \\Pe j_1,`,
    `, i_1 \\Pe j_1, i_1 \\Pu,`,
    `, i_1 \\Pe j_1, j_1 \\Pu,`,
    `, i_1 \\Pu, i_1 \\Pe j_1, j_1 \\Pu,`,
    `, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,`,
  ];
  console.log('path', checkPath(140, p, null, true));

  console.log('\nbare 63+restore');
  const q = [
    `, i_1 \\Pu, j_1 \\nPu,`,
    `, i_1 \\Pu, i_1 \\nPe j_1,`,
    `, i_1 \\nPe j_1, i_1 \\Pu,`,
    `, i_1 \\nPe j_1, j_1 \\nPu,`, // ?
    `, i_1 \\Pu, i_1 \\nPe j_1, j_1 \\nPu,`,
    `, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,`,
  ];
  for (let i = 0; i < q.length - 1; i++) {
    console.log(i, just(140, q[i]!, q[i + 1]!));
  }

  console.log('\nnPu Pu → Pe');
  const r = [
    `, i_1 \\nPu, j_1 \\Pu,`,
    `, j_1 \\Pu, i_1 \\nPu,`,
    `, j_1 \\Pu, i_1 \\Pe j_1,`, // ? need rule
  ];
  // From 0: Ot m, i nPe m? Or: j Pu → Ot, j Pe? 
  // null-0: i Pu → Ot m, i Pe m, m Os
  // Maybe: i nPu, j Pu → via create i Pe from something else
  console.log('swap', just(140, r[0]!, r[1]!));
  // 62 with swapped names? j Pu, i Pu → j Pu, j Pe i → ...
  console.log('62 swapped names', just(140, `, j_1 \\Pu, i_1 \\Pu,`, `, j_1 \\Pu, j_1 \\Pe i_1,`));
  console.log('Pe symmetric?', just(140, `, j_1 \\Pe i_1,`, `, i_1 \\Pe j_1,`));
}
