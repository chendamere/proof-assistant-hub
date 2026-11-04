import { just, ensure, stepsFor, hypFor, checkPath } from './ch19-lab';
import { theorems } from '../../src/data/theorems';

const hyp = hypFor(148);
console.log('hyp', hyp);

const r = String.raw;
const A = ensure(
  r`,i_1 \Pu, i_1 \Pne i_2, j_1 \Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,`
);
const B = ensure(r`,\In \Pn i_1, i_1 \Pne i_2, j_1 \Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`);

console.log('with hyp', just(148, A, B, hyp));
console.log('no hyp', just(148, A, B, null));

// Drop trailing via 133 reverse / identity cancel?
const mids = [
  r`,i_1 \Pu, i_1 \Pne i_2, j_1 \Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
  r`,i_1 \Pu, \In \Pn i_1, i_1 \Pne i_2, j_1 \Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
  r`,\In \Pn i_1, i_1 \Pu, i_1 \Pne i_2, j_1 \Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
  B,
];
for (let i = 0; i < mids.length; i++) {
  const prev = i === 0 ? A : ensure(mids[i - 1]!);
  console.log(`m${i}`, just(148, prev, ensure(mids[i]!), hyp) ?? 'FAIL', just(148, prev, ensure(mids[i]!), null) ?? 'nohyp-FAIL');
}

// Search number-equal for In Pn
const ne = theorems.filter(
  (t) =>
    t.id.includes('number-equal') &&
    (t.leftSide.includes('\\In \\Pn') || t.rightSide.includes('\\In \\Pn') || t.leftSide.includes('\\In \\Ps') || t.rightSide.includes('\\In \\Ps'))
);
console.log('\nnumber-equal In P*:', ne.length);
for (const t of ne.slice(0, 20)) console.log(t.id, t.leftSide, '⟺', t.rightSide);

// Look for i Pu ⟺ In Pn i anywhere
const all = theorems.filter(
  (t) =>
    (t.leftSide.replace(/\s/g, '') === ',i\\Pu,' && t.rightSide.includes('\\In \\Pn')) ||
    (t.rightSide.replace(/\s/g, '') === ',i\\Pu,' && t.leftSide.includes('\\In \\Pn')) ||
    (t.leftSide.includes('i \\Pu') && t.rightSide.includes('\\In \\Pn i') && t.leftSide.length < 50)
);
console.log('\nPu↔InPn candidates', all.length);
for (const t of all.slice(0, 15)) console.log(t.id, t.leftSide, '⟺', t.rightSide);
