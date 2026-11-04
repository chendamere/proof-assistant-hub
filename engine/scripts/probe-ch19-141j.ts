/**
 * Finish 9-10 On, 16-19 discharge, and probe 19-28.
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
      console.log('  want', ensure(next).slice(0, 200));
      console.log('  cur ', ensure(cur).slice(0, 200));
      return null;
    }
    cur = next;
  }
  return cur;
}

console.log('=== 9->10 complete On walk ===');
// After successful steps through p91014 from 141i, cur should be:
const midOn = ensure(
  r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j_1 \nPu, j \Ps j_1, i \On, i_1 \On, j \On,i \Oc i_0, j \Oc j_0, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
// Rebuild prefix quickly
const prefix = [
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On,i \Oc i_0, i_1 \nPu, j \Oc j_0, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On, i_1 \nPu,i \Oc i_0, j \Oc j_0, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, i_1 \nPu, j \On,i \Oc i_0, j \Oc j_0, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i_1 \nPu, i \On, j \On,i \Oc i_0, j \Oc j_0, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, i_1 \nPu, j \Ps j_1, i \On, j \On,i \Oc i_0, j \Oc j_0, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, i_1 \nPu, j \Oc j_1, j \Ps j_1, i \On, j \On,i \Oc i_0, j \Oc j_0, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On,i \Oc i_0, j \Oc j_0, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On,i \Oc i_0, j_1 \nPu, j \Oc j_0, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On, j_1 \nPu,i \Oc i_0, j \Oc j_0, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j_1 \nPu, j \On,i \Oc i_0, j \Oc j_0, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j \Ps j_1, j_1 \nPu, i \On, j \On,i \Oc i_0, j \Oc j_0, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j_1 \nPu, j \Ps j_1, i \On, j \On,i \Oc i_0, j \Oc j_0, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j_1 \nPu, j \Ps j_1, i \On, j \On,i \Oc i_0, i_1 \On, j \Oc j_0, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j_1 \nPu, j \Ps j_1, i \On, j \On, i_1 \On,i \Oc i_0, j \Oc j_0, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j_1 \nPu, j \Ps j_1, i \On, i_1 \On, j \On,i \Oc i_0, j \Oc j_0, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
];
const at = walk('pre', s[9]!, prefix);
console.log('at~midOn', at ? fingerprint(at) === fingerprint(midOn) : false);
const onRest = [
  r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j_1 \nPu, j \Ps j_1, i \On, i_1 \On, j \On,i \Oc i_0, j_1 \On, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j_1 \nPu, j \Ps j_1, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
];
if (at) {
  const a910 = walk('on', at, onRest);
  console.log('~S10', a910 ? fingerprint(a910) === fingerprint(s[10]!) : false);
}

console.log('\n=== 16->17 bubble Ps one-at-a-time past Rc ===');
const d3 = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
const bub = [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, j_1 \Ps j_0, i_1 \Ps i_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, j_1 \Ps j_0, Rc(i_1; j_1), i_1 \Ps i_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), j_1 \Ps j_0, i_1 \Ps i_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), j_1 \Ps j_0, i_1 \Ps i_0, i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_1 \Ps i_0, j_1 \Ps j_0, i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
];
walk('bub', d3, bub);

console.log('\n=== 18->19 discharge ===');
const m0 = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('18->m0', just(141, s[18]!, m0));
const drop = [
  // regroup to i1 Ps i0, i1 Ps i0, j1 Ps j0, j1 Ps j0
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, i_1 \Ps i_0, j_1 \Ps j_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  // drop remaining i1 and j1 Ps entirely - need another regroup+drop
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
];
// Actually after one drop of each we still have one i1 Ps and one j1 Ps. Need to drop those too - but identical-70 needs a pair. So we can't drop the last one with 70.
// Looking at S19 - it has NO i1 Ps i0. So how to discharge the last Ps?
// Option: use copy-identical reverse - but that needs Oc. Or rc discharge?
// From #128: they discharge by bubbling Ps into Bb then dropping. Here maybe create Oc context?
// Wait - S18 has TWO copies of i1 Ps i0 (one before Rc, one after). S19 has zero.
// So we need to drop BOTH copies. identical-70 reverse drops a duplicate pair down to one - we need to first bring both copies together, then... still leaves one.
// Unless we use a different discharge: icmicn reverse requires i Oc i0, i0 Ps? copy-identical is i Oc j ↔ i Oc j, i Ps j.
// We have i Oc i0 and i Ps i0! So copy-identical reverse: i Oc i0, i Ps i0 → i Oc i0 drops i Ps i0!
console.log('copy-id reverse?', just(141,
  ensure(r`,i \Oc i_0, i \Ps i_0,`),
  ensure(r`,i \Oc i_0,`)
));
// But we have i1 Ps i0, not i Ps i0. And i Oc i1 with i Ps i1.
// For i1 Ps i0: need i1 Oc i0? We don't have that.
// identical-75 introduces Pe: i Ps j → i Ps j, i Pe j - not drop.
// Maybe fold Ps via chain to something droppable?

// Look at S18 vs S19 more carefully again:
// S18: ... i Oc i0, j Oc j0, i Ps i1, j Ps j1, i1 Ps i0, j1 Ps j0, Rc, Rc, i1 Ps i0, j1 Ps j0, i1 Pe j1, Os...
// S19: ... i Ps i1, j Ps j1, i Oc i0, j Oc j0, Rc, Rc, i1 Pe j1, Os...  (no i1 Ps i0!)
// So drops both i1 Ps i0 pairs AND moves i/j Ps left of Oc.

// Approach from #128 Ps discharge: duplicate then cancel via 70? That doesn't eliminate.
// Actually 70 is bidirectional: one ↔ two. So two → one, but not one → zero.

// Perhaps: use thm that i1 Ps i0, i1 Pe j1 somehow absorbs?
// Or: convert i1 Ps i0 to something else via 75 then drop Pe?

// Check rc-51 more carefully - maybe it can absorb
console.log('rc-51 L/R check - try drop via moving Ps into create-copy cancel');

// Alternative: from m0 (both pairs before Rc), drop via 70 to one pair, then use Oc i0 with rewritten Ps?
// i Ps i1, i1 Ps i0 → i Ps i0 via identical-73, then copy-identical reverse with i Oc i0!
const idea = [
  // start from m0
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, i_1 \Ps i_0, j_1 \Ps j_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  // identical-73: i Ps i1, i1 Ps i0 → i Ps i1, i Ps i0
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, i \Ps i_0, j \Ps j_1, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, i \Ps i_0, j \Ps j_1, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  // copy-identical reverse drops i Ps i0 next to i Oc i0
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, i \Ps i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
];
walk('idea', m0, idea);

console.log('\n=== late hops 19-28 ===');
for (let i = 19; i < 29; i++) {
  console.log(`\nS${i}`, ensure(s[i]!).slice(0, 160));
  if (i < 28) console.log(`${i}->${i + 1}`, just(141, s[i]!, s[i + 1]!) ?? 'FAIL');
}
