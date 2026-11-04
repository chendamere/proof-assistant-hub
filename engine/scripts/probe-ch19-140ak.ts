import { just, stepsFor, fingerprint, checkPath } from './ch19-lab';

const s = stepsFor(140, 'flat');

// FAIL@21
{
  const L = s[21]!;
  const R = s[22]!;
  console.log('L', L);
  console.log('R', R);
  // Factor i1 Pu out of nested j1 Bb
  const m1 = L.replace(
    '\\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, }{, i_1 \\Pu, j_1 \\nPu,}',
    'i_1 \\Pu, \\Bb{if(j_1 \\Pu)}{, j_1 \\Pu, }{, j_1 \\nPu,}'
  );
  console.log('factor nested', just(140, L, m1));
  // Drop i1 nPu from else
  const m2 = m1.replace('{, i_1 \\nPu, j_1 \\Pu,}', '{, j_1 \\Pu,}');
  console.log('drop nPu else', just(140, m1, m2));
  console.log('==R', fingerprint(m2) === fingerprint(R));
}

// FAIL@22
{
  const L = s[22]!;
  const R = s[23]!;
  console.log('\n22 L', L);
  console.log('22 R', R);
  // Empty nested j1 arms
  const m1 = L.replace('\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu, }{, j_1 \\nPu,}', '\\Bb{if(j_1 \\Pu)}{,}{,}');
  console.log('empty j via props', just(140, L, m1));
  // stepwise: drop Pu then, drop nPu else
  const a1 = L.replace('\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu, }{, j_1 \\nPu,}', '\\Bb{if(j_1 \\Pu)}{,}{, j_1 \\nPu,}');
  console.log('drop then Pu', just(140, L, a1));
  const a2 = a1.replace('\\Bb{if(j_1 \\Pu)}{,}{, j_1 \\nPu,}', '\\Bb{if(j_1 \\Pu)}{,}{,}');
  console.log('drop else nPu', just(140, a1, a2));
  // drop i1 Pu and empty nested from then; else already j1 Pu
  const a3 = a2.replace('{, i_1 \\Pu, \\Bb{if(j_1 \\Pu)}{,}{,}, }{, j_1 \\Pu,}', '{,}{, j_1 \\Pu,}');
  console.log('drop i1 Pu+empty Bb', just(140, a2, a3));
  console.log('==R', fingerprint(a3) === fingerprint(R));

  // alt: drop i1 Pu first via thm-Pu-branch-prop (then has i1 Pu + nested)
  const b1 = L.replace('{, i_1 \\Pu, \\Bb{if(j_1 \\Pu)}{, j_1 \\Pu, }{, j_1 \\nPu,}, }', '{, \\Bb{if(j_1 \\Pu)}{, j_1 \\Pu, }{, j_1 \\nPu,}, }');
  console.log('drop leading i1 Pu', just(140, L, b1));
}
