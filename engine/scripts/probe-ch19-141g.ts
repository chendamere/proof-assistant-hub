/**
 * Finish remaining mid paths: 9-10, 10-11, 13-14, 16-19, plus late hops.
 */
import { stepsFor, just, ensure, checkPath, fingerprint } from './ch19-lab';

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
      return null;
    }
    cur = next;
  }
  return cur;
}

console.log('=== 9->10 fixed: move nPu one-at-a-time past Oc ===');
const p910 = [
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On,i \Oc i_0, i_1 \nPu, j \Oc j_0, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  // move i1 nPu past j Oc? first move j1 nPu next to i1, then both?
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On,i \Oc i_0, i_1 \nPu, j_1 \nPu, j \Oc j_0, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On, i_1 \nPu, j_1 \nPu,i \Oc i_0, j \Oc j_0, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, i_1 \nPu, j \On, j_1 \nPu,i \Oc i_0, j \Oc j_0, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i_1 \nPu, i \On, j_1 \nPu, j \On,i \Oc i_0, j \Oc j_0, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, i_1 \nPu, j \Oc j_1, j \Ps j_1, j_1 \nPu, i \On, j \On,i \Oc i_0, j \Oc j_0, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j_1 \nPu, j \Ps j_1, i \On, j \On,i \Oc i_0, j \Oc j_0, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  // On bubble
  r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j_1 \nPu, j \Ps j_1, i \On, j \On,i \Oc i_0, i_1 \On, j \Oc j_0, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j_1 \nPu, j \Ps j_1, i \On, j \On,i \Oc i_0, i_1 \On, j_1 \On, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j_1 \nPu, j \Ps j_1, i \On, j \On, i_1 \On, j_1 \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j_1 \nPu, j \Ps j_1, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
];
const a910 = walk('p910', s[9]!, p910);
console.log('~S10', a910 ? fingerprint(a910) === fingerprint(s[10]!) : false);

console.log('\n=== 10->11: Ps bubble + On regroup ===');
const p1011 = [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, i \Ps i_1, j_1 \nPu, j \Ps j_1, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \Ps i_1, j \Ps j_1, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  // now regroup On: S11 has i Ps i1, i On, i1 On, j Ps j1, j On, j1 On
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \Ps i_1, i \On, i_1 \On, j \Ps j_1, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
];
const a1011 = walk('p1011', s[10]!, p1011);
console.log('~S11', a1011 ? fingerprint(a1011) === fingerprint(s[11]!) : false, a1011 ? just(141, a1011, s[11]!) : null);

console.log('\n=== 13->14: Ps past Oc carefully ===');
const mid13 = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, i \Ps i_1, j \Ps j_1,i \Oc i_0, i \Ps i_0, j \Oc j_0, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
const p1314 = [
  // move i Ps i1 past i Oc i0 (identical-33)
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, i \Ps i_1,i \Oc i_0, j \Ps j_1, i \Ps i_0, j \Oc j_0, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  // move j Ps j1 past i Ps i0? regroup: get both Ps after both Oc
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, i \Ps i_1, j \Ps j_1, i \Ps i_0, j \Oc j_0, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, i \Ps i_1, j \Oc j_0, j \Ps j_1, i \Ps i_0, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i \Ps i_0, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  // reorder Ps to i Ps i1, i Ps i0, j Ps j1, j Ps j0
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, i \Ps i_0, j \Ps j_1, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
];
const a1314 = walk('p1314', mid13, p1314);
console.log('~S14', a1314 ? fingerprint(a1314) === fingerprint(s[14]!) : false);

console.log('\n=== 16->17 Ps dup + bubble past Rc ===');
// identical-70 duplicates i1 Ps i0; then need j1 Ps j0 dup; then bubble one pair past Rc to before Pe
const p1617 = [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  // bubble second Ps pair past Rc via rc-31
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), i_1 \Ps i_0, Rc(i_0; j_0), j_1 \Ps j_0, i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_1 \Ps i_0, j_1 \Ps j_0, i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
];
const a1617 = walk('p1617', s[16]!, p1617);
console.log('~S17', a1617 ? fingerprint(a1617) === fingerprint(s[17]!) : false);

console.log('\n=== 17->18 via identical-77 stepwise ===');
// i1 Ps i0, i0 Pe j0 → i1 Ps i0, i1 Pe j0
const peA = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_1 \Ps i_0, j_1 \Ps j_0, i_1 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('17->peA', just(141, s[17]!, peA));
// Now j1 Ps j0, i1 Pe j0 → i1 Pe j1. Need right-side subst.
// Flip j1 Ps j0 to j0 Ps j1?
const peB = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_1 \Ps i_0, j_0 \Ps j_1, i_1 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('peA->peB', just(141, peA, peB));
const peC = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_1 \Ps i_0, j_0 \Ps j_1, i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('peB->peC', just(141, peB, peC));
console.log('peA->18 direct variants');
// Try: j1 Ps j0 adjacent to Pe on right: reorder peA first
const peD = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_1 \Ps i_0, i_1 \Pe j_0, j_1 \Ps j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('peA->peD', just(141, peA, peD));
const peE = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_1 \Ps i_0, i_1 \Pe j_1, j_1 \Ps j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('peD->peE', just(141, peD, peE));
// Maybe theorem: i Pe j, k Ps j → i Pe k?
console.log('mini', just(141,
  ensure(r`,i_1 \Pe j_0, j_1 \Ps j_0,`),
  ensure(r`,i_1 \Pe j_1, j_1 \Ps j_0,`)
));
console.log('mini2', just(141,
  ensure(r`,j_1 \Ps j_0, i_1 \Pe j_0,`),
  ensure(r`,j_1 \Ps j_0, i_1 \Pe j_1,`)
));
console.log('mini3', just(141,
  ensure(r`,j_0 \Ps j_1, i_1 \Pe j_0,`),
  ensure(r`,j_0 \Ps j_1, i_1 \Pe j_1,`)
));
console.log('mini4', just(141,
  ensure(r`,i_1 \Pe j_0, j_0 \Ps j_1,`),
  ensure(r`,i_1 \Pe j_1, j_0 \Ps j_1,`)
));

console.log('\n=== 18->19 discharge Ps ===');
// Drop i1 Ps i0, j1 Ps j0 near Pe via identical-70 reverse, and bubble i Ps past Oc
const p1819 = [
  // drop one Ps pair (identical-70 reverse / 75?)
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  // bubble remaining i1 Ps i0 past Rc? or drop them too - S19 has no i1 Ps i0!
  // S19: i Ps i1, j Ps j1, i Oc i0, j Oc j0, Rc Rc, i1 Pe j1, Os...
  // So need to drop ALL i1 Ps i0 and j1 Ps j0 (both copies), and move i Ps / j Ps left of Oc
];
console.log('18 drop one pair', just(141, s[18]!, ensure(p1819[0]!)));
// Drop both pairs of Ps near Pe and the ones before Rc
const drop1 = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
const drop2 = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('18->drop1', just(141, s[18]!, drop1));
console.log('drop1->drop2', just(141, drop1, drop2));
console.log('drop2->19', just(141, drop2, s[19]!));
console.log('path1819', checkPath(141, [s[18]!, drop1, drop2, s[19]!], null, true));
// Maybe need intermediate bubble of Ps before drop
const drop0 = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('18->drop0 (merge Ps before Rc)', just(141, s[18]!, drop0));
