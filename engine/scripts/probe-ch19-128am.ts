import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const s = stepsFor(128, 'flat');
const L = s[47]!;
const R = s[48]!;

const f1 = L.replace(
  '\\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Os, j_0 \\Os, \\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_1 \\Os, j_1 \\Os, \\Tc c_3,},}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_2, }',
  'i_0 \\Os, j_0 \\Os, \\Bb{if(i_0 \\Pe j_0)}{, \\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_1 \\Os, j_1 \\Os, \\Tc c_3,},}{, i_1 \\Os, j_1 \\Os, \\Tc c_2, }'
);

// Move Os left past the Oc/Rc group so Oc adjacent to Bb? 
// Current: Rc0, i Oc i1, j Oc j1, Rc1, i0 Os, j0 Os, Bb
// Want: Rc0, i0 Os, j0 Os, i Oc i1, j Oc j1, Rc1, Bb  OR  Rc0, i Oc..., Rc1, Bb, Os
const g1 = f1.replace(
  'Rc(i_0; j_0), i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), i_0 \\Os, j_0 \\Os, \\Bb',
  'Rc(i_0; j_0), i \\Oc i_1 , j \\Oc j_1, i_0 \\Os, Rc(i_1; j_1), j_0 \\Os, \\Bb'
); // messy

// Bubble Os left past Rc1 then past Oc's using swap-copy-release / rc Os swap
const h1 = f1.replace(
  'Rc(i_1; j_1), i_0 \\Os, j_0 \\Os, \\Bb',
  'i_0 \\Os, Rc(i_1; j_1), j_0 \\Os, \\Bb'
);
console.log('f1→h1 Os past Rc1', just(128, f1, h1));
const h2 = h1.replace('i_0 \\Os, Rc(i_1; j_1), j_0 \\Os, \\Bb', 'i_0 \\Os, j_0 \\Os, Rc(i_1; j_1), \\Bb');
console.log('h1→h2', just(128, h1, h2));

// Continue bubbling both Os left past j Oc, i Oc
const h3 = h2.replace(
  'i \\Oc i_1 , j \\Oc j_1, i_0 \\Os, j_0 \\Os, Rc(i_1; j_1), \\Bb',
  'i \\Oc i_1 , i_0 \\Os, j \\Oc j_1, j_0 \\Os, Rc(i_1; j_1), \\Bb'
);
const h4 = h3.replace(
  'i \\Oc i_1 , i_0 \\Os, j \\Oc j_1, j_0 \\Os, Rc(i_1; j_1), \\Bb',
  'i_0 \\Os, i \\Oc i_1 , j_0 \\Os, j \\Oc j_1, Rc(i_1; j_1), \\Bb'
);
const h5 = h4.replace(
  'i_0 \\Os, i \\Oc i_1 , j_0 \\Os, j \\Oc j_1, Rc(i_1; j_1), \\Bb',
  'i_0 \\Os, j_0 \\Os, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), \\Bb'
);
console.log('h2→h3', just(128, h2, h3));
console.log('h3→h4', just(128, h3, h4));
console.log('h4→h5', just(128, h4, h5));

// Now Oc adjacent to Bb: ..., i0 Os, j0 Os, i Oc i1, j Oc j1, Rc1, Bb
const h6 = h5.replace(
  'i_0 \\Os, j_0 \\Os, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_0 \\Pe j_0)}{, \\Bb{if(i_1 \\Pe j_1)}',
  'i_0 \\Os, j_0 \\Os, j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_0 \\Pe j_0)}{, i \\Oc i_1 , \\Bb{if(i_1 \\Pe j_1)}'
).replace('{, i_1 \\Os, j_1 \\Os, \\Tc c_2, }', '{, i \\Oc i_1 , i_1 \\Os, j_1 \\Os, \\Tc c_2, }');
console.log('h5→h6 push i Oc', just(128, h5, h6));

const h7 = h6.replace(
  'i_0 \\Os, j_0 \\Os, j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_0 \\Pe j_0)}{, i \\Oc i_1 , \\Bb{if(i_1 \\Pe j_1)}',
  'i_0 \\Os, j_0 \\Os, Rc(i_1; j_1), \\Bb{if(i_0 \\Pe j_0)}{, i \\Oc i_1 , j \\Oc j_1, \\Bb{if(i_1 \\Pe j_1)}'
).replace(
  '{, i \\Oc i_1 , i_1 \\Os, j_1 \\Os, \\Tc c_2, }',
  '{, i \\Oc i_1 , j \\Oc j_1, i_1 \\Os, j_1 \\Os, \\Tc c_2, }'
);
console.log('h6→h7 push j Oc', just(128, h6, h7));

const h8 = h7.replace(
  'i_0 \\Os, j_0 \\Os, Rc(i_1; j_1), \\Bb{if(i_0 \\Pe j_0)}{, i \\Oc i_1 , j \\Oc j_1, \\Bb{if(i_1 \\Pe j_1)}',
  'i_0 \\Os, j_0 \\Os, \\Bb{if(i_0 \\Pe j_0)}{, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_1 \\Pe j_1)}'
).replace(
  '{, i \\Oc i_1 , j \\Oc j_1, i_1 \\Os, j_1 \\Os, \\Tc c_2, }',
  '{, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), i_1 \\Os, j_1 \\Os, \\Tc c_2, }'
);
console.log('h7→h8 push Rc', just(128, h7, h8));

const h9 = h8.replace(
  'i_0 \\Os, j_0 \\Os, \\Bb{if(i_0 \\Pe j_0)}{, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_1 \\Os, j_1 \\Os, \\Tc c_3,},}{, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), i_1 \\Os, j_1 \\Os, \\Tc c_2, }',
  '\\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Os, j_0 \\Os, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_1 \\Os, j_1 \\Os, \\Tc c_3,},}{, i_0 \\Os, j_0 \\Os, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), i_1 \\Os, j_1 \\Os, \\Tc c_2, }'
);
console.log('h8→h9 dist Os', just(128, h8, h9));
console.log('h9→R', just(128, h9, R), ensure(h9) === ensure(R));
console.log(
  'path',
  checkPath(128, [L, f1, h1, h2, h3, h4, h5, h6, h7, h8, h9], null, false)
);
