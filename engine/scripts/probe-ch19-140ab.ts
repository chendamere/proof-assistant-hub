import { just, stepsFor, fingerprint, checkPath } from './ch19-lab';

const s = stepsFor(140, 'flat');

for (const f of [15, 16, 19, 20, 21, 22]) {
  console.log('\nFAIL@' + f);
  console.log(' L', s[f]);
  console.log(' R', s[f + 1]);
  console.log(' direct', just(140, s[f]!, s[f + 1]!));
}

// FAIL@15: push both Pne into arms
{
  const L = s[15]!;
  const R = s[16]!;
  const m1 = L.replace(
    'i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(i_1 \\Pu)}',
    'i_1 \\Pne i_2, \\Bb{if(i_1 \\Pu)}'
  );
  // stepwise: push i1 Pne i2 first, then j1 Pne j2
  console.log('\n---15 mids---');
  const a1 = L.replace(
    ', i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(i_1 \\Pu)}',
    ', j_1 \\Pne j_2, i_1 \\Pne i_2, \\Bb{if(i_1 \\Pu)}'
  );
  console.log('swap Pne', just(140, L, a1));
  // Use commonArm / derived for pushing both
  console.log(
    'push both',
    just(
      140,
      `, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(i_1 \\Pu)}{,\\Tc a,}{,\\Tc b,},`,
      `, \\Bb{if(i_1 \\Pu)}{, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Tc a,}{, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Tc b,},`
    )
  );
}

// FAIL@16: i1 Pu → i2 Pu under Pne
{
  const L = s[16]!;
  const R = s[17]!;
  console.log('\n---16---');
  console.log(
    'bare Pne Pu subst',
    just(
      140,
      `, i_1 \\Pne i_2, i_1 \\Pu,`,
      `, i_1 \\Pne i_2, i_2 \\Pu,`
    )
  );
  console.log(
    'bare both',
    just(
      140,
      `, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu, j_1 \\Pu,`,
      `, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\Pu,`
    )
  );
}

// FAIL@21-22 reverse empty
{
  console.log('\n---21---');
  console.log(
    'factor i1 Pu',
    just(
      140,
      `\\Bb{if(i_1 \\Pu)}{, i_1 \\Pu, \\Bb{if(j_1 \\Pu)}{, j_1 \\Pu,}{, j_1 \\nPu,}, }{, j_1 \\Pu,}`,
      `\\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu,}{, i_1 \\Pu, j_1 \\nPu,}, }{, i_1 \\nPu, j_1 \\Pu,}`
    )
  );
}
