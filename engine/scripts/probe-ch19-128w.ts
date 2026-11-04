import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const s = stepsFor(128, 'flat');
const L = s[24]!;
const R = s[25]!;

// From L: Pe-sym on nested condition first
const m1 = L.replace(
  'j_0 \\Ps j_1, \\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_3,}',
  'j_0 \\Ps j_1, \\Bb{if(j_0 \\Pe i_0)}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_3,}'
);
console.log('L→m1', just(128, L, m1));

// Factor common Os out of nested Bb (both arms share Os prefix)
const m2 = m1.replace(
  '\\Bb{if(j_0 \\Pe i_0)}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_3,}',
  'i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Bb{if(j_0 \\Pe i_0)}{, \\Tc c_1, }{, \\Tc c_3,}'
);
console.log('m1→m2 factor', just(128, m1, m2));

// Apply identical-76 on empty nested
const m3 = m2.replace('\\Bb{if(j_0 \\Pe i_0)}', '\\Bb{if(j_1 \\Pe i_0)}');
console.log('m2→m3 76', just(128, m2, m3));

// Pe-sym back
const m4 = m3.replace('\\Bb{if(j_1 \\Pe i_0)}', '\\Bb{if(i_0 \\Pe j_1)}');
console.log('m3→m4 sym', just(128, m3, m4));

// Distribute Os back into nested arms
const m5 = m4.replace(
  'i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Bb{if(i_0 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_3,}',
  '\\Bb{if(i_0 \\Pe j_1)}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_3,}'
);
console.log('m4→m5 dist', just(128, m4, m5));
console.log('m5→R', just(128, m5, R), ensure(m5) === ensure(R));

console.log('path', checkPath(128, [L, m1, m2, m3, m4, m5], null, true));
