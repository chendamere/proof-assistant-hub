import { just, stepsFor, ensure, fingerprint, checkPath } from './ch19-lab';

const s = stepsFor(140, 'flat');

// bare: extract Pe from Bb
console.log(
  'extract Pe',
  just(
    140,
    `\\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Pe j_1, \\Tc c_1,}{, \\Tc c_2,}`,
    `, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1,}{, \\Tc c_2,}`
  )
);
console.log(
  'extract via focus',
  just(
    140,
    `, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Pe j_1, \\Tc c_1,}{, \\Tc c_2,}`,
    `, i_1 \\Pe j_1, \\Tc c_1,`
  )
);

// null-17 push Pe into Pu Bb
console.log(
  'null17',
  just(
    140,
    `, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pu)}{,\\Tc c_1,}{,\\Tc c_2,},`,
    `, \\Bb{if(i_1 \\Pu)}{, i_1 \\Pe j_1, \\Tc c_1,}{, i_1 \\Pe j_1, \\Tc c_2,},`
  )
);

// Build path from cur (inners filled) to R
let cur = s[4]!;
for (const [a, b] of [
  ['{, i_1 \\Pu, j_1 \\Pu,}', '{, i_1 \\Pu, j_1 \\Pu, j_1 \\Pu,}'],
  ['{, i_1 \\Pu, j_1 \\Pu, j_1 \\Pu,}', '{, i_1 \\Pu, i_1 \\Pe j_1, j_1 \\Pu,}'],
  ['{, i_1 \\Pu, i_1 \\Pe j_1, j_1 \\Pu,}', '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}'],
  ['{, i_1 \\Pu, j_1 \\nPu,}', '{, i_1 \\Pu, j_1 \\nPu, j_1 \\nPu,}'],
  ['{, i_1 \\Pu, j_1 \\nPu, j_1 \\nPu,}', '{, i_1 \\Pu, i_1 \\nPe j_1, j_1 \\nPu,}'],
  ['{, i_1 \\Pu, i_1 \\nPe j_1, j_1 \\nPu,}', '{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}'],
] as const) {
  cur = cur.replace(a, b);
}
const R = s[5]!;
console.log('\nstart from inners-filled');

// Path A: fill Pe Bb then, extract Pe, push into Pu Bb, cleanup
const p1 = cur.replace(
  '\\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,}',
  '\\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Pe j_1, \\Tc c_1, }{, \\Tc c_2,}'
);
const p1b = cur.replace(
  '\\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{ ,\\Tc c_2,}',
  '\\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Pe j_1, \\Tc c_1, }{ ,\\Tc c_2,}'
);
console.log('p1', just(140, cur, p1), 'p1b', just(140, cur, p1b));
const base = just(140, cur, p1b) ? p1b : p1;
console.log('using', base === p1b ? 'p1b' : 'p1', just(140, cur, base));

const p2 = base.replace(
  '\\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Pe j_1, \\Tc c_1, }{ ,\\Tc c_2,}',
  'i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{ ,\\Tc c_2,}'
);
const p2alt = base.replace(
  '\\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Pe j_1, \\Tc c_1, }{, \\Tc c_2,}',
  'i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,}'
);
console.log('extract', just(140, base, p2), just(140, base, p2alt));

// Try push Pe before Pu-Bb (Pe is after currently). Need Pe before the Pu Bb.
// After extract: ..., PuBb..., Pe, PeBb... OR Pe, PuBb..., PeBb
const p2b = base.replace(
  ', \\Bb{if(i_1 \\Pu)}',
  ', i_1 \\Pe j_1, \\Bb{if(i_1 \\Pu)}'
).replace(
  '\\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Pe j_1, \\Tc c_1, }{ ,\\Tc c_2,}',
  '\\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{ ,\\Tc c_2,}'
);
console.log('combo extract+front', just(140, base, p2b));

// Simpler: null-17 from Pe already in then-then - factor Pe out of nested Bb?
console.log(
  '\nfactor Pe from nested?',
  just(
    140,
    `, \\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, X,}, }{, Y,},`,
    `, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu,}{, X,}, }{, Y,},`
  )
);

// Direct: copy Pe from then-then into else via derived?
const directElse = cur.replace('{, i_1 \\nPu, j_1 \\Pu,}', '{, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1,}');
console.log('direct else Pe', just(140, cur, directElse), fingerprint(directElse) === fingerprint(R));

// Use Pe Bb create into outer structure via menbifi (null-17) if we first have free Pe
// Get free Pe by: Pe Bb → fill → bubble Pe out next to Pu Bb's else only through case-focus derived?

// Check matchesDerived for Pe copy into false arm of Pu Bb when Pe Bb present
console.log('derived cur→R', just(140, cur, R));
console.log('derived L4→R', just(140, s[4]!, R));
