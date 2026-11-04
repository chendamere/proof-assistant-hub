import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const s = stepsFor(139, 'flat');
const L = s[17]!;
const R = s[18]!;

const m1 = L.replace('{,j_0 \\Pu, j_0 \\nPu, i_0 \\Pe j_0,}', '{,j_0 \\Pu, i_0 \\Pe j_0, j_0 \\nPu,}');
console.log('L→m1', just(139, L, m1));
const m2 = m1.replace('{,j_0 \\Pu, i_0 \\Pe j_0, j_0 \\nPu,}', '{, i_0 \\Pe j_0, j_0 \\Pu, j_0 \\nPu,}');
console.log('m1→m2', just(139, m1, m2));
const m3 = m2.replace('{, i_0 \\Pe j_0, j_0 \\Pu, j_0 \\nPu,}', '{, i_0 \\Pe j_0, \\Or,}');
console.log('m2→m3', just(139, m2, m3));
const m4 = m3.replace('{, i_0 \\Pe j_0, \\Or,}', '{, \\Or,}');
console.log('m3→m4', just(139, m3, m4));
console.log('m4→R', just(139, m4, R), ensure(m4) === ensure(R));
console.log('path', checkPath(139, [L, m1, m2, m3, m4], null, false));
