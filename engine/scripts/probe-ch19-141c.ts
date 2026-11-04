/**
 * Dig into 3->4 Os/Rc bubble and 7->8 nPu bubble.
 */
import { stepsFor, just, ensure, checkPath, fingerprint } from './ch19-lab';

const r = String.raw;
const s = stepsFor(141, 'flat');

const S3 = s[3]!;
const S4 = s[4]!;

// From S3: Rc then Os then On On Oc Oc Rc Pe Os Os
// Goal S4: On On Oc Oc Rc Rc Pe Os Os Os Os  (i1/j1 Os at end)

console.log('=== try Os bubble from S3 one-at-a-time ===');
// Move i1 Os past j1 Os? already adjacent. Move both Os past On one by one via swap-release-branch?
const a1 = ensure(
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i_1 \Os, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`
);
console.log('S3->a1', just(141, S3, a1));

// Use rc-20 to get Os before Rc, then bubble Os
const f2 = ensure(
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, i_1 \Os, j_1 \Os, Rc(i_1; j_1), i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`
);
const f1 = ensure(
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, i_1 \Os, Rc(i_1; j_1), j_1 \Os, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`
);
console.log('S3->f1->f2', checkPath(141, [S3, f1, f2], null, true));

// From f2 bubble Os past Rc (backwards to S3 style) OR past On forward
const b1 = ensure(
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, i_1 \Os, Rc(i_1; j_1), j_1 \Os, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`
); // = f1
const b2 = ensure(
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, i_1 \Os, j_1 \Os, i \On, Rc(i_1; j_1), j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`
);
const b3 = ensure(
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, i_1 \Os, j_1 \Os, i \On, j \On, Rc(i_1; j_1), i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`
);
console.log('f2->b2', just(141, f2, b2));
console.log('f2->b3', just(141, f2, b3));

// Maybe Rc can move past On via rc-16 / swap?
const c1 = ensure(
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, i_1 \Os, j_1 \Os, i \On, Rc(i_1; j_1), j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`
);
console.log('f2->c1', just(141, f2, c1));

// Try: first move Os all the way to end WHILE Rc stays after Oc j1
// S3: ... Rc, i1 Os, j1 Os, i On, j On, i Oc i0, j Oc j0, Rc0, i0 Pe j0, i0 Os, j0 Os
const o1 = ensure(
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i \On, i_1 \Os, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`
);
const o2 = ensure(
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i \On, j \On, i_1 \Os, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`
);
const o3 = ensure(
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), i \On, j_1 \Os, j \On, i_1 \Os, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`
);
// Move i1 Os past j1 Os first then past On using theorems-of-operators?
console.log('S3->o1', just(141, S3, o1)); // swap Os order and jump?

// Check swap-release-branch and related for Os past On
// Look at what rules fire for similar transitions in #128

// Approach: move Rc past Os (rc-20 twice to f2), then use swap-copy to regroup Oc/Rc,
// then move Os to end via factoring?

// Try moving BOTH Os past everything as a block using multiple small swaps
function step(label: string, a: string, b: string) {
  const j = just(141, a, b);
  console.log(label, j ?? 'FAIL');
  return j;
}

