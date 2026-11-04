/**
 * Probe early FAIL hops for thm141 (create-copy / Os / Rc reorder).
 */
import { stepsFor, just, ensure, checkPath, fingerprint } from './ch19-lab';

const r = String.raw;
const s = stepsFor(141, 'flat');
console.log('n', s.length);
for (let i = 0; i < s.length - 1; i++) {
  const j = just(141, s[i]!, s[i + 1]!);
  console.log(`${i}->${i + 1}: ${j ?? 'FAIL'}`);
}

console.log('\n=== 1->2 create-copy one-at-a-time ===');
console.log('S1', ensure(s[1]!));
console.log('S2', ensure(s[2]!));

// S1: i nPu, j nPu, i On, j On, i Oc i0, j Oc j0, Rc(i0;j0), i0 Pe j0, i0 Os, j0 Os
// S2: i nPu, j nPu, i Oc i1, i1 Os, j Oc j1, j1 Os, i On, j On, i Oc i0, j Oc j0, Rc, i0 Pe j0, i0 Os, j0 Os
const mid1 = ensure(
  r`,i \nPu, j \nPu, i \Oc i_1, i_1 \Os, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`
);
console.log('1->mid1', just(141, s[1]!, mid1));
console.log('mid1->2', just(141, mid1, s[2]!));
console.log('path1', checkPath(141, [s[1]!, mid1, s[2]!], null, true));

console.log('\n=== 2->3 Rc intro from Os? ===');
console.log('S2', ensure(s[2]!));
console.log('S3', ensure(s[3]!));
// S2 has i Oc i1, i1 Os, j Oc j1, j1 Os separately
// S3: i Oc i1, j Oc j1, Rc(i1;j1), i1 Os, j1 Os, ...
// Need: bubble Os, introduce Rc via rc-16 or similar
const m2a = ensure(
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, i_1 \Os, j_1 \Os, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`
);
const m2b = ensure(
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), i_1 \Os, j_1 \Os, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`
);
console.log('2->m2a', just(141, s[2]!, m2a));
console.log('m2a->m2b', just(141, m2a, m2b));
console.log('m2b~S3', fingerprint(m2b) === fingerprint(s[3]!), just(141, m2a, s[3]!));
console.log('path2', checkPath(141, [s[2]!, m2a, s[3]!], null, true));

// Try via Rc first then Os bubble differently
const m2c = ensure(
  r`,i \nPu, j \nPu, i \Oc i_1, i_1 \Os, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`
);
console.log('2->m2c', just(141, s[2]!, m2c));
console.log('m2c->3', just(141, m2c, s[3]!));
