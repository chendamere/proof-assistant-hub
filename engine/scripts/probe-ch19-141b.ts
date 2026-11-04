/**
 * Probe 3->8 FAIL hops for thm141.
 */
import { stepsFor, just, ensure, checkPath, fingerprint } from './ch19-lab';

const r = String.raw;
const s = stepsFor(141, 'flat');

console.log('=== 3->4 reorder Os past Rc/Oc ===');
console.log('S3', ensure(s[3]!));
console.log('S4', ensure(s[4]!));
// S3: i nPu, j nPu, i Oc i1, j Oc j1, Rc(i1;j1), i1 Os, j1 Os, i On, j On, i Oc i0, j Oc j0, Rc(i0;j0), i0 Pe j0, i0 Os, j0 Os
// S4: i nPu, j nPu, i Oc i1, j Oc j1, i On, j On, i Oc i0, j Oc j0, Rc(i1;j1), Rc(i0;j0), i0 Pe j0, i0 Os, j0 Os, i1 Os, j1 Os
// Move Rc(i1;j1) and Os past On/Oc0
const m3a = ensure(
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, i_1 \Os, j_1 \Os, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`
);
const m3b = ensure(
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), i_1 \Os, j_1 \Os, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`
);
const m3c = ensure(
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_1 \Os, j_1 \Os, i_0 \Pe j_0, i_0 \Os, j_0 \Os,`
);
const m3d = ensure(
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);

for (const [name, path] of [
  ['a', [s[3]!, m3a, s[4]!]],
  ['b', [s[3]!, m3b, s[4]!]],
  ['c', [s[3]!, m3c, s[4]!]],
  ['d', [s[3]!, m3d, s[4]!]],
  ['ac', [s[3]!, m3a, m3c, s[4]!]],
  ['bd', [s[3]!, m3b, m3d, s[4]!]],
  ['bcd', [s[3]!, m3b, m3c, s[4]!]],
  ['d4', [s[3]!, m3d, s[4]!]],
] as [string, string[]][]) {
  const f = checkPath(141, path, null, false);
  const hops = path.map((p, i) => (i ? just(141, path[i - 1]!, p) : 'start'));
  console.log(name, f < 0 ? 'OK' : 'FAIL@' + f, hops.join(' | '));
}

// finer: bubble Rc past Os first (rc-16 style), then move Os to end, then bubble On/Oc
console.log('\n finer bubble:');
const f1 = ensure(
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, i_1 \Os, Rc(i_1; j_1), j_1 \Os, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`
);
const f2 = ensure(
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, i_1 \Os, j_1 \Os, Rc(i_1; j_1), i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`
);
const f3 = ensure(
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, i_1 \Os, j_1 \Os, i \On, j \On, Rc(i_1; j_1), i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`
);
const f4 = ensure(
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, i_1 \Os, j_1 \Os, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`
);
const f5 = ensure(
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
// f5 should ~ S4
console.log('f5~S4', fingerprint(f5) === fingerprint(s[4]!));
console.log(
  'fine path',
  checkPath(141, [s[3]!, f1, f2, f3, f4, f5], null, true)
);
console.log('alt f2->f4', just(141, f2, f4));
console.log('alt f4->f5', just(141, f4, f5));
console.log('alt S3->f2', just(141, s[3]!, f2));
console.log('alt f2->f5', just(141, f2, f5));
console.log('path short', checkPath(141, [s[3]!, f2, f4, f5], null, true));
console.log('path s3-f4-f5', checkPath(141, [s[3]!, f4, f5], null, true));

console.log('\n=== 4->5 bubble nPu past Oc ===');
console.log('S4', ensure(s[4]!));
console.log('S5', ensure(s[5]!));
// S4: i nPu, j nPu, i Oc i1, j Oc j1, ...
// S5: i Oc i1, i nPu, j Oc j1, j nPu, ...
const m4a = ensure(
  r`,i \Oc i_1, i \nPu, j \nPu, j \Oc j_1, i \On, j \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('4->m4a', just(141, s[4]!, m4a));
console.log('m4a->5', just(141, m4a, s[5]!));
console.log('4->5 direct variants...');
const m4b = ensure(
  r`,i \nPu, i \Oc i_1, j \nPu, j \Oc j_1, i \On, j \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('4->m4b', just(141, s[4]!, m4b));
console.log('m4b->5', just(141, m4b, s[5]!));
console.log('path45', checkPath(141, [s[4]!, m4a, s[5]!], null, true));
console.log('path45b', checkPath(141, [s[4]!, m4b, m4a, s[5]!], null, true));

console.log('\n=== 5->6 Ps intro (icmicn) ===');
console.log('S5', ensure(s[5]!));
console.log('S6', ensure(s[6]!));
// S5: i Oc i1, i nPu, j Oc j1, j nPu, ...
// S6: i Oc i1, i Ps i1, i nPu, j Oc j1, j Ps j1, j nPu, ...
const m5a = ensure(
  r`,i \Oc i_1, i \Ps i_1, i \nPu, j \Oc j_1, j \nPu, i \On, j \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('5->m5a', just(141, s[5]!, m5a));
console.log('m5a->6', just(141, m5a, s[6]!));
console.log('path56', checkPath(141, [s[5]!, m5a, s[6]!], null, true));

console.log('\n=== 6->7 nPu via Ps ===');
console.log('S6', ensure(s[6]!));
console.log('S7', ensure(s[7]!));
// S6: i Oc i1, i Ps i1, i nPu, ...
// S7: i Oc i1, i Ps i1, i1 nPu, ...
const m6a = ensure(
  r`,i \Oc i_1, i \Ps i_1, i_1 \nPu, j \Oc j_1, j \Ps j_1, j \nPu, i \On, j \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1),Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('6->m6a', just(141, s[6]!, m6a));
console.log('m6a->7', just(141, m6a, s[7]!));
console.log('6->7', just(141, s[6]!, s[7]!));
console.log('path67', checkPath(141, [s[6]!, m6a, s[7]!], null, true));

console.log('\n=== 7->8 bubble nPu ===');
console.log('S7', ensure(s[7]!));
console.log('S8', ensure(s[8]!));
const m7a = ensure(
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i_1 \nPu, j_1 \nPu, i \On, j \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('7->m7a', just(141, s[7]!, m7a));
console.log('m7a->8', just(141, m7a, s[8]!));
console.log('path78', checkPath(141, [s[7]!, m7a, s[8]!], null, true));
