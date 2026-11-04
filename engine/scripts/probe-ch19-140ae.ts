import { just, stepsFor, fingerprint, checkPath } from './ch19-lab';

const s = stepsFor(140, 'flat');

// FAIL@15
{
  const L = s[15]!;
  const R = s[16]!;
  const m1 = `, \\Bb{if(i_1 \\Pu)}{, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, \\Tc c_1, }{, i_1 \\Pu, j_1 \\nPu, \\Tc c_2,}, }{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\Pu, \\Tc c_1,},`;
  console.log('15 L→m1', just(140, L, m1));
  const m2 = `, \\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu, j_1 \\Pu, \\Tc c_1, }{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu, j_1 \\nPu, \\Tc c_2,}, }{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\Pu, \\Tc c_1,},`;
  console.log('15 m1→m2', just(140, m1, m2));
  console.log('m2==R', fingerprint(m2) === fingerprint(R));
  console.log('path', checkPath(140, [L, m1, m2], null, true));
}

// FAIL@16 with reorder then subst in each leaf
{
  const L = s[16]!;
  const R = s[17]!;
  // then-then: i1 Pne i2, j1 Pne j2, i1 Pu, j1 Pu
  // → i1 Pne i2, i1 Pu, j1 Pne j2, j1 Pu (swaps)
  // → i1 Pne i2, i2 Pu, j1 Pne j2, j1 Pu
  // → i1 Pne i2, i2 Pu, j1 Pne j2, j2 Pu
  let cur = L;
  const steps: [string, string, string][] = [
    [
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu, j_1 \\Pu, \\Tc c_1, }',
      '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_1 \\Pu, \\Tc c_1, }',
      'tt reorder',
    ],
    [
      '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_1 \\Pu, \\Tc c_1, }',
      '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_1 \\Pu, \\Tc c_1, }',
      'tt i subst',
    ],
    [
      '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_1 \\Pu, \\Tc c_1, }',
      '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_2 \\Pu, \\Tc c_1, }',
      'tt j subst',
    ],
    [
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu, j_1 \\nPu, \\Tc c_2, }',
      '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_1 \\nPu, \\Tc c_2, }',
      'te reorder',
    ],
    [
      '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_1 \\nPu, \\Tc c_2, }',
      '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_1 \\nPu, \\Tc c_2, }',
      'te i',
    ],
    [
      '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_1 \\nPu, \\Tc c_2, }',
      '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_2 \\nPu, \\Tc c_2, }',
      'te j',
    ],
    [
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\Pu, \\Tc c_1,}',
      '{, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_1 \\Pu, \\Tc c_1,}',
      'else reorder',
    ],
    [
      '{, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_1 \\Pu, \\Tc c_1,}',
      '{, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, j_1 \\Pu, \\Tc c_1,}',
      'else i',
    ],
    [
      '{, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, j_1 \\Pu, \\Tc c_1,}',
      '{, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, j_2 \\Pu, \\Tc c_1,}',
      'else j',
    ],
  ];
  const path = [cur];
  for (const [a, b, lab] of steps) {
    const nxt = cur.replace(a, b);
    const j = just(140, cur, nxt);
    console.log(lab, j);
    if (!j) break;
    cur = nxt;
    path.push(cur);
  }
  console.log('==R', fingerprint(cur) === fingerprint(R));
}

// FAIL@20 = reverse 15
{
  const L = s[20]!;
  const R = s[21]!;
  const m1 = L.replace(
    '\\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu, j_1 \\Pu, }{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu, j_1 \\nPu,}, }{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\Pu,}',
    '\\Bb{if(i_1 \\Pu)}{, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, }{, i_1 \\Pu, j_1 \\nPu,}, }{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\Pu,}'
  );
  console.log('\n20 m1 factor nested', just(140, L, m1));
  const m2 = m1.replace(
    '\\Bb{if(i_1 \\Pu)}{, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, }{, i_1 \\Pu, j_1 \\nPu,}, }{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\Pu,}',
    'i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, }{, i_1 \\Pu, j_1 \\nPu,}, }{, i_1 \\nPu, j_1 \\Pu,}'
  );
  console.log('20 m2 factor outer', just(140, m1, m2));
  console.log('==R', fingerprint(m2) === fingerprint(R));
}
