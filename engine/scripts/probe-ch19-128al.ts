import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const s = stepsFor(128, 'flat');
const L = s[47]!;
const R = s[48]!;

// Factor i0 Os, j0 Os out of both arms
const f1 = L.replace(
  '\\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Os, j_0 \\Os, \\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_1 \\Os, j_1 \\Os, \\Tc c_3,},}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_2, }',
  'i_0 \\Os, j_0 \\Os, \\Bb{if(i_0 \\Pe j_0)}{, \\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_1 \\Os, j_1 \\Os, \\Tc c_3,},}{, i_1 \\Os, j_1 \\Os, \\Tc c_2, }'
);
console.log('L→f1 factor', just(128, L, f1));

// Push i Oc into Bb (at arm fronts)
const f2 = f1.replace(
  'Rc(i_0; j_0), i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), i_0 \\Os, j_0 \\Os, \\Bb{if(i_0 \\Pe j_0)}{, \\Bb{if(i_1 \\Pe j_1)}',
  'Rc(i_0; j_0), j \\Oc j_1, Rc(i_1; j_1), i_0 \\Os, j_0 \\Os, \\Bb{if(i_0 \\Pe j_0)}{, i \\Oc i_1 , \\Bb{if(i_1 \\Pe j_1)}'
).replace(
  '{, i_1 \\Os, j_1 \\Os, \\Tc c_2, }',
  '{, i \\Oc i_1 , i_1 \\Os, j_1 \\Os, \\Tc c_2, }'
);
console.log('f1→f2 Oc i', just(128, f1, f2));

const f3 = f2.replace(
  'Rc(i_0; j_0), j \\Oc j_1, Rc(i_1; j_1), i_0 \\Os, j_0 \\Os, \\Bb{if(i_0 \\Pe j_0)}{, i \\Oc i_1 , \\Bb{if(i_1 \\Pe j_1)}',
  'Rc(i_0; j_0), Rc(i_1; j_1), i_0 \\Os, j_0 \\Os, \\Bb{if(i_0 \\Pe j_0)}{, i \\Oc i_1 , j \\Oc j_1, \\Bb{if(i_1 \\Pe j_1)}'
).replace(
  '{, i \\Oc i_1 , i_1 \\Os, j_1 \\Os, \\Tc c_2, }',
  '{, i \\Oc i_1 , j \\Oc j_1, i_1 \\Os, j_1 \\Os, \\Tc c_2, }'
);
console.log('f2→f3 Oc j', just(128, f2, f3));

const f4 = f3.replace(
  'Rc(i_0; j_0), Rc(i_1; j_1), i_0 \\Os, j_0 \\Os, \\Bb{if(i_0 \\Pe j_0)}{, i \\Oc i_1 , j \\Oc j_1, \\Bb{if(i_1 \\Pe j_1)}',
  'Rc(i_0; j_0), i_0 \\Os, j_0 \\Os, \\Bb{if(i_0 \\Pe j_0)}{, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_1 \\Pe j_1)}'
).replace(
  '{, i \\Oc i_1 , j \\Oc j_1, i_1 \\Os, j_1 \\Os, \\Tc c_2, }',
  '{, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), i_1 \\Os, j_1 \\Os, \\Tc c_2, }'
);
console.log('f3→f4 Rc', just(128, f3, f4));

// Distribute Os back into arms (to front)
const f5 = f4.replace(
  'i_0 \\Os, j_0 \\Os, \\Bb{if(i_0 \\Pe j_0)}{, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_1 \\Os, j_1 \\Os, \\Tc c_3,},}{, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), i_1 \\Os, j_1 \\Os, \\Tc c_2, }',
  '\\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Os, j_0 \\Os, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_1 \\Os, j_1 \\Os, \\Tc c_3,},}{, i_0 \\Os, j_0 \\Os, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), i_1 \\Os, j_1 \\Os, \\Tc c_2, }'
);
console.log('f4→f5 dist', just(128, f4, f5));
console.log('f5→R', just(128, f5, R), ensure(f5) === ensure(R));
console.log('path', checkPath(128, [L, f1, f2, f3, f4, f5], null, false));
