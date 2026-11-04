/**
 * Dig 9-10, 10-11, 13-14, 16-19.
 */
import { stepsFor, just, ensure, checkPath, fingerprint } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const r = String.raw;
const s = stepsFor(141, 'flat');

function walk(label: string, start: string, steps: string[]): string | null {
  let cur = start;
  for (let i = 0; i < steps.length; i++) {
    const next = ensure(steps[i]!);
    const j = just(141, cur, next);
    console.log(`${label}${i}`, j ?? 'FAIL');
    if (!j) {
      console.log('  want', ensure(next).slice(0, 180));
      console.log('  have', ensure(cur).slice(0, 180));
      return null;
    }
    cur = next;
  }
  console.log(label, 'OK ->', fingerprint(cur) === fingerprint(steps.length ? ensure(steps[steps.length - 1]!) : start));
  return cur;
}

console.log('=== 9->10: nPu past Ps via identical, and On bubble ===');
// After n93 we have:
// i Oc i1, i Ps i1, i1 nPu?, wait n93 was:
// i Oc i1, i Ps i1, j Oc j1, j Ps j1, i1 nPu, i On, j On, i Oc i0, j Oc j0, j1 nPu, i1 On, j1 On, Rc...
// Failed moving i1 nPu past i Ps - need identical-81 style or swap Ps first

// Try: move Ps past things first, OR use identical to transfer nPu across Ps
const a = [
  // from S9 bubble i1 On left similarly with nPu
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On,i \Oc i_0, i_1 \nPu, j \Oc j_0, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On, i_1 \nPu,i \Oc i_0, j_1 \nPu, j \Oc j_0, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
];
// Better approach matching S10 structure more carefully.
// S10 has: i Oc i1, i1 nPu, i Ps i1, j Oc j1, j1 nPu, j Ps j1, i On, i1 On, j On, j1 On, i Oc i0, j Oc j0, Rc...
// So both nPu and On for i1/j1 move left; On ends up after i On / j On.

// Transfer nPu across Ps: i Ps i1, i1 nPu ↔ i Ps i1, i nPu then? No S10 has i1 nPu before Ps.
// i Ps i1 + i1 nPu → i1 nPu + i Ps i1 via identical-55?
console.log('test Ps/nPu swap', just(141,
  ensure(r`,i \Oc i_1, i \Ps i_1, i_1 \nPu, j \Oc j_1,`),
  ensure(r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1,`)
));

const path910 = [
  // move both nPu left of Oc pair
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On,i \Oc i_0, i_1 \nPu, j \Oc j_0, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On, i_1 \nPu, j_1 \nPu,i \Oc i_0, j \Oc j_0, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, i_1 \nPu, j \On, j_1 \nPu,i \Oc i_0, j \Oc j_0, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i_1 \nPu, i \On, j_1 \nPu, j \On,i \Oc i_0, j \Oc j_0, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, i_1 \nPu, j \Oc j_1, j \Ps j_1, j_1 \nPu, i \On, j \On,i \Oc i_0, j \Oc j_0, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  // swap nPu past Ps
  r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j_1 \nPu, j \Ps j_1, i \On, j \On,i \Oc i_0, j \Oc j_0, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  // bubble On left similarly
  r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j_1 \nPu, j \Ps j_1, i \On, j \On,i \Oc i_0, i_1 \On, j \Oc j_0, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j_1 \nPu, j \Ps j_1, i \On, j \On, i_1 \On, j_1 \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j_1 \nPu, j \Ps j_1, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
];
walk('p910', s[9]!, path910);
console.log('last~S10?', just(141, ensure(path910[path910.length-1]!), s[10]!), fingerprint(ensure(path910[path910.length-1]!))===fingerprint(s[10]!));

console.log('\n=== 10->11 continue ===');
const m10 = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, i \Ps i_1, j_1 \nPu, j \Ps j_1, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('10->m10', just(141, s[10]!, m10));
const m10b = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \Ps i_1, j \Ps j_1, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('m10->m10b', just(141, m10, m10b));
console.log('m10b->11', just(141, m10b, s[11]!));
console.log('path1011', checkPath(141, [s[10]!, m10, m10b, s[11]!], null, true));

// maybe need: after m10, move j1 nPu past j Ps? No S11 has j1 nPu before j Ps... 
// S11: i Oc i1, i1 nPu, j Oc j1, j1 nPu, i Ps i1, i On, i1 On, j Ps j1, j On, j1 On
const m10c = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \Ps i_1, i \On, i_1 \On, j \Ps j_1, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('m10->m10c', just(141, m10, m10c));
console.log('alt', checkPath(141, [s[10]!, m10, m10c], null, true));
console.log('m10c~S11', fingerprint(m10c)===fingerprint(s[11]!));

console.log('\n=== 13->14 Ps past On/Oc ===');
// After first two mids from 141e:
const mid13 = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, i \Ps i_1, j \Ps j_1,i \Oc i_0, i \Ps i_0, j \Oc j_0, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('path to mid13', checkPath(141, [
  s[13]!,
  ensure(r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, i \Ps i_1, j_1 \On, j \Ps j_1,i \Oc i_0, i \Ps i_0, j \Oc j_0, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`),
  mid13,
], null, true));
// Now bubble Ps past Oc: need identical-33
const m14 = [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, i \Ps i_1,i \Oc i_0, j \Ps j_1, i \Ps i_0, j \Oc j_0, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, i \Ps i_1, j \Oc j_0, j \Ps j_1, i \Ps i_0, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, i \Ps i_0, j \Ps j_1, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
];
walk('p1314', mid13, m14);
console.log('~S14', fingerprint(ensure(m14[2]!))===fingerprint(s[14]!));

