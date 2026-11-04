import { just, stepsFor, ensure } from './ch19-lab';

const r = String.raw;
const s = stepsFor(139, 'flat');
const L = s[13]!;
const R = s[14]!;

// Swap nPu and Pe in true arm first
const m1 = L.replace(
  '{, i_0 \\nPu, i_0 \\Pe j_0,}',
  '{, i_0 \\Pe j_0, i_0 \\nPu,}'
);
console.log('L→m1 swap', just(139, L, m1));
const m2 = m1.replace('{, i_0 \\Pe j_0, i_0 \\nPu,}', '{, i_0 \\Pe j_0, j_0 \\nPu,}');
console.log('m1→m2 subst', just(139, m1, m2));
const m3 = m2.replace('{, i_0 \\Pe j_0, j_0 \\nPu,}', '{, j_0 \\nPu, i_0 \\Pe j_0,}');
console.log('m2→m3 swap back', just(139, m2, m3));
console.log('m3→R', just(139, m3, R), ensure(m3) === ensure(R));
