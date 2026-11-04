import { just, ensure, stepsFor, checkPath } from './ch19-lab';
import { theorems } from '../../src/data/theorems';

const r = String.raw;
const s = stepsFor(148, 'flat');

console.log('S9', ensure(s[9]!));
console.log('S10', ensure(s[10]!));
console.log('direct', just(148, s[9]!, s[10]!));

// A: i1 Pu, i1 Pne i2, j1 Pne j2, Rc(i1;j1), Rc(i2;j2), i1 Pne i2, j1 Pne j2
// B: In Pn i1, i1 Pne i2, j1 Pne j2, Rc(i1;j1), Rc(i2;j2)
// So: drop trailing Pne pair, convert i1 Pu to In Pn i1

const hits = theorems.filter(
  (t) =>
    (t.leftSide.includes('\\Pu') || t.rightSide.includes('\\Pu')) &&
    (t.leftSide.includes('\\Pn') || t.rightSide.includes('\\Pn') || t.leftSide.includes('\\In') || t.rightSide.includes('\\In'))
);
console.log('\nPu+Pn/In rules:');
for (const t of hits.slice(0, 25)) {
  console.log(t.id, '::', t.leftSide, '⟺', t.rightSide);
}

// Try drop trailing first then convert
const p = [
  s[9]!,
  r`,i_1 \Pu, i_1 \Pne i_2, j_1 \Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
  r`,\In \Pn i_1, i_1 \Pne i_2, j_1 \Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
];
console.log('\npath:');
for (let i = 0; i < p.length - 1; i++) {
  console.log(i, just(148, ensure(p[i]!), ensure(p[i + 1]!)) ?? 'FAIL');
}
