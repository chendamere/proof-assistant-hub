import { just, stepsFor, fingerprint, checkPath } from './ch19-lab';

const s = stepsFor(140, 'flat');
const L = s[13]!;
const R14 = s[14]!;
const R15 = s[15]!;

const m1 = L.replace(
  '\\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, }{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}, }{, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1,}, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,}',
  '\\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, }{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,}, }{, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,},}'
);
console.log('m1', just(140, L, m1));

// Push Pe Bb into nested j1 arms inside then
const m2 = m1.replace(
  '\\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, }{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,}',
  '\\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,}, }{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,},}'
);
console.log('m2 nest push', just(140, m1, m2));

// Focus then-then: Pe, PeBb → Pe, Tc c1
const m3 = m2.replace(
  '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,}, }',
  '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, \\Tc c_1, }'
);
console.log('m3 focus then-then', just(140, m2, m3));

// Focus then-else: nPe, PeBb → nPe, Tc c2
const m4 = m3.replace(
  '{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,}, }',
  '{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1, \\Tc c_2, }'
);
console.log('m4 focus then-else', just(140, m3, m4));

// Focus outer else: Pe, PeBb → Pe, Tc c1
const m5 = m4.replace(
  '{, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,},}',
  '{, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1, \\Tc c_1,}'
);
console.log('m5 focus else', just(140, m4, m5));
console.log('m5==R14', fingerprint(m5) === fingerprint(R14));

// Drop Pe/nPe → R15
let cur = m5;
for (const [a, b, lab] of [
  [', i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, \\Tc c_1,', ', i_1 \\Pu, j_1 \\Pu, \\Tc c_1,', 'drop Pe tt'],
  [', i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1, \\Tc c_2,', ', i_1 \\Pu, j_1 \\nPu, \\Tc c_2,', 'drop nPe'],
  [', i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1, \\Tc c_1,', ', i_1 \\nPu, j_1 \\Pu, \\Tc c_1,', 'drop Pe else'],
] as const) {
  const nxt = cur.replace(a, b);
  console.log(lab, just(140, cur, nxt));
  cur = nxt;
}
console.log('==R15', fingerprint(cur) === fingerprint(R15));
console.log('path13', checkPath(140, [L, m1, m2, m3, m4, m5], null, false));
