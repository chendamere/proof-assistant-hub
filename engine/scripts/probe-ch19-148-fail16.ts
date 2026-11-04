import { just, ensure, stepsFor } from './ch19-lab';
import { theorems } from '../../src/data/theorems';
import { definitions } from '../../src/data/definitions';
import { axioms } from '../../src/data/axioms';

const s = stepsFor(148, 'flat');
// Find hop matching the Pu→In Pn pattern
for (let i = 0; i < s.length - 1; i++) {
  const a = ensure(s[i]!);
  const b = ensure(s[i + 1]!);
  if (a.includes('i_1 \\Pu') && b.includes('\\In \\Pn i_1') && !just(148, a, b)) {
    console.log('fail at', i);
    console.log('A', a);
    console.log('B', b);
    break;
  }
}

const all = [...axioms, ...definitions, ...theorems];
const hits = all.filter(
  (t) =>
    (t.leftSide.includes('\\In \\Pn') || t.rightSide.includes('\\In \\Pn')) &&
    (t.leftSide.includes('\\Pu') || t.rightSide.includes('\\Pu') || t.leftSide.length < 40)
);
console.log('\nrules with In Pn (short or Pu):');
for (const t of hits.slice(0, 30)) {
  console.log(t.id);
  console.log(' ', t.leftSide, '⟺', t.rightSide);
}

// Mini tests
const r = String.raw;
console.log('\nmini:');
console.log('Pu→InPn alone', just(148, ensure(r`,i_1 \Pu,`), ensure(r`,\In \Pn i_1,`)));
console.log(
  'drop trailing',
  just(
    148,
    ensure(r`,i_1 \Pu, i_1 \Pne i_2, j_1 \Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,`),
    ensure(r`,i_1 \Pu, i_1 \Pne i_2, j_1 \Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`)
  )
);
console.log(
  'InPn→nPu Ps',
  just(148, ensure(r`,\In \Pn i_1,`), ensure(r`,i_1 \nPu, \In \Ps i_1,`))
);
