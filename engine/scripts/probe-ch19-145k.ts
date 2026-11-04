import { just, ensure, checkPath, stepsFor, fingerprint } from './ch19-lab';
import { theorems } from '../../src/data/theorems';

const r = String.raw;
const s = stepsFor(145, 'flat');

const mid = ensure(
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i_1 \Os, i \nPu, j_1 \Os, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`
);

const cands = [
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, i_1 \Os, j_1 \Os, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i_1 \Os, i \nPu, j \nPu, j_1 \Os, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, i_1 \Os, j \nPu, j_1 \Os, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i_1 \Os, j_1 \Os, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  // reverse zip back? no
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i_1 \Os, j_1 \Os, i \On, j \On, i \Pne j, i \Op, j \Op,`,
];
for (let i = 0; i < cands.length; i++) {
  console.log(`c${i}`, just(145, mid, ensure(cands[i]!)) ?? 'FAIL');
}

// Look at null-36
const t36 = theorems.find((t) => t.id.includes('null-comparison-36'));
console.log('\nnull-36', t36?.id, '\nL', t36?.leftSide, '\nR', t36?.rightSide);

const tRelated = theorems.filter(
  (t) =>
    t.id.includes('null-comparison') &&
    (t.leftSide.includes('\\Os') || t.rightSide.includes('\\Os')) &&
    (t.leftSide.includes('\\nPu') || t.rightSide.includes('\\nPu'))
);
console.log('\nOs+nPu null theorems:', tRelated.length);
for (const t of tRelated.slice(0, 15)) {
  console.log(t.id, '::', t.leftSide, '⟺', t.rightSide);
}

// Maybe from start, walk Os past everything using operators rules differently
// Alternative approach for 6->7: move Os right EARLIER before interleaving Ops
console.log('\n=== alt: Os to end before Op interleave ===');
const together = ensure(
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i_1 \Os, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`
);
// From S6 path we can get to together. From together zip Os with trailing?
const fromTogether = [
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i_1 \Os, j_1 \Op, i \Op, j_1 \Os, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, i_1 \Os, j_1 \Op, j \Op, j_1 \Os, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
];
for (const c of fromTogether) {
  console.log('t', just(145, together, ensure(c)) ?? 'FAIL');
}

// From grouped (Ops children first): zip Os with parent Ops using null-36 style
const grouped = ensure(
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i_1 \Os, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`
);
console.log(
  'zip Os with Op',
  just(
    145,
    grouped,
    ensure(
      r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i_1 \Os, i \Op, j_1 \Os, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`
    )
  )
);
console.log(
  'Os past both Ops via zip complete',
  just(
    145,
    ensure(
      r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i_1 \Os, i \Op, j_1 \Os, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`
    ),
    ensure(
      r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i \Op, i_1 \Os, j \Op, j_1 \Os, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`
    )
  )
);
