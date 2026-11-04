import { just, stepsFor, fingerprint, checkPath } from './ch19-lab';

const s = stepsFor(140, 'flat');

// FAIL@15
{
  const L = s[15]!;
  const R = s[16]!;
  const m1 = L.replace(
    ', i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, \\Tc c_1, }{, i_1 \\Pu, j_1 \\nPu, \\Tc c_2,}, }{, i_1 \\nPu, j_1 \\Pu, \\Tc c_1,}',
    ', \\Bb{if(i_1 \\Pu)}{, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, \\Tc c_1, }{, i_1 \\Pu, j_1 \\nPu, \\Tc c_2,}, }{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\Pu, \\Tc c_1,}'
  );
  console.log('15 m1 push outer', just(140, L, m1));
  const m2 = m1.replace(
    '{, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, \\Tc c_1, }{, i_1 \\Pu, j_1 \\nPu, \\Tc c_2,}, }',
    '{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu, j_1 \\Pu, \\Tc c_1, }{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu, j_1 \\nPu, \\Tc c_2,}, }'
  );
  console.log('15 m2 push nested', just(140, m1, m2));
  console.log('m2==R', fingerprint(m2) === fingerprint(R));
}

// FAIL@16 stepwise subst
{
  const L = s[16]!;
  const R = s[17]!;
  console.log('\n16 one arm');
  const m1 = L.replace(
    '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu, j_1 \\Pu, \\Tc c_1, }',
    '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_1 \\Pu, \\Tc c_1, }'
  );
  console.log('i1→i2 Pu', just(140, L, m1));
  const m2 = m1.replace(
    '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_1 \\Pu, \\Tc c_1, }',
    '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\Pu, \\Tc c_1, }'
  );
  console.log('j1→j2 Pu', just(140, m1, m2));
  const m3 = m2.replace(
    '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu, j_1 \\nPu, \\Tc c_2, }',
    '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_1 \\nPu, \\Tc c_2, }'
  );
  console.log('i1→i2 in nPu arm', just(140, m2, m3));
  const m4 = m3.replace(
    '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_1 \\nPu, \\Tc c_2, }',
    '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\nPu, \\Tc c_2, }'
  );
  console.log('j1→j2 nPu', just(140, m3, m4));
  const m5 = m4.replace(
    '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\Pu, \\Tc c_1,}',
    '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_1 \\Pu, \\Tc c_1,}'
  );
  console.log('i1 nPu→i2', just(140, m4, m5));
  const m6 = m5.replace(
    '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_1 \\Pu, \\Tc c_1,}',
    '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_2 \\Pu, \\Tc c_1,}'
  );
  console.log('j1→j2 in else', just(140, m5, m6));
  console.log('==R', fingerprint(m6) === fingerprint(R));
}

// FAIL@20 reverse of 15
{
  console.log('\n20', just(140, s[20]!, s[21]!));
}

// FAIL@21 reverse of ok@5 (factor)
{
  console.log('21', just(140, s[21]!, s[22]!));
  // ok@5 was derived going the other way - check reverse
  console.log('21 rev derived?', just(140, s[22]!, s[21]!));
}

// FAIL@22
{
  console.log('22', just(140, s[22]!, s[23]!));
  // reverse of fills
  const L = s[22]!;
  const R = s[23]!;
  const m1 = L.replace('\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu, }{, j_1 \\nPu,}', '\\Bb{if(j_1 \\Pu)}{,}{,}');
  console.log('22 empty nested', just(140, L, m1));
  const m2 = m1.replace('{, i_1 \\Pu, \\Bb{if(j_1 \\Pu)}{,}{,}, }{, j_1 \\Pu,}', '{,}{, j_1 \\Pu,}');
  console.log('22 drop then Pu', just(140, m1, m2));
}
