import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const s = stepsFor(128, 'flat');
const L = s[24]!;
const R = s[25]!;

const m1 = L.replace(
  'j_0 \\Ps j_1, \\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_3,}',
  'j_0 \\Ps j_1, \\Bb{if(j_0 \\Pe i_0)}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_3,}'
);
const m2 = m1.replace(
  '\\Bb{if(j_0 \\Pe i_0)}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_3,}',
  'i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Bb{if(j_0 \\Pe i_0)}{, \\Tc c_1, }{, \\Tc c_3,}'
);

// bubble Os past empty nested Bb one at a time (to the right)
const m2a = m2.replace(
  'i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Bb{if(j_0 \\Pe i_0)}{, \\Tc c_1, }{, \\Tc c_3,}',
  'j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Bb{if(j_0 \\Pe i_0)}{, \\Tc c_1, }{, \\Tc c_3,}, i_0 \\Os'
);
const m2b = m2a.replace(
  'j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Bb{if(j_0 \\Pe i_0)}{, \\Tc c_1, }{, \\Tc c_3,}, i_0 \\Os',
  'i_1 \\Os, j_1 \\Os, \\Bb{if(j_0 \\Pe i_0)}{, \\Tc c_1, }{, \\Tc c_3,}, i_0 \\Os, j_0 \\Os'
);
const m2c = m2b.replace(
  'i_1 \\Os, j_1 \\Os, \\Bb{if(j_0 \\Pe i_0)}{, \\Tc c_1, }{, \\Tc c_3,}, i_0 \\Os, j_0 \\Os',
  'j_1 \\Os, \\Bb{if(j_0 \\Pe i_0)}{, \\Tc c_1, }{, \\Tc c_3,}, i_0 \\Os, j_0 \\Os, i_1 \\Os'
);
const m2d = m2c.replace(
  'j_1 \\Os, \\Bb{if(j_0 \\Pe i_0)}{, \\Tc c_1, }{, \\Tc c_3,}, i_0 \\Os, j_0 \\Os, i_1 \\Os',
  '\\Bb{if(j_0 \\Pe i_0)}{, \\Tc c_1, }{, \\Tc c_3,}, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os'
);

// Or all at once
const m2all = m2.replace(
  'i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Bb{if(j_0 \\Pe i_0)}{, \\Tc c_1, }{, \\Tc c_3,}',
  '\\Bb{if(j_0 \\Pe i_0)}{, \\Tc c_1, }{, \\Tc c_3,}, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os'
);

console.log('m1→m2', just(128, m1, m2));
console.log('m2→m2a', just(128, m2, m2a));
console.log('m2a→m2b', just(128, m2a, m2b));
console.log('m2b→m2c', just(128, m2b, m2c));
console.log('m2c→m2d', just(128, m2c, m2d));
console.log('m2→m2all', just(128, m2, m2all));

const m3 = m2all.replace('\\Bb{if(j_0 \\Pe i_0)}', '\\Bb{if(j_1 \\Pe i_0)}');
console.log('m2all→m3', just(128, m2all, m3));
const m4 = m3.replace('\\Bb{if(j_1 \\Pe i_0)}', '\\Bb{if(i_0 \\Pe j_1)}');
console.log('m3→m4', just(128, m3, m4));
const m5 = m4.replace(
  '\\Bb{if(i_0 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_3,}, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os',
  '\\Bb{if(i_0 \\Pe j_1)}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_3,}'
);
console.log('m4→m5', just(128, m4, m5));
console.log('m5→R', just(128, m5, R), ensure(m5) === ensure(R));

// bare Os past empty Bb
console.log(
  'bare Os past Bb',
  just(128, `,i_0 \\Os, \\Bb{j_0 \\Pe i_0}{,\\Tc c_1,}{,\\Tc c_3,},`, `,\\Bb{j_0 \\Pe i_0}{,\\Tc c_1,}{,\\Tc c_3,}, i_0 \\Os,`)
);
