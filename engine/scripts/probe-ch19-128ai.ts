import { just, stepsFor, ensure } from './ch19-lab';

const s = stepsFor(128, 'flat');
console.log('n', s.length, 'fail scan from 43');
for (let i = 43; i < s.length - 1; i++) {
  const j = just(128, s[i]!, s[i + 1]!);
  console.log(i, j ?? 'FAIL');
  if (!j) {
    console.log('L', s[i]);
    console.log('R', s[i + 1]);
    break;
  }
}

const L = s[43]!;
const R = s[44]!;

// Stepwise toward R:
// 1) factor i1/j1 Os out of nested? or move i Oc i1 past Rc0?
const m1 = L.replace(
  'i \\Oc i_0,i \\Oc i_1 , j \\Oc j_0, j \\Oc j_1, Rc(i_0; j_0), Rc(i_1; j_1)',
  'i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1)'
);
console.log('L→m1 reorder Oc/Rc', just(128, L, m1));

// Need one-at-a-time Oc/Rc reorder
const a1 = L.replace(
  'i \\Oc i_0,i \\Oc i_1 , j \\Oc j_0, j \\Oc j_1, Rc(i_0; j_0), Rc(i_1; j_1)',
  'i \\Oc i_0, j \\Oc j_0, i \\Oc i_1 , j \\Oc j_1, Rc(i_0; j_0), Rc(i_1; j_1)'
);
console.log('swap i1 past j0', just(128, L, a1));
const a2 = a1.replace(
  'i \\Oc i_0, j \\Oc j_0, i \\Oc i_1 , j \\Oc j_1, Rc(i_0; j_0), Rc(i_1; j_1)',
  'i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1)'
);
console.log('pull Rc0 left of i1', just(128, a1, a2));
