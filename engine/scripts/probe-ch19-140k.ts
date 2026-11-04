import { just, stepsFor, ensure, fingerprint } from './ch19-lab';

const s = stepsFor(140, 'flat');
// Build cur with inner arms filled (from 140j)
let cur = s[4]!;
cur = cur.replace('{, i_1 \\Pu, j_1 \\Pu,}', '{, i_1 \\Pu, j_1 \\Pu, j_1 \\Pu,}');
cur = cur.replace('{, i_1 \\Pu, j_1 \\Pu, j_1 \\Pu,}', '{, i_1 \\Pu, i_1 \\Pe j_1, j_1 \\Pu,}');
cur = cur.replace('{, i_1 \\Pu, i_1 \\Pe j_1, j_1 \\Pu,}', '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}');
cur = cur.replace('{, i_1 \\Pu, j_1 \\nPu,}', '{, i_1 \\Pu, j_1 \\nPu, j_1 \\nPu,}');
cur = cur.replace('{, i_1 \\Pu, j_1 \\nPu, j_1 \\nPu,}', '{, i_1 \\Pu, i_1 \\nPe j_1, j_1 \\nPu,}');
cur = cur.replace('{, i_1 \\Pu, i_1 \\nPe j_1, j_1 \\nPu,}', '{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}');
const R = s[5]!;

console.log('cur ok inners', fingerprint(cur).includes('i_1 \\Pe j_1'));

// Try: fill Pe into Pe-Bb then arm, then somehow...
const cands = [
  cur.replace(
    '\\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,}',
    '\\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Pe j_1, \\Tc c_1, }{, \\Tc c_2,}'
  ),
  cur.replace(
    '\\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,}',
    '\\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, i_1 \\nPe j_1, \\Tc c_2,}'
  ),
  cur.replace(
    '\\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{ ,\\Tc c_2,}',
    '\\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Pe j_1, \\Tc c_1, }{ ,\\Tc c_2,}'
  ),
  // push Pe Bb into outer else only via create-copy then focus
  cur.replace(
    '{, i_1 \\nPu, j_1 \\Pu,}, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,}',
    '{, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1,}, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,}'
  ),
  cur.replace(
    '{, i_1 \\nPu, j_1 \\Pu,}, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{ ,\\Tc c_2,}',
    '{, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1,}, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{ ,\\Tc c_2,}'
  ),
];
for (const c of cands) {
  if (c === cur) {
    console.log('no change');
    continue;
  }
  console.log(just(140, cur, c) ?? 'null', fingerprint(c) === fingerprint(R) ? '==R' : '');
}

// bare Pe branch fill
console.log(
  'bare Pe then fill',
  just(
    140,
    `\\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1,}{, \\Tc c_2,}`,
    `\\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Pe j_1, \\Tc c_1,}{, \\Tc c_2,}`
  )
);
console.log(
  'bare Pe else fill',
  just(
    140,
    `\\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1,}{, \\Tc c_2,}`,
    `\\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1,}{, i_1 \\nPe j_1, \\Tc c_2,}`
  )
);
console.log(
  'Pe-branch empty',
  just(140, `\\Bb{if(i_1 \\Pe j_1)}{,}{,}`, `\\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Pe j_1,}{,}`)
);
console.log(
  'nPe-branch empty',
  just(140, `\\Bb{if(i_1 \\Pe j_1)}{,}{,}`, `\\Bb{if(i_1 \\Pe j_1)}{,}{, i_1 \\nPe j_1,}`)
);

// Maybe outer else uses create-copy from then-then Pe that's already there?
// Factor Pe from nested then-then out? Unlikely across Bb.
console.log(
  'create-copy Pe adjacent',
  just(
    140,
    `, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{,\\Tc c_1,}{,\\Tc c_2,},`,
    `, i_1 \\Pe j_1, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{,\\Tc c_1,}{,\\Tc c_2,},`
  )
);
