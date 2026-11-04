import { just, stepsFor, fingerprint } from './ch19-lab';

const s = stepsFor(140, 'flat');
const L = s[13]!;
const m1 = L.replace(
  '\\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, }{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}, }{, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1,}, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,}',
  '\\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, }{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,}, }{, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,},}'
);
const m2 = m1.replace(
  '\\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, }{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,}',
  '\\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,}, }{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,},}'
);
console.log('m2', m2);

// Find Pe Bb occurrences
let idx = 0;
while ((idx = m2.indexOf('\\Bb{if(i_1 \\Pe j_1)}', idx)) >= 0) {
  console.log('at', idx, JSON.stringify(m2.slice(idx, idx + 70)));
  idx += 1;
}

// Focus with exact substring from m2
const frag = 'i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,}';
console.log('has frag', m2.includes(frag));
console.log(
  'bare focus exact',
  just(
    140,
    `, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,},`,
    `, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, \\Tc c_1,`
  )
);
console.log(
  'bare focus no pu',
  just(
    140,
    `, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,},`,
    `, i_1 \\Pe j_1, \\Tc c_1,`
  )
);

const m3 = m2.replace(
  'i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,}',
  'i_1 \\Pe j_1, \\Tc c_1',
  // only first — replace once
);
console.log('m2→m3 first replace', just(140, m2, m3));
console.log('count PeBb before', (m2.match(/\\Bb\{if\(i_1 \\Pe j_1\)\}/g) || []).length);
console.log('count after', (m3.match(/\\Bb\{if\(i_1 \\Pe j_1\)\}/g) || []).length);
