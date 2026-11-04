/**
 * Complete 3->4 Os/Rc path and 7->8 nPu path.
 */
import { stepsFor, just, ensure, checkPath, fingerprint } from './ch19-lab';
import fs from 'fs';

const r = String.raw;
const s = stepsFor(141, 'flat');
const S3 = s[3]!;
const S4 = s[4]!;
const S7 = s[7]!;
const S8 = s[8]!;

function walk(label: string, start: string, steps: string[]): string | null {
  let cur = start;
  const path = [cur];
  for (let i = 0; i < steps.length; i++) {
    const next = ensure(steps[i]!);
    const j = just(141, cur, next);
    console.log(`${label}${i}`, j ?? 'FAIL');
    if (!j) {
      console.log('  target', ensure(next).slice(0, 160));
      return null;
    }
    cur = next;
    path.push(cur);
  }
  console.log(`${label} done, len`, path.length);
  return cur;
}

console.log('=== 3->4: finish i1 Os then j1 Os then Rc ===');
// After walk8 from 141c, we have:
const afterI1 = ensure(
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os,`
);

// Full i1 walk from S3:
const i1steps = [
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i_1 \Os, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`,
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i \On, i_1 \Os, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`,
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i \On, j \On, i_1 \Os, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`,
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i \On, j \On, i \Oc i_0, i_1 \Os, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`,
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i \On, j \On, i \Oc i_0, j \Oc j_0, i_1 \Os, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`,
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_1 \Os, i_0 \Pe j_0, i_0 \Os, j_0 \Os,`,
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_1 \Os, i_0 \Os, j_0 \Os,`,
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, i_1 \Os, j_0 \Os,`,
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os,`,
];
const atI1 = walk('i1', S3, i1steps);
if (!atI1) process.exit(1);
console.log('atI1~afterI1', fingerprint(atI1) === fingerprint(afterI1));

// Now walk j1 Os to end (past On On Oc Oc Rc Pe i0Os j0Os) leaving i1 Os at end
const j1steps = [
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), i \On, j_1 \Os, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os,`,
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), i \On, j \On, j_1 \Os, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os,`,
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), i \On, j \On, i \Oc i_0, j_1 \Os, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os,`,
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), i \On, j \On, i \Oc i_0, j \Oc j_0, j_1 \Os, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os,`,
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), j_1 \Os, i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os,`,
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, j_1 \Os, i_0 \Os, j_0 \Os, i_1 \Os,`,
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_1 \Os, j_0 \Os, i_1 \Os,`,
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, j_1 \Os, i_1 \Os,`,
  // swap to i1 Os, j1 Os order as in S4
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
];
const atJ1 = walk('j1', atI1, j1steps);
if (!atJ1) {
  // try alternate: keep j1 Os walking without final swap first
  console.log('retry without early steps...');
}

// After both Os at end: Rc still early. Bubble Rc past On On Oc Oc
const rcBase = ensure(
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('\nrcBase from atJ1?', atJ1 ? fingerprint(atJ1) === fingerprint(rcBase) : 'no atJ1');
console.log('atJ1->rcBase', atJ1 ? just(141, atJ1, rcBase) : null);

const rcSteps = [
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, i \On, Rc(i_1; j_1), j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, i \On, j \On, Rc(i_1; j_1), i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, i \On, j \On, i \Oc i_0, Rc(i_1; j_1), j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
];
if (atJ1) {
  const startRc = fingerprint(atJ1) === fingerprint(rcBase) ? atJ1 : just(141, atJ1, rcBase) ? rcBase : null;
  if (startRc) {
    const atRc = walk('rc', startRc, rcSteps);
    if (atRc) {
      console.log('atRc~S4', fingerprint(atRc) === fingerprint(S4), just(141, atRc, S4));
      console.log('FULL 3->4', checkPath(141, [S3, ...i1steps.map(ensure), ...j1steps.map(ensure)].filter((x,i,a)=>true), null, false));
    }
  } else {
    console.log('cannot reach rcBase from atJ1');
    console.log('atJ1', ensure(atJ1));
  }
}

console.log('\n=== 7->8 continue j1 nPu walk ===');
// From nwalk6 success state:
const midN = ensure(
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, j_1 \nPu, i \On, j \On,i \Oc i_0, j \Oc j_0, i_1 \nPu, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
// Rebuild full path to midN
const nPath = [
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, i_1 \nPu, j \Ps j_1, j_1 \nPu, i \On, j \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i_1 \nPu, j_1 \nPu, i \On, j \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, j_1 \nPu, i_1 \nPu, i \On, j \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, j_1 \nPu, i \On, i_1 \nPu, j \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, j_1 \nPu, i \On, j \On, i_1 \nPu,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, j_1 \nPu, i \On, j \On,i \Oc i_0, i_1 \nPu, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, j_1 \nPu, i \On, j \On,i \Oc i_0, j \Oc j_0, i_1 \nPu, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
];
const atN = walk('n', S7, nPath);
if (!atN) process.exit(1);

// Walk j1 nPu to sit next to i1 nPu before Rc
const jnSteps = [
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j_1 \nPu, j \On,i \Oc i_0, j \Oc j_0, i_1 \nPu, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On, j_1 \nPu,i \Oc i_0, j \Oc j_0, i_1 \nPu, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On,i \Oc i_0, j_1 \nPu, j \Oc j_0, i_1 \nPu, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On,i \Oc i_0, j \Oc j_0, j_1 \nPu, i_1 \nPu, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  // swap to i1 nPu, j1 nPu
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On,i \Oc i_0, j \Oc j_0, i_1 \nPu, j_1 \nPu, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
];
const atN2 = walk('jn', atN, jnSteps);
if (atN2) {
  console.log('atN2~S8', fingerprint(atN2) === fingerprint(S8), just(141, atN2, S8));
}

// Also try: from midN, move i1 nPu past Rc? No - S8 wants both before Rc.
// Or bubble both together via null-45
console.log('midN->S8', just(141, midN, S8));
const both = ensure(
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On,i \Oc i_0, j \Oc j_0, i_1 \nPu, j_1 \nPu, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('midN->both', just(141, midN, both));
