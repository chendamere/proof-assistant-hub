import { just, stepsFor, ensure } from './ch19-lab';

const r = String.raw;
const s = stepsFor(139, 'flat');
const L = s[17]!;
const R = s[18]!;
console.log('direct', just(139, L, R));
console.log('bare', just(139, r`,j_0 \Pu,j_0 \nPu,`, r`,\Or,`));
console.log(
  'with Pe',
  just(139, r`,j_0 \Pu,j_0 \nPu,i_0 \Pe j_0,`, r`,\Or,`)
);
console.log(
  'drop Pe first',
  just(139, r`,j_0 \Pu,j_0 \nPu,i_0 \Pe j_0,`, r`,j_0 \Pu,j_0 \nPu,`)
);
const m1 = L.replace('{,j_0 \\Pu, j_0 \\nPu, i_0 \\Pe j_0,}', '{,j_0 \\Pu, j_0 \\nPu,}');
const m2 = m1.replace('{,j_0 \\Pu, j_0 \\nPu,}', '{, \\Or,}');
console.log('L→m1', just(139, L, m1));
console.log('m1→m2', just(139, m1, m2));
console.log('m2→R', just(139, m2, R), ensure(m2) === ensure(R));
console.log('L→m2', just(139, L, m2));
