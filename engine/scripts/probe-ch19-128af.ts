import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const s = stepsFor(128, 'flat');
console.log('23', s[23]);
console.log('24', s[24]);
console.log('26', s[26]);
console.log('27', s[27]);

const L = s[27]!;
const R = s[28]!;

// Strategy: drop outer Ps first while arms keep them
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
console.log('L→b1', just(128, L, b1));
console.log('b1→b2', just(128, b1, b2));
console.log('b2→b3', just(128, b2, b3));
console.log('b3→b4', just(128, b3, b4));

// Now b4 has Ps only in arms. Reverse id27 to pull both Ps out.
// True arm: j0 Ps, i0 Ps, nested; false: i0 Ps, j0 Ps, Os — need same order
const b5 = b4.replace(
  '{, i_0 \\Ps i_1, j_0 \\Ps j_1, i_0 \\Os',
  '{, j_0 \\Ps j_1, i_0 \\Ps i_1, i_0 \\Os'
);
console.log('b4→b5 reorder', just(128, b4, b5));

// Pull j0 Ps via id27 reverse (arms→outer, no outer yet)
const b6 = b5.replace(
  'Rc(i_1; j_1), \\Bb{if(i_0 \\Pe j_0)}{, j_0 \\Ps j_1, i_0 \\Ps i_1,',
  'Rc(i_1; j_1), j_0 \\Ps j_1, \\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Ps i_1,'
).replace('{, j_0 \\Ps j_1, i_0 \\Ps i_1, i_0 \\Os', '{, i_0 \\Ps i_1, i_0 \\Os');
console.log('b5→b6 pull j0', just(128, b5, b6));

const b7 = b6.replace(
  'j_0 \\Ps j_1, \\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Ps i_1,',
  'j_0 \\Ps j_1, i_0 \\Ps i_1, \\Bb{if(i_0 \\Pe j_0)}{,'
).replace('{, i_0 \\Ps i_1, i_0 \\Os', '{, i_0 \\Os');
console.log('b6→b7 pull i0', just(128, b6, b7));

// Now drop outer again
const b8 = b7.replace(
  'j \\Oc j_0, j \\Oc j_1, j_0 \\Ps j_1, i_0 \\Ps i_1, \\Bb',
  'j \\Oc j_0, j \\Oc j_1, i_0 \\Ps i_1, j_0 \\Ps j_1, \\Bb'
); // maybe already wrong order
console.log('b7', b7.replace(/\s+/g, ' ').slice(0, 250));
