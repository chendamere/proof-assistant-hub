import { just, stepsFor, fingerprint, checkPath } from './ch19-lab';

const s = stepsFor(139, 'flat');

// @4
{
  const L = s[4]!;
  const R = s[5]!;
  console.log('L4', L);
  console.log('R4', R);
  const cands = [
    L.replace(', i \\Ps i_0, i_0 \\nPu,', ', i_0 \\nPu,'),
    L.replace(', i \\Oc i_0, i \\Ps i_0, i_0 \\nPu,', ', i \\Oc i_0, i_0 \\nPu,'),
    L.replace(', i \\Ps i_0, i_0 \\nPu, j \\Oc j_0,', ', i_0 \\nPu, j \\Oc j_0,'),
    L.replace(', i \\Ps i_0, i_0 \\nPu,', ', i_0 \\nPu, i \\Ps i_0,'),
  ];
  for (let i = 0; i < cands.length; i++) {
    const m = cands[i]!;
    console.log(i, 'L→m', just(139, L, m) ?? 'FAIL', 'm→R', just(139, m, R) ?? 'FAIL', 'm==R', fingerprint(m) === fingerprint(R));
  }
  // longer: Pe intro then drop
  const viaPe = L.replace(', i \\Ps i_0, i_0 \\nPu,', ', i \\Ps i_0, i_0 \\nPu, i_0 \\Pe i_0,');
  console.log('viaPe', just(139, L, viaPe));
}

// @8 nPu via Pe
{
  const L = s[8]!;
  const R = s[9]!;
  console.log('\nL8', L);
  const m1 = L.replace('{, i_0 \\nPu, i_0 \\Pe j_0,}', '{, i_0 \\Pe j_0, i_0 \\nPu,}');
  const m2 = m1.replace('{, i_0 \\Pe j_0, i_0 \\nPu,}', '{, i_0 \\Pe j_0, j_0 \\nPu,}');
  const m3 = m2.replace('{, i_0 \\Pe j_0, j_0 \\nPu,}', '{, j_0 \\nPu, i_0 \\Pe j_0,}');
  console.log(checkPath(139, [L, m1, m2, m3], null, true));
  console.log('end', fingerprint(m3) === fingerprint(R));
}

// @10 Or fold
{
  const L = s[10]!;
  const R = s[11]!;
  const m1 = L.replace('{,j_0 \\Pu, j_0 \\nPu, i_0 \\Pe j_0,}', '{,j_0 \\Pu, i_0 \\Pe j_0, j_0 \\nPu,}');
  const m2 = m1.replace('{,j_0 \\Pu, i_0 \\Pe j_0, j_0 \\nPu,}', '{, i_0 \\Pe j_0, j_0 \\Pu, j_0 \\nPu,}');
  const m3 = m2.replace('{, i_0 \\Pe j_0, j_0 \\Pu, j_0 \\nPu,}', '{, i_0 \\Pe j_0, \\Or,}');
  const m4 = m3.replace('{, i_0 \\Pe j_0, \\Or,}', '{, \\Or,}');
  console.log('\n@10', checkPath(139, [L, m1, m2, m3, m4], null, true));
  console.log('end', fingerprint(m4) === fingerprint(R));
}
