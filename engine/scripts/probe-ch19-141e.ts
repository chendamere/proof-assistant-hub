/**
 * Probe mid FAIL hops 9-14, 16-19 for thm141.
 */
import { stepsFor, just, ensure, checkPath, fingerprint } from './ch19-lab';

const r = String.raw;
const s = stepsFor(141, 'flat');

function probe(label: string, L: string, R: string, mids: string[]) {
  const path = [L, ...mids.map(ensure), R];
  const f = checkPath(141, path, null, true);
  console.log(label, f < 0 ? 'OK' : 'FAIL@' + f);
  return f < 0;
}

function walk(label: string, start: string, steps: string[]): string | null {
  let cur = start;
  for (let i = 0; i < steps.length; i++) {
    const next = ensure(steps[i]!);
    const j = just(141, cur, next);
    console.log(`${label}${i}`, j ?? 'FAIL');
    if (!j) {
      console.log('  want', ensure(next).slice(0, 160));
      return null;
    }
    cur = next;
  }
  return cur;
}

console.log('=== dump 9..19 ===');
for (let i = 9; i <= 19; i++) {
  console.log(`\nS${i}`, ensure(s[i]!));
  if (i < 19) console.log(`${i}->${i + 1}`, just(141, s[i]!, s[i + 1]!) ?? 'FAIL');
}

console.log('\n=== 9->10 reorder nPu/On/Ps ===');
// S9: i Oc i1, i Ps i1, j Oc j1, j Ps j1, i On, j On, i Oc i0, j Oc j0, i1 nPu, j1 nPu, i1 On, j1 On, Rc Rc, Pe, Os
// S10: i Oc i1, i1 nPu, i Ps i1, j Oc j1, j1 nPu, j Ps j1, i On, i1 On, j On, j1 On, i Oc i0, j Oc j0, Rc Rc, Pe, Os
// Essentially bubble i1 nPu/On left past Ps and j-block similarly
const p910 = [
  // move i1 nPu left past j Oc j0? it's after j Oc j0 currently... 
  // S9: ... i Oc i0, j Oc j0, i1 nPu, j1 nPu, i1 On, j1 On, Rc...
  // Want i1 nPu near i Oc i1
];
console.log('9->10 direct', just(141, s[9]!, s[10]!));

// Try stepwise: first bubble i1 nPu left toward i
const n9 = [
  // swap On past Rc? First get i1 nPu left of Oc i0
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On,i \Oc i_0, i_1 \nPu, j \Oc j_0, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On, i_1 \nPu,i \Oc i_0, j \Oc j_0, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, i_1 \nPu, j \On,i \Oc i_0, j \Oc j_0, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i_1 \nPu, i \On, j \On,i \Oc i_0, j \Oc j_0, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, i_1 \nPu, j \Oc j_1, j \Ps j_1, i \On, j \On,i \Oc i_0, j \Oc j_0, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On,i \Oc i_0, j \Oc j_0, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
];
const a9 = walk('n9', s[9]!, n9);

console.log('\n=== 10->11 Ps bubble ===');
console.log('S10', ensure(s[10]!));
console.log('S11', ensure(s[11]!));
// S10: i Oc i1, i1 nPu, i Ps i1, j Oc j1, j1 nPu, j Ps j1, i On, i1 On, j On, j1 On, ...
// S11: i Oc i1, i1 nPu, j Oc j1, j1 nPu, i Ps i1, i On, i1 On, j Ps j1, j On, j1 On, ...
probe('10-11 one', s[10]!, s[11]!, [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, i \Ps i_1, j_1 \nPu, j \Ps j_1, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
]);

console.log('\n=== 11->12 On/Ps reorder ===');
console.log('S12', ensure(s[12]!));
// S11: ... i Ps i1, i On, i1 On, j Ps j1, j On, j1 On, ...
// S12: ... i On, i1 On, i Ps i1, j On, j1 On, j Ps j1, ...
probe('11-12', s[11]!, s[12]!, [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i \Ps i_1, i_1 \On, j \Ps j_1, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, i \Ps i_1, j \Ps j_1, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, i \Ps i_1, j \On, j \Ps j_1, j_1 \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
]);

console.log('\n=== 12->13 Ps intro for i0/j0 ===');
console.log('S13', ensure(s[13]!));
// Add i Ps i0, j Ps j0 via copy-identical
probe('12-13', s[12]!, s[13]!, [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, i \Ps i_1, j \On, j_1 \On, j \Ps j_1,i \Oc i_0, i \Ps i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
]);

console.log('\n=== 13->14 Ps bubble ===');
console.log('S14', ensure(s[14]!));
probe('13-14', s[13]!, s[14]!, [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, i \Ps i_1, j_1 \On, j \Ps j_1,i \Oc i_0, i \Ps i_0, j \Oc j_0, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, i \Ps i_1, j \Ps j_1,i \Oc i_0, i \Ps i_0, j \Oc j_0, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
]);

console.log('\n=== 14->15 Ps rewrite identical-70/75? ===');
console.log('S15', ensure(s[15]!));
// S14: i Ps i1, i Ps i0, j Ps j1, j Ps j0
// S15: i Ps i1, i1 Ps i0, j Ps j1, j1 Ps j0
probe('14-15', s[14]!, s[15]!, [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, i_1 \Ps i_0, j \Ps j_1, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
]);

console.log('\n=== 16->17 Ps dup ===');
console.log('S16', ensure(s[16]!));
console.log('S17', ensure(s[17]!));
// S16: ... i Ps i1, j Ps j1, i1 Ps i0, j1 Ps j0, Rc Rc, Pe...
// S17: ... same but duplicated i1 Ps i0, j1 Ps j0 before Pe
probe('16-17', s[16]!, s[17]!, [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, Rc(i_1; j_1), j_1 \Ps j_0, Rc(i_0; j_0), i_1 \Ps i_0, j_1 \Ps j_0,i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
]);

console.log('\n=== 17->18 Pe subst PsPe ===');
console.log('S18', ensure(s[18]!));
// S17: ... i1 Ps i0, j1 Ps j0, i0 Pe j0 ...
// S18: ... i1 Ps i0, j1 Ps j0, i1 Pe j1 ...
console.log('17->18', just(141, s[17]!, s[18]!));
probe('17-18 via nest?', s[17]!, s[18]!, []);

console.log('\n=== 18->19 discharge Ps copies ===');
console.log('S19', ensure(s[19]!));
// Drop the duplicated i1 Ps i0, j1 Ps j0 near Pe
probe('18-19', s[18]!, s[19]!, [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Ps i_1, j \Ps j_1,i \Oc i_0, j \Oc j_0, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
]);
