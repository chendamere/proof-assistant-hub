import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const s = stepsFor(128, 'flat');
const L = s[27]!;
const R = s[28]!;

console.log(
  '27 pull one',
  just(
    128,
    `,i_0 \\Ps i_1, \\Bb{i_0 \\Pe j_0}{,i_0 \\Ps i_1,\\Tc a,}{,i_0 \\Ps i_1,\\Tc b,},`,
    `,i_0 \\Ps i_1, \\Bb{i_0 \\Pe j_0}{,\\Tc a,}{,\\Tc b,},`
  )
);
console.log(
  '27 pull with if',
  just(
    128,
    `,i_0 \\Ps i_1, \\Bb{if(i_0 \\Pe j_0)}{,i_0 \\Ps i_1,\\Tc a,}{,i_0 \\Ps i_1,\\Tc b,},`,
    `,i_0 \\Ps i_1, \\Bb{if(i_0 \\Pe j_0)}{,\\Tc a,}{,\\Tc b,},`
  )
);
console.log(
  '27 push',
  just(
    128,
    `,i_0 \\Ps i_1, \\Bb{if(i_0 \\Pe j_0)}{,\\Tc a,}{,\\Tc b,},`,
    `,i_0 \\Ps i_1, \\Bb{if(i_0 \\Pe j_0)}{,i_0 \\Ps i_1,\\Tc a,}{,i_0 \\Ps i_1,\\Tc b,},`
  )
);

// Pull j0 Ps first (true arm has j0 then i0; false has i0 then j0 — reorder false first)
const a0 = L.replace(
  '{, i_0 \\Ps i_1, j_0 \\Ps j_1, i_0 \\Os',
  '{, j_0 \\Ps j_1, i_0 \\Ps i_1, i_0 \\Os'
);
console.log('reorder false Ps', just(128, L, a0));

const a1 = a0.replace(
  '{, j_0 \\Ps j_1, i_0 \\Ps i_1, \\Bb{if(i_1 \\Pe j_1)}',
  '{, i_0 \\Ps i_1, \\Bb{if(i_1 \\Pe j_1)}'
).replace('{, j_0 \\Ps j_1, i_0 \\Ps i_1, i_0 \\Os', '{, i_0 \\Ps i_1, i_0 \\Os');
console.log('pull j0 Ps both', just(128, a0, a1));

const a2 = a1.replace('{, i_0 \\Ps i_1, \\Bb{if(i_1 \\Pe j_1)}', '{, \\Bb{if(i_1 \\Pe j_1)}').replace(
  '{, i_0 \\Ps i_1, i_0 \\Os',
  '{, i_0 \\Os'
);
console.log('pull i0 Ps both', just(128, a1, a2));

// bubble i0 Ps left to Oc then drop
const a3 = a2.replace(
  'i \\Oc i_1 , j \\Oc j_0, j \\Oc j_1, i_0 \\Ps i_1, j_0 \\Ps j_1',
  'i \\Oc i_1 , i_0 \\Ps i_1, j \\Oc j_0, j \\Oc j_1, j_0 \\Ps j_1'
);
console.log('bubble i0 Ps left past j Oc', just(128, a2, a3));
// may need two steps
const a3a = a2.replace(
  'j \\Oc j_0, j \\Oc j_1, i_0 \\Ps i_1, j_0 \\Ps j_1',
  'j \\Oc j_0, i_0 \\Ps i_1, j \\Oc j_1, j_0 \\Ps j_1'
);
const a3b = a3a.replace(
  'j \\Oc j_0, i_0 \\Ps i_1, j \\Oc j_1, j_0 \\Ps j_1',
  'i_0 \\Ps i_1, j \\Oc j_0, j \\Oc j_1, j_0 \\Ps j_1'
);
console.log('a2→a3a', just(128, a2, a3a));
console.log('a3a→a3b', just(128, a3a, a3b));
const a4 = a3b.replace(
  'i \\Oc i_0,i \\Oc i_1 , i_0 \\Ps i_1, j \\Oc j_0',
  'i \\Oc i_0,i \\Oc i_1 , j \\Oc j_0'
);
console.log('drop i0 Ps', just(128, a3b, a4));
const a5 = a4.replace(', j_0 \\Ps j_1, Rc(i_0; j_0)', ', Rc(i_0; j_0)');
console.log('drop j0 Ps', just(128, a4, a5));
console.log('a5→R', just(128, a5, R), ensure(a5) === ensure(R));