console.log('\n=== 16->17 Ps dup via create ===');
// Need to duplicate i1 Ps i0 near Pe. Use copy-identical / icmicn?
// S16 has i1 Ps i0 once before Rc. S17 has it again before Pe.
const d1 = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('16->d1', just(141, s[16]!, d1));
const d2 = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('16->d2', just(141, s[16]!, d2));
// Look at #128: they did create Ps next to Oc then bubble. 
// icmicn: i Oc m, i Ps m create?
const d3 = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), i_1 \Ps i_0, Rc(i_0; j_0), j_1 \Ps j_0, i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('16->d3', just(141, s[16]!, d3));

// Try rc-31: Ps past Rc
const d4 = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, Rc(i_1; j_1), j_1 \Ps j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('16->d4', just(141, s[16]!, d4));
// Create dup of Ps via swap-theorems icmicn at i1 Oc? But i1 doesn't have Oc of i0.
// identical create: i1 Ps i0 → i1 Ps i0, i1 Ps i0?
console.log('dup test', just(141,
  ensure(r`,i_1 \Ps i_0, Rc(i_1; j_1),`),
  ensure(r`,i_1 \Ps i_0, i_1 \Ps i_0, Rc(i_1; j_1),`)
));

console.log('\n=== 17->18 PsPe ===');
console.log('derived?', matchesDerivedBbTransition(ensure(s[17]!), ensure(s[18]!)));
console.log('17->18', just(141, s[17]!, s[18]!));
// Try via Bb nesting? Or stepwise j then i
const pe1 = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_1 \Ps i_0, j_1 \Ps j_0, i_0 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
const pe2 = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_1 \Ps i_0, j_1 \Ps j_0, i_1 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('17->pe1', just(141, s[17]!, pe1));
console.log('17->pe2', just(141, s[17]!, pe2));
console.log('pe1->18', just(141, pe1, s[18]!));
console.log('pe2->18', just(141, pe2, s[18]!));
console.log('path pe', checkPath(141, [s[17]!, pe1, s[18]!], null, true));
console.log('path pe2', checkPath(141, [s[17]!, pe2, pe1, s[18]!], null, true));