console.log('\n=== Os walk from S3 to end ===');
// Walk i1 Os rightward one token at a time
let cur = S3;
const targets = [
  // after moving i1 Os past j1 Os
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i_1 \Os, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`,
  // i1 Os past i On
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i \On, i_1 \Os, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`,
  // i1 Os past j On
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i \On, j \On, i_1 \Os, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`,
  // i1 Os past i Oc i0
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i \On, j \On, i \Oc i_0, i_1 \Os, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`,
  // i1 Os past j Oc j0
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i \On, j \On, i \Oc i_0, j \Oc j_0, i_1 \Os, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`,
  // i1 Os past Rc0
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_1 \Os, i_0 \Pe j_0, i_0 \Os, j_0 \Os,`,
  // i1 Os past Pe
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_1 \Os, i_0 \Os, j_0 \Os,`,
  // i1 Os past i0 Os
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, i_1 \Os, j_0 \Os,`,
  // i1 Os past j0 Os
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os,`,
];

cur = S3;
for (let i = 0; i < targets.length; i++) {
  const next = ensure(targets[i]!);
  const j = just(141, cur, next);
  console.log(`walk${i}`, j ?? 'FAIL', fingerprint(cur).slice(0, 60));
  if (!j) {
    // try from previous successful? break and report
    console.log(' stalled at', ensure(next).slice(0, 120));
    break;
  }
  cur = next;
}

console.log('\n=== try rc-16 style: Oc Oc Rc from Oc Rc Oc ===');
// From S3 maybe regroup differently first
// Alternative goal intermediate: i Oc i1, j Oc j1, i On, j On, i Oc i0, j Oc j0, Rc(i1), Rc(i0), ... with Os still after Rc(i1)
const g1 = ensure(
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), i \On, j \On, i_1 \Os, j_1 \Os, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`
);
const g2 = ensure(
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, i \On, j \On, Rc(i_1; j_1), i_1 \Os, j_1 \Os, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`
);
const g3 = ensure(
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), i_1 \Os, j_1 \Os, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`
);
console.log('S3->g1', just(141, S3, g1));
console.log('S3->g2', just(141, S3, g2));
console.log('path g', checkPath(141, [S3, g1, g2, g3, S4], null, true));

// Check theorems that move Os past On - dump rule ids from known working transitions in 128
console.log('\n=== 7->8 nPu bubble finer ===');
const S7 = s[7]!;
const S8 = s[8]!;
console.log('S7', ensure(S7));
console.log('S8', ensure(S8));
// S7: i Oc i1, i Ps i1, i1 nPu, j Oc j1, j Ps j1, j1 nPu, i On, j On, i Oc i0, j Oc j0, Rc Rc, Pe, Os Os
// S8: i Oc i1, i Ps i1, j Oc j1, j Ps j1, i On, j On, i Oc i0, j Oc j0, i1 nPu, j1 nPu, Rc Rc, Pe, Os Os
const n1 = ensure(
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i_1 \nPu, j_1 \nPu, i \On, j \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
const n2 = ensure(
  r`,i \Oc i_1, i \Ps i_1, i_1 \nPu, j \Oc j_1, j \Ps j_1, i \On, j_1 \nPu, j \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
const n3 = ensure(
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, i_1 \nPu, j \Ps j_1, j_1 \nPu, i \On, j \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('7->n1', just(141, S7, n1));
console.log('7->n3', just(141, S7, n3));
console.log('n1->8', just(141, n1, S8));

// Walk i1 nPu rightward
const nWalk = [
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, i_1 \nPu, j \Ps j_1, j_1 \nPu, i \On, j \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i_1 \nPu, j_1 \nPu, i \On, j \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, j_1 \nPu, i_1 \nPu, i \On, j \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, j_1 \nPu, i \On, i_1 \nPu, j \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, j_1 \nPu, i \On, j \On, i_1 \nPu,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, j_1 \nPu, i \On, j \On,i \Oc i_0, i_1 \nPu, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, j_1 \nPu, i \On, j \On,i \Oc i_0, j \Oc j_0, i_1 \nPu, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On,i \Oc i_0, j \Oc j_0, j_1 \nPu, i_1 \nPu, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On,i \Oc i_0, j \Oc j_0, i_1 \nPu, j_1 \nPu, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
];
cur = S7;
for (let i = 0; i < nWalk.length; i++) {
  const next = ensure(nWalk[i]!);
  const j = just(141, cur, next);
  console.log(`nwalk${i}`, j ?? 'FAIL');
  if (!j) {
    console.log(' stalled', ensure(next).slice(0, 140));
    // try jumping to S8 from cur
    console.log(' cur->S8', just(141, cur, S8));
    break;
  }
  cur = next;
}
if (fingerprint(cur) === fingerprint(S8) || just(141, cur, S8)) {
  console.log('reached near S8', just(141, cur, S8), fingerprint(cur) === fingerprint(S8));
}
