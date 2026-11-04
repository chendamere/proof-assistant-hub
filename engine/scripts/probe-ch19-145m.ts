/**
 * Build and validate full mid paths for all 145 fails.
 */
import { just, ensure, checkPath, stepsFor, fingerprint } from './ch19-lab';

const r = String.raw;
const s = stepsFor(145, 'flat');

function seg(label: string, path: string[]): string[] {
  const p = path.map(ensure);
  const f = checkPath(145, p, null, false);
  if (f >= 0) {
    console.log(label, 'FAIL@', f);
    checkPath(145, p, null, true);
    throw new Error(label);
  }
  console.log(label, 'OK n=', p.length);
  return p;
}

// --- 0->1 ---
const p01 = seg('0->1', [
  s[0]!,
  r`,i \Op, j \Op, i \nPu, j \nPu, i \Pne j, i \On, i \Op,`,
  s[1]!,
]);

// --- 2->3 ---
const p23 = seg('2->3', [
  s[2]!,
  r`,i \Op, j \Op, i \nPu, i \Pne j, j \nPu, i \On, j \On, i \Op, j \Op,`,
  s[3]!,
]);

// --- 4->5 ---
const p45 = seg('4->5', [
  s[4]!,
  r`,i \Oc i_1, i_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  s[5]!,
]);

// --- 5->6 ---
const p56 = seg('5->6', [
  s[5]!,
  r`,i \Oc i_1, i_1 \Op, i_1 \Os, j \Oc j_1, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  s[6]!,
]);

// --- 6->7 ---
const p67 = seg('6->7', [
  s[6]!,
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, i_1 \Os, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i_1 \Os, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i_1 \Os, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  // interleave parent Ops
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i_1 \Os, i \Op, j_1 \Os, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i \Op, i_1 \Os, j_1 \Os, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, i_1 \Os, j_1 \Os, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, i_1 \Os, j \Op, j_1 \Os, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i_1 \Os, j_1 \Os, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  // Os past nPu
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i_1 \Os, i \nPu, j_1 \Os, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, i_1 \Os, j_1 \Os, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, i_1 \Os, j \nPu, j_1 \Os, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i_1 \Os, j_1 \Os, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  // Os past On
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i_1 \Os, i \On, j_1 \Os, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, i_1 \Os, j_1 \Os, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, i_1 \Os, j \On, j_1 \Os, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i_1 \Os, j_1 \Os, i \Pne j, i \Op, j \Op,`,
  // Os past Pne
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i_1 \Os, i \Pne j, j_1 \Os, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i_1 \Os, j_1 \Os, i \Op, j \Op,`,
  // Os past trailing Op
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i_1 \Os, i \Op, j_1 \Os, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, i_1 \Os, j_1 \Os, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, i_1 \Os, j \Op, j_1 \Os,`,
  s[7]!,
]);

// --- 7->8 ---
const p78 = seg('7->8', [
  s[7]!,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  s[8]!,
]);

console.log('\nEarly segments OK. Probing 8->19...');

// Dump remaining fails for interactive next
for (let i = 8; i < s.length - 1; i++) {
  const j = just(145, s[i]!, s[i + 1]!);
  if (!j) {
    console.log(`\nFAIL ${i}->${i + 1}`);
    console.log('A', ensure(s[i]!));
    console.log('B', ensure(s[i + 1]!));
  } else {
    console.log(`PASS ${i}->${i + 1}`, j);
  }
}
