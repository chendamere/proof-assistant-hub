import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const s = stepsFor(128, 'flat');
const L = s[27]!;
const R = s[28]!;

const b1 = L.replace(
  'j \\Oc j_0, j \\Oc j_1, i_0 \\Ps i_1, j_0 \\Ps j_1, Rc',
  'j \\Oc j_0, i_0 \\Ps i_1, j \\Oc j_1, j_0 \\Ps j_1, Rc'
);
const b2 = b1.replace(
  'j \\Oc j_0, i_0 \\Ps i_1, j \\Oc j_1, j_0 \\Ps j_1, Rc',
  'i_0 \\Ps i_1, j \\Oc j_0, j \\Oc j_1, j_0 \\Ps j_1, Rc'
);
const b3 = b2.replace('i \\Oc i_1 , i_0 \\Ps i_1, j \\Oc j_0', 'i \\Oc i_1 , j \\Oc j_0');
const b4 = b3.replace(', j_0 \\Ps j_1, Rc(i_0; j_0)', ', Rc(i_0; j_0)');
const b5 = b4.replace(
  '{, i_0 \\Ps i_1, j_0 \\Ps j_1, i_0 \\Os',
  '{, j_0 \\Ps j_1, i_0 \\Ps i_1, i_0 \\Os'
);
const b6 = b5.replace(
  'Rc(i_1; j_1), \\Bb{if(i_0 \\Pe j_0)}{, j_0 \\Ps j_1, i_0 \\Ps i_1,',
  'Rc(i_1; j_1), j_0 \\Ps j_1, \\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Ps i_1,'
).replace('{, j_0 \\Ps j_1, i_0 \\Ps i_1, i_0 \\Os', '{, i_0 \\Ps i_1, i_0 \\Os');
const b7 = b6.replace(
  'j_0 \\Ps j_1, \\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Ps i_1,',
  'j_0 \\Ps j_1, i_0 \\Ps i_1, \\Bb{if(i_0 \\Pe j_0)}{,'
).replace('{, i_0 \\Ps i_1, i_0 \\Os', '{, i_0 \\Os');

// b7: ..., Rc, Rc, j0 Ps, i0 Ps, Bb{... no Ps in arms}
// Need: drop both Ps. Bubble i0/j0 to Oc pairs.
const c1 = b7.replace(
  'Rc(i_0; j_0), Rc(i_1; j_1), j_0 \\Ps j_1, i_0 \\Ps i_1, \\Bb',
  'Rc(i_0; j_0), Rc(i_1; j_1), i_0 \\Ps i_1, j_0 \\Ps j_1, \\Bb'
);
console.log('b7→c1 swap Ps', just(128, b7, c1));

// Move Ps left past both Rc
const c2 = c1.replace(
  'Rc(i_0; j_0), Rc(i_1; j_1), i_0 \\Ps i_1, j_0 \\Ps j_1, \\Bb',
  'Rc(i_0; j_0), i_0 \\Ps i_1, Rc(i_1; j_1), j_0 \\Ps j_1, \\Bb'
);
const c3 = c2.replace(
  'Rc(i_0; j_0), i_0 \\Ps i_1, Rc(i_1; j_1), j_0 \\Ps j_1, \\Bb',
  'i_0 \\Ps i_1, Rc(i_0; j_0), Rc(i_1; j_1), j_0 \\Ps j_1, \\Bb'
);
const c4 = c3.replace(
  'i_0 \\Ps i_1, Rc(i_0; j_0), Rc(i_1; j_1), j_0 \\Ps j_1, \\Bb',
  'i_0 \\Ps i_1, Rc(i_0; j_0), j_0 \\Ps j_1, Rc(i_1; j_1), \\Bb'
);
const c5 = c4.replace(
  'i_0 \\Ps i_1, Rc(i_0; j_0), j_0 \\Ps j_1, Rc(i_1; j_1), \\Bb',
  'i_0 \\Ps i_1, j_0 \\Ps j_1, Rc(i_0; j_0), Rc(i_1; j_1), \\Bb'
);
console.log('c1→c2', just(128, c1, c2));
console.log('c2→c3', just(128, c2, c3));
console.log('c3→c4', just(128, c3, c4));
console.log('c4→c5', just(128, c4, c5));

// Now same as before: bubble i0 Ps past j Oc and drop
const c6 = c5.replace(
  'j \\Oc j_0, j \\Oc j_1, i_0 \\Ps i_1, j_0 \\Ps j_1, Rc',
  'j \\Oc j_0, i_0 \\Ps i_1, j \\Oc j_1, j_0 \\Ps j_1, Rc'
);
const c7 = c6.replace(
  'j \\Oc j_0, i_0 \\Ps i_1, j \\Oc j_1, j_0 \\Ps j_1, Rc',
  'i_0 \\Ps i_1, j \\Oc j_0, j \\Oc j_1, j_0 \\Ps j_1, Rc'
);
const c8 = c7.replace('i \\Oc i_1 , i_0 \\Ps i_1, j \\Oc j_0', 'i \\Oc i_1 , j \\Oc j_0');
const c9 = c8.replace(', j_0 \\Ps j_1, Rc(i_0; j_0)', ', Rc(i_0; j_0)');
console.log('c5→c6', just(128, c5, c6));
console.log('c6→c7', just(128, c6, c7));
console.log('c7→c8', just(128, c7, c8));
console.log('c8→c9', just(128, c8, c9));
console.log('c9→R', just(128, c9, R), ensure(c9) === ensure(R));

const path = [L, b1, b2, b3, b4, b5, b6, b7, c1, c2, c3, c4, c5, c6, c7, c8, c9];
console.log('path', checkPath(128, path, null, false));
