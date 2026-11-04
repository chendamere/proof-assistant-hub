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
      console.log('  want', next.slice(0, 180));
      return null;
    }
    cur = next;
  }
  console.log(' ~S7', fingerprint(cur) === fingerprint(s[7]!));
  return cur;
}

// after Ops interleaved, Os still next to Ops:
const start = ensure(
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i_1 \Os, j_1 \Os, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`
);

// Os one-at-a-time past nPu
walk('os1', start, [
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i_1 \Os, i \nPu, j_1 \Os, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, i_1 \Os, j \nPu, j_1 \Os, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i_1 \Os, j_1 \Os, i \On, j \On, i \Pne j, i \Op, j \Op,`,
]);

// try swap-release-release pair past nPu
console.log(
  'pair past nPu',
  just(
    145,
    start,
    ensure(
      r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i_1 \Os, j_1 \Os, i \On, j \On, i \Pne j, i \Op, j \Op,`
    )
  )
);
console.log(
  'i1 Os past i nPu only',
  just(
    145,
    start,
    ensure(
      r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, i_1 \Os, j_1 \Os, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`
    )
  )
);
console.log(
  'both Os past i nPu',
  just(
    145,
    start,
    ensure(
      r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, i_1 \Os, j_1 \Os, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`
    )
  )
);

// Maybe need Os past each atom with swap-release
const atoms = ['i \\nPu', 'j \\nPu', 'i \\On', 'j \\On', 'i \\Pne j', 'i \\Op', 'j \\Op'];
let cur = start;
console.log('\natomic Os walk:');
// Build incremental: move i1 Os one atom at a time, j1 Os following
let left = r`i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op`;
let mid = r`i_1 \Os, j_1 \Os`;
let right = r`i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op`;
const rightParts = [r`i \nPu`, r`j \nPu`, r`i \On`, r`j \On`, r`i \Pne j`, r`i \Op`, r`j \Op`];
for (let k = 0; k < rightParts.length; k++) {
  const moved = rightParts[k]!;
  const rest = rightParts.slice(k + 1).join(', ');
  // move both Os past moved
  const nextBoth = ensure(`,${left}, ${moved}, ${mid}, ${rest},`);
  const jBoth = just(145, cur, nextBoth);
  console.log(`both past ${moved}`, jBoth ?? 'FAIL');
  if (jBoth) {
    cur = nextBoth;
    continue;
  }
  // try i1 Os alone past moved
  const nextI = ensure(`,${left}, i_1 \\Os, ${moved}, j_1 \\Os, ${rest},`);
  // wait structure wrong. From cur which has mid before remaining right.
  // Parse differently - use explicit strings
  break;
}

// Explicit one-at-a-time from start
walk('explicit', start, [
  // i1 Os past i nPu
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, i_1 \Os, j_1 \Os, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  // j1 Os past i nPu  
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, i_1 \Os, j \nPu, j_1 \Os, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  // OR both already - try j1 with i1 after i nPu
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i_1 \Os, j_1 \Os, i \On, j \On, i \Pne j, i \Op, j \Op,`,
]);
