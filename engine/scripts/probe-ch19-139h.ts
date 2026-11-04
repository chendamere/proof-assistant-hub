import { just, stepsFor, ensure } from './ch19-lab';

const s = stepsFor(139, 'flat');
const L = s[17]!;
const R = s[18]!;

// Move Pe after the contradiction pair spatially still in arm but allow bare Or fold on prefix?
const m1 = L.replace('{,j_0 \\Pu, j_0 \\nPu, i_0 \\Pe j_0,}', '{, i_0 \\Pe j_0, j_0 \\Pu, j_0 \\nPu,}');
console.log('L→m1', just(139, L, m1));
const m2 = m1.replace('{, i_0 \\Pe j_0, j_0 \\Pu, j_0 \\nPu,}', '{, i_0 \\Pe j_0, \\Or,}');
console.log('m1→m2', just(139, m1, m2));
const m3 = m2.replace('{, i_0 \\Pe j_0, \\Or,}', '{, \\Or,}');
console.log('m2→m3 drop Pe', just(139, m2, m3));
console.log('m3→R', just(139, m3, R), ensure(m3) === ensure(R));

// Or fold Pe away via Bb true under j0 Pu when Pe is about j0?
console.log(
  'Pe with Or',
  just(139, `,i_0 \\Pe j_0, \\Or,`, `,\\Or,`)
);
