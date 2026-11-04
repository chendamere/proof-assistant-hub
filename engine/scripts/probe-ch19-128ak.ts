import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const s = stepsFor(128, 'flat');
const L = s[47]!;
const R = s[48]!;
console.log('direct', just(128, L, R));

// push i Oc i1 into both arms
const m1 = L.replace(
  'Rc(i_0; j_0), i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Os, j_0 \\Os, \\Bb{if(i_1 \\Pe j_1)}',
  'Rc(i_0; j_0), j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Os, j_0 \\Os, i \\Oc i_1 , \\Bb{if(i_1 \\Pe j_1)}'
).replace(
  '{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_2, }',
  '{, i_0 \\Os, j_0 \\Os, i \\Oc i_1 , i_1 \\Os, j_1 \\Os, \\Tc c_2, }'
);
console.log('L→m1 i Oc', just(128, L, m1));

const m2 = m1.replace(
  'Rc(i_0; j_0), j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Os, j_0 \\Os, i \\Oc i_1 , \\Bb{if(i_1 \\Pe j_1)}',
  'Rc(i_0; j_0), Rc(i_1; j_1), \\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Os, j_0 \\Os, i \\Oc i_1 , j \\Oc j_1, \\Bb{if(i_1 \\Pe j_1)}'
).replace(
  '{, i_0 \\Os, j_0 \\Os, i \\Oc i_1 , i_1 \\Os, j_1 \\Os, \\Tc c_2, }',
  '{, i_0 \\Os, j_0 \\Os, i \\Oc i_1 , j \\Oc j_1, i_1 \\Os, j_1 \\Os, \\Tc c_2, }'
);
console.log('m1→m2 j Oc', just(128, m1, m2));

const m3 = m2.replace(
  'Rc(i_0; j_0), Rc(i_1; j_1), \\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Os, j_0 \\Os, i \\Oc i_1 , j \\Oc j_1, \\Bb{if(i_1 \\Pe j_1)}',
  'Rc(i_0; j_0), \\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Os, j_0 \\Os, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_1 \\Pe j_1)}'
).replace(
  '{, i_0 \\Os, j_0 \\Os, i \\Oc i_1 , j \\Oc j_1, i_1 \\Os, j_1 \\Os, \\Tc c_2, }',
  '{, i_0 \\Os, j_0 \\Os, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), i_1 \\Os, j_1 \\Os, \\Tc c_2, }'
);
console.log('m2→m3 Rc', just(128, m2, m3));
console.log('m3→R', just(128, m3, R), ensure(m3) === ensure(R));

// try all-at-once derived
console.log('L→R again', just(128, L, R));

// bare push Oc into Pe Bb
console.log(
  'bare Oc into Pe Bb',
  just(
    128,
    `,i \\Oc i_1, \\Bb{i_0 \\Pe j_0}{,\\Tc a,}{,\\Tc b,},`,
    `,\\Bb{i_0 \\Pe j_0}{,i \\Oc i_1,\\Tc a,}{,i \\Oc i_1,\\Tc b,},`
  )
);
console.log(
  'bare Rc into Pe Bb',
  just(
    128,
    `,Rc(i_1; j_1), \\Bb{i_0 \\Pe j_0}{,\\Tc a,}{,\\Tc b,},`,
    `,\\Bb{i_0 \\Pe j_0}{,Rc(i_1; j_1),\\Tc a,}{,Rc(i_1; j_1),\\Tc b,},`
  )
);
