import { just, stepsFor, fingerprint } from './ch19-lab';

// Search justifications for nPu,Pu → ...,Pe
const pairs: [string, string][] = [
  [`, i_1 \\nPu, j_1 \\Pu,`, `, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1,`],
  [`, i_1 \\nPu, j_1 \\Pu,`, `, i_1 \\nPu, i_1 \\Pe j_1,`],
  [`, i_1 \\nPu, j_1 \\Pu,`, `, j_1 \\Pu, i_1 \\Pe j_1,`],
  [`, j_1 \\Pu, i_1 \\nPu,`, `, j_1 \\Pu, j_1 \\Pe i_1,`],
  [`, j_1 \\Pu, i_1 \\nPu,`, `, j_1 \\Pu, i_1 \\nPu, j_1 \\Pe i_1,`],
  [`, j_1 \\Pu, i_1 \\nPu, i_1 \\nPu,`, `, j_1 \\Pu, i_1 \\nPu, j_1 \\Pe i_1,`], // nonsense
  // via creating i Pu with contradiction? skip
  // dup j Pu then... need i Pu
  [`, i_1 \\nPu, j_1 \\Pu,`, `, i_1 \\nPu, j_1 \\Pu, j_1 \\Pu,`],
  [`, i_1 \\nPu, j_1 \\Pu, j_1 \\Pu,`, `, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1,`],
];

for (const [a, b] of pairs) {
  console.log(just(140, a, b) ?? 'null', '|', a.slice(0, 35), '→', b.slice(0, 45));
}

// Full FAIL@4: do then-then and then-else first, leave outer for later from Pe Bb
{
  const s = stepsFor(140, 'flat');
  const L = s[4]!;
  const R = s[5]!;
  console.log('\n=== stepwise arms ===');
  // then-then
  let cur = L;
  const m1 = cur.replace('{, i_1 \\Pu, j_1 \\Pu,}', '{, i_1 \\Pu, j_1 \\Pu, j_1 \\Pu,}');
  console.log('dup j', just(140, cur, m1));
  cur = m1;
  const m2 = cur.replace('{, i_1 \\Pu, j_1 \\Pu, j_1 \\Pu,}', '{, i_1 \\Pu, i_1 \\Pe j_1, j_1 \\Pu,}');
  console.log('62', just(140, cur, m2));
  cur = m2;
  const m3 = cur.replace('{, i_1 \\Pu, i_1 \\Pe j_1, j_1 \\Pu,}', '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}');
  console.log('reorder', just(140, cur, m3));
  cur = m3;
  // then-else
  const m4 = cur.replace('{, i_1 \\Pu, j_1 \\nPu,}', '{, i_1 \\Pu, j_1 \\nPu, j_1 \\nPu,}');
  console.log('dup nPu', just(140, cur, m4));
  cur = m4;
  const m5 = cur.replace('{, i_1 \\Pu, j_1 \\nPu, j_1 \\nPu,}', '{, i_1 \\Pu, i_1 \\nPe j_1, j_1 \\nPu,}');
  console.log('63', just(140, cur, m5));
  cur = m5;
  const m6 = cur.replace('{, i_1 \\Pu, i_1 \\nPe j_1, j_1 \\nPu,}', '{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}');
  console.log('reorder nPe', just(140, cur, m6));
  cur = m6;
  console.log('now vs R (outer still missing Pe)', fingerprintDiff(cur, R));
}

function fingerprintDiff(a: string, b: string) {
  if (fingerprint(a) === fingerprint(b)) return 'EQUAL';
  return 'still differ\n cur ' + a + '\n R   ' + b;
}
