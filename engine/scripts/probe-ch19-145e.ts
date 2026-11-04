import { just, ensure, checkPath, stepsFor, fingerprint } from './ch19-lab';

const r = String.raw;
const s = stepsFor(145, 'flat');

function tryPath(label: string, path: string[]) {
  console.log('\n' + label);
  const failAt = checkPath(145, path.map(ensure), null, true);
  console.log(failAt < 0 ? 'OK' : `broke at ${failAt}`);
  return failAt < 0;
}

// 6->7: rearrange from
// S6: i Oc i1, i1 Op, i1 Os, j Oc j1, j1 Op, j1 Os, i Op, j Op, i nPu, j nPu, i On, j On, i Pne j, i Op, j Op
// S7: i Oc i1, j Oc j1, i1 Op, i Op, j1 Op, j Op, i nPu, j nPu, i On, j On, i Pne j, i Op, j Op, i1 Os, j1 Os

// Bubble Os right one at a time; bubble Oc/Op groups
const p67a = [
  s[6]!,
  // swap j Oc past i1 Os
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, i_1 \Os, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
];
tryPath('6 mid1', p67a);

// Try swap-operators / bubble Os past Op
const candidates: string[] = [
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, i_1 \Os, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, i_1 \Op, i_1 \Os, j \Oc j_1, j_1 \Op, i \Op, j_1 \Os, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i_1 \Os, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, i_1 \Os, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
];
for (let i = 0; i < candidates.length; i++) {
  const j = just(145, s[6]!, ensure(candidates[i]!));
  console.log(`cand${i}`, j ?? 'FAIL');
}

// From rearranged Oc together, path to S7
const start = ensure(
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i_1 \Os, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`
);
console.log('\nfrom Oc-together to S7:');
const p67b = [
  start,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i_1 \Os, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i_1 \Os, j_1 \Os, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  // still need Os at end past Pne and trailing Op - S7 has Os after trailing i Op j Op
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
];
tryPath('67b', [s[6]!, ...p67b.slice(0)]);

// Can we get S6 -> Oc-together?
console.log('\nS6->Oc-together', just(145, s[6]!, start));
const toTogether = [
  s[6]!,
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, i_1 \Os, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  start,
];
tryPath('toTogether', toTogether);

// Alternative: move Os all the way right first while keeping structure
const p67c = [
  s[6]!,
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, j_1 \Os, i_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, i_1 \Os, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
];
for (let i = 0; i < p67c.length - 1; i++) {
  console.log(`67c ${i}`, just(145, ensure(p67c[i]!), ensure(p67c[i + 1]!)) ?? 'FAIL');
}
