import { just, stepsFor, fingerprint, checkPath } from './ch19-lab';

const s = stepsFor(140, 'flat');

// FAIL@19: reverse Pe intro + reverse Pu subst (i2→i1)
{
  const L = s[19]!;
  const R = s[20]!;
  console.log('19 direct', just(140, L, R));
  // Drop Pe/nPe first (reverse of 62/63 with keep), then subst back
  // L has i2 Pu, j2 Pu, i2 Pe + nPe variants + Pe Bb outside
  // R has i1 Pu, j1 Pu without Pe
  // Reverse of 17 (Pe intro) then reverse of 16
  const m1 = L.replace(', i_2 \\Pu, j_2 \\Pu, i_2 \\Pe j_2, }', ', i_2 \\Pu, j_2 \\Pu, }');
  const m1b = L.replace(
    '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\Pu, i_2 \\Pe j_2, }',
    '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\Pu, }'
  );
  console.log('drop Pe tt', just(140, L, m1b));
  let cur = L;
  for (const [a, b, lab] of [
    [
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\Pu, i_2 \\Pe j_2, }',
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\Pu, }',
      'drop Pe tt',
    ],
    [
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\nPu, i_2 \\nPe j_2,}',
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\nPu,}',
      'drop nPe',
    ],
    [
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_2 \\Pu, i_2 \\Pe j_2,}',
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_2 \\Pu,}',
      'drop Pe else',
    ],
  ] as const) {
    const a2 = cur.includes(a) ? a : a.replace(', }', ',}');
    const b2 = cur.includes(a) ? b : b.replace(', }', ',}');
    const nxt = cur.replace(a2, b2);
    console.log(lab, just(140, cur, nxt), 'has', cur.includes(a2));
    cur = nxt;
  }
  console.log('after drops', cur);
  console.log('vs need R', R);
}

// FAIL@21: reverse of factor (ok@5 was derived going L→ nested inside)
{
  const L = s[21]!;
  const R = s[22]!;
  console.log('\n21', just(140, L, R));
  console.log('21 rev', just(140, R, L));
  // L has nested Bb with i1 Pu inside both arms of j1; R has i1 Pu outside nested
  // That's factoring i1 Pu OUT of nested then... wait R has i1 Pu before nested Bb
  // L: Bb{i1 Pu}{ Bb{j1 Pu}{i1 Pu, j1 Pu}{i1 Pu, j1 nPu} }{i1 nPu, j1 Pu}
  // R: Bb{i1 Pu}{ i1 Pu, Bb{j1 Pu}{j1 Pu}{j1 nPu} }{j1 Pu}
  // So R pulls i1 Pu to front of then, and drops i1 nPu from else (only j1 Pu)
  // This is reverse of ok@3/ok@5 structure from the start of the proof
}

// FAIL@22
{
  const L = s[22]!;
  const R = s[23]!;
  console.log('\n22', just(140, L, R));
  // Reverse fills: empty nested then drop i1 Pu from then
  const m1 = L.replace('\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu, }{, j_1 \\nPu,}', '\\Bb{if(j_1 \\Pu)}{,}{,}');
  console.log('empty j', just(140, L, m1));
  const m1b = L.replace('\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu,}{, j_1 \\nPu,}', '\\Bb{if(j_1 \\Pu)}{,}{,}');
  console.log('empty j nosp', just(140, L, m1b));
}
