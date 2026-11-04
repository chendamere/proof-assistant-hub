import { just, ensure, checkPath, stepsFor } from './ch19-lab';

const r = String.raw;
const s = stepsFor(145, 'flat');

function tryPath(label: string, path: string[]) {
  console.log('\n' + label);
  const failAt = checkPath(145, path.map(ensure), null, true);
  console.log(failAt < 0 ? 'OK' : `broke at ${failAt}`);
  return failAt < 0;
}

const together = ensure(
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i_1 \Os, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`
);

// From together: bubble i1 Os / j1 Os right past everything
const steps: string[] = [together];
let cur = together;

function push(next: string, name: string) {
  const n = ensure(next);
  const j = just(145, cur, n);
  console.log(name, j ?? 'FAIL');
  if (!j) return false;
  steps.push(n);
  cur = n;
  return true;
}

// Move i1 Os right past j1 Op
push(
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i_1 \Os, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  'os past j1op'
);

// Move both Os past i Op j Op
push(
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i \Op, i_1 \Os, j \Op, j_1 \Os, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  'os past iop'
);
push(
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i \Op, j \Op, i_1 \Os, j_1 \Os, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  'os past jop'
);

// Need i1 Op next to i Op, j1 Op next to j Op like S7
// Reset approach: interleave Ops first
console.log('\n--- alt: interleave Ops then move Os ---');
cur = together;
steps.length = 0;
steps.push(cur);

push(
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, i_1 \Os, j_1 \Op, j \Op, j_1 \Os, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  'interleave i'
);

// Try from together: move i Op left next to i1 Op
const alts = [
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, i_1 \Os, j_1 \Op, j_1 \Os, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i_1 \Os, i \Op, j_1 \Op, j_1 \Os, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i_1 \Os, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i_1 \Os, j_1 \Op, i \Op, j_1 \Os, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
];
console.log('\nfrom together:');
for (let i = 0; i < alts.length; i++) {
  console.log(`a${i}`, just(145, together, ensure(alts[i]!)) ?? 'FAIL');
}

// Full path attempt via operators-7 style first from S6
console.log('\n--- via cand1 (operators-7) ---');
const via7 = ensure(
  r`,i \Oc i_1, i_1 \Op, i_1 \Os, j \Oc j_1, j_1 \Op, i \Op, j_1 \Os, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`
);
console.log('S6->via7', just(145, s[6]!, via7));

const via7alts = [
  r`,i \Oc i_1, i_1 \Op, i_1 \Os, j \Oc j_1, j_1 \Op, i \Op, j \Op, j_1 \Os, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i_1 \Os, j_1 \Op, i \Op, j_1 \Os, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, i_1 \Os, j_1 \Op, i \Op, j_1 \Os, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
];
for (let i = 0; i < via7alts.length; i++) {
  console.log(`v${i}`, just(145, via7, ensure(via7alts[i]!)) ?? 'FAIL');
}

// Build complete 6->7 with known-good hops
console.log('\n=== build full 6->7 ===');
tryPath('full', [
  s[6]!,
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, i_1 \Os, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  together,
  // now from together - try swap Os past j1 Op using swap-release
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i_1 \Os, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
]);

// Check hop together -> Op grouped
console.log(
  'together->Op grouped',
  just(
    145,
    together,
    ensure(
      r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i_1 \Os, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`
    )
  )
);

// Maybe need Os one-at-a-time past j1 Op
console.log(
  'i1 Os past j1 Op alone',
  just(
    145,
    together,
    ensure(
      r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i_1 \Os, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`
    )
  )
);
console.log(
  'only move i1 Os past j1 Op keeping j1 Os',
  just(
    145,
    together,
    ensure(
      r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i_1 \Os, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`
    )
  )
);
// Wait those are same. Try: i1 Op, j1 Op, i1 Os, j1 Os vs current i1 Op, i1 Os, j1 Op, j1 Os
// That's swapping i1 Os with j1 Op
console.log(
  'swap i1Os with j1Op',
  just(
    145,
    together,
    ensure(
      r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i_1 \Os, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`
    )
  )
);
