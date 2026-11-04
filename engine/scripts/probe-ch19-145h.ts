import { just, ensure, checkPath, stepsFor, fingerprint } from './ch19-lab';

const r = String.raw;
const s = stepsFor(145, 'flat');

function walk(label: string, start: string, steps: string[]): string | null {
  let cur = ensure(start);
  console.log('\n' + label);
  for (let i = 0; i < steps.length; i++) {
    const next = ensure(steps[i]!);
    const j = just(145, cur, next);
    console.log(` ${i}`, j ?? 'FAIL');
    if (!j) {
      console.log('  want', next.slice(0, 160));
      console.log('  cur ', cur.slice(0, 160));
      return null;
    }
    cur = next;
  }
  console.log(' end~S7', fingerprint(cur) === fingerprint(s[7]!));
  return cur;
}

const grouped = r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i_1 \Os, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`;

// Interleave parent Ops between child Ops via Op-past-Os (operators-7)
const interleave = [
  // i Op left past j1 Os
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i_1 \Os, i \Op, j_1 \Os, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  // i Op left past i1 Os
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i \Op, i_1 \Os, j_1 \Os, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  // i Op left past j1 Op
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, i_1 \Os, j_1 \Os, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  // j Op left past j1 Os (already adjacent-ish - j Op past Os pair)
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, i_1 \Os, j \Op, j_1 \Os, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i_1 \Os, j_1 \Os, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
];
walk('interleave', grouped, interleave);

// After interleave Ops, walk Os to end
const afterOps = ensure(interleave[interleave.length - 1]!);
const osToEnd = [
  // past nPu
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, i_1 \Os, j \nPu, j_1 \Os, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i_1 \Os, j_1 \Os, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  // past On
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, i_1 \Os, j \On, j_1 \Os, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i_1 \Os, j_1 \Os, i \Pne j, i \Op, j \Op,`,
  // past Pne
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i_1 \Os, j_1 \Os, i \Op, j \Op,`,
  // past trailing Op -> S7
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, i_1 \Os, j \Op, j_1 \Os,`,
  s[7]!,
];
walk('osToEnd', afterOps, osToEnd);

// Full 6->7
const full67 = [
  s[6]!,
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, i_1 \Os, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i_1 \Os, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  grouped,
  ...interleave,
];
console.log('\n=== prefix to afterOps ===');
const f = checkPath(145, full67.map(ensure), null, true);
console.log(f < 0 ? 'prefix OK' : 'broke ' + f);
