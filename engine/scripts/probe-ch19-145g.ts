import { just, ensure, checkPath, stepsFor } from './ch19-lab';

const r = String.raw;
const s = stepsFor(145, 'flat');

function tryPath(label: string, path: string[]) {
  console.log('\n' + label);
  const failAt = checkPath(145, path.map(ensure), null, true);
  console.log(failAt < 0 ? 'OK' : `broke at ${failAt}`);
  return failAt < 0;
}

const grouped = ensure(
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i_1 \Os, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`
);

// Target S7: i Oc i1, j Oc j1, i1 Op, i Op, j1 Op, j Op, i nPu, j nPu, i On, j On, i Pne j, i Op, j Op, i1 Os, j1 Os

console.log('grouped->S7 direct', just(145, grouped, s[7]!));

// Interleave: put i Op after i1 Op
const cands = [
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, i_1 \Os, j \Op, j_1 \Os, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i_1 \Os, j_1 \Os, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i \Op, i_1 \Os, j \Op, j_1 \Os, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i \Op, j \Op, i_1 \Os, j_1 \Os, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  // move Os right first past i Op
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i \Op, i_1 \Os, j_1 \Os, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i_1 \Os, i \Op, j_1 \Os, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
];
for (let i = 0; i < cands.length; i++) {
  console.log(`c${i}`, just(145, grouped, ensure(cands[i]!)) ?? 'FAIL');
}

// Move Os all the way right one pair at a time from grouped
console.log('\n--- Os walk right ---');
let cur = grouped;
const osWalk = [
  // Os past i Op j Op
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i \Op, i_1 \Os, j \Op, j_1 \Os, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i \Op, j \Op, i_1 \Os, j_1 \Os, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  // Os past nPu
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i \Op, j \Op, i \nPu, i_1 \Os, j \nPu, j_1 \Os, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i_1 \Os, j_1 \Os, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  // Os past On
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i \On, i_1 \Os, j \On, j_1 \Os, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i_1 \Os, j_1 \Os, i \Pne j, i \Op, j \Op,`,
  // Os past Pne
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i_1 \Os, j_1 \Os, i \Op, j \Op,`,
  // Os past trailing Op -> S7-like but Ops not interleaved
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
];
for (let i = 0; i < osWalk.length; i++) {
  const n = ensure(osWalk[i]!);
  const j = just(145, cur, n);
  console.log(`os${i}`, j ?? 'FAIL');
  if (!j) {
    // try one-at-a-time variants from cur
    break;
  }
  cur = n;
}

// If Os can't pass i Op as pair, do one at a time
console.log('\n--- Os one-at-a-time past i Op ---');
cur = grouped;
const oneAt = [
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i \Op, i_1 \Os, j_1 \Os, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i_1 \Os, i \Op, j_1 \Os, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, i_1 \Os, j_1 \Os, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
];
for (const n0 of oneAt) {
  console.log('?', just(145, grouped, ensure(n0)) ?? 'FAIL', ensure(n0).slice(40, 100));
}

// Interleave Ops BEFORE moving Os: from grouped, swap j1 Op with... need i Op between i1 and j1
// Current: i1 Op, j1 Op, i1 Os, j1 Os, i Op, j Op
// Want:    i1 Op, i Op, j1 Op, j Op, ... Os at end
console.log('\n--- interleave via bubble i Op left ---');
const bubble = [
  // move i Op left past j1 Os i1 Os?
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i_1 \Os, i \Op, j_1 \Os, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i \Op, i_1 \Os, j_1 \Os, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, i_1 \Os, j_1 \Os, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
];
for (const n0 of bubble) {
  console.log('b', just(145, grouped, ensure(n0)) ?? 'FAIL');
}
