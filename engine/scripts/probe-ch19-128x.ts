import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const s = stepsFor(128, 'flat');
const L = s[24]!;
const R = s[25]!;

const m1 = L.replace(
  'j_0 \\Ps j_1, \\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_3,}',
  'j_0 \\Ps j_1, \\Bb{if(j_0 \\Pe i_0)}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_3,}'
);

// Factor Os to the RIGHT of nested Bb so Ps stays adjacent
const m2 = m1.replace(
  '\\Bb{if(j_0 \\Pe i_0)}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_3,}',
  '\\Bb{if(j_0 \\Pe i_0)}{, \\Tc c_1, }{, \\Tc c_3,}, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os'
);
console.log('L→m1', just(128, L, m1));
console.log('m1→m2', just(128, m1, m2));

const m3 = m2.replace('\\Bb{if(j_0 \\Pe i_0)}', '\\Bb{if(j_1 \\Pe i_0)}');
console.log('m2→m3', just(128, m2, m3));

const m4 = m3.replace('\\Bb{if(j_1 \\Pe i_0)}', '\\Bb{if(i_0 \\Pe j_1)}');
console.log('m3→m4', just(128, m3, m4));

const m5 = m4.replace(
  '\\Bb{if(i_0 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_3,}, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os',
  '\\Bb{if(i_0 \\Pe j_1)}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_3,}'
);
console.log('m4→m5', just(128, m4, m5));
console.log('m5→R', just(128, m5, R), ensure(m5) === ensure(R));
console.log('path', checkPath(128, [L, m1, m2, m3, m4, m5], null, true));
