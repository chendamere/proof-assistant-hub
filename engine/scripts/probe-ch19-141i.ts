/**
 * Close remaining gaps: 9-10, 13-14, 16-19 Pe right-subst, late hops.
 */
import { stepsFor, just, ensure, checkPath, fingerprint } from './ch19-lab';
import { theorems } from '../../src/data/theorems';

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
      return null;
    }
    cur = next;
  }
  return cur;
}

console.log('identical-75', theorems.find((t) => t.id.includes('identical-node-comparison-75')));
console.log('Pe symmetry candidates:');
for (const t of theorems) {
  if (/\\Pe/.test(t.leftSide) && /\\Pe/.test(t.rightSide) && t.leftSide.length < 40) {
    if (/jie|iej|symmetric|swap/.test(t.id) || t.leftSide.replace(/i/g,'X').replace(/j/g,'i').replace(/X/g,'j') === t.rightSide) {
      console.log(t.id, t.leftSide, '->', t.rightSide);
    }
  }
}

console.log('\n=== 9->10 fix Ps/nPu ===');
const p910 = [
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On,i \Oc i_0, i_1 \nPu, j \Oc j_0, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On, i_1 \nPu,i \Oc i_0, j \Oc j_0, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, i_1 \nPu, j \On,i \Oc i_0, j \Oc j_0, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i_1 \nPu, i \On, j \On,i \Oc i_0, j \Oc j_0, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  // swap nPu past j Ps
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, i_1 \nPu, j \Ps j_1, i \On, j \On,i \Oc i_0, j \Oc j_0, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1, i_1 \nPu, j \Oc j_1, j \Ps j_1, i \On, j \On,i \Oc i_0, j \Oc j_0, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On,i \Oc i_0, j \Oc j_0, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  // j1 nPu walk
  r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On,i \Oc i_0, j_1 \nPu, j \Oc j_0, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On, j_1 \nPu,i \Oc i_0, j \Oc j_0, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j_1 \nPu, j \On,i \Oc i_0, j \Oc j_0, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j \Ps j_1, j_1 \nPu, i \On, j \On,i \Oc i_0, j \Oc j_0, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j_1 \nPu, j \Ps j_1, i \On, j \On,i \Oc i_0, j \Oc j_0, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  // On walk i1 then j1
  r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j_1 \nPu, j \Ps j_1, i \On, j \On,i \Oc i_0, i_1 \On, j \Oc j_0, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j_1 \nPu, j \Ps j_1, i \On, j \On, i_1 \On,i \Oc i_0, j \Oc j_0, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j_1 \nPu, j \Ps j_1, i \On, i_1 \On, j \On,i \Oc i_0, j \Oc j_0, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j_1 \nPu, j \Ps j_1, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
];
// For On last step - j1 On may need more steps past Oc. Let's see.
let a = walk('p910', s[9]!, p910);
console.log('~S10', a ? fingerprint(a) === fingerprint(s[10]!) : false, a ? just(141, a, s[10]!) : null);

console.log('\n=== 13->14 Ps past j Oc ===');
const mid = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, i \Ps i_1, i \Ps i_0, j \Oc j_0, j \Ps j_1, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
const p1314 = [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, i \Ps i_1, j \Oc j_0, i \Ps i_0, j \Ps j_1, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, i \Ps i_0, j \Ps j_1, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
];
walk('p1314', mid, p1314);

console.log('\n=== 16->17 finish bubble past Rc ===');
const d3 = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
const p1617 = [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), i_1 \Ps i_0, Rc(i_0; j_0), j_1 \Ps j_0, i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_1 \Ps i_0, j_1 \Ps j_0, i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
];
// first rebuild to d3
const toD3 = [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, i_1 \Ps i_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, j_1 \Ps j_0, i_1 \Ps i_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
];
const atD3 = walk('toD3', s[16]!, toD3);
if (atD3) {
  const at17 = walk('p1617', atD3, p1617);
  console.log('~S17', at17 ? fingerprint(at17) === fingerprint(s[17]!) : false);
}

console.log('\n=== 17->18 Pe flip + 77 + flip ===');
const a0 = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), j_1 \Ps j_0, i_1 \Ps i_0, i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
const a1 = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), j_1 \Ps j_0, i_1 \Ps i_0, i_1 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
// Flip Pe: i1 Pe j0 → j0 Pe i1
const a2 = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), j_1 \Ps j_0, i_1 \Ps i_0, j_0 \Pe i_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('a1->a2 Pe flip', just(141, a1, a2));
// Move j1 Ps next to j0 Pe
const a3 = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_1 \Ps i_0, j_1 \Ps j_0, j_0 \Pe i_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('a2->a3', just(141, a2, a3));
const a4 = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_1 \Ps i_0, j_1 \Ps j_0, j_1 \Pe i_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('a3->a4 77', just(141, a3, a4));
const a5 = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_1 \Ps i_0, j_1 \Ps j_0, i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('a4->a5 flip back', just(141, a4, a5));
console.log('a5~S18', fingerprint(a5) === fingerprint(s[18]!));
console.log('path1718', checkPath(141, [s[17]!, a0, a1, a2, a3, a4, a5], null, true));

console.log('\n=== 18->19 drop via identical-70 reverse ===');
console.log('mini drop', just(141, ensure(r`,i_1 \Ps i_0, i_1 \Ps i_0,`), ensure(r`,i_1 \Ps i_0,`)));
const m0 = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
const m1 = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('m0->m1', just(141, m0, m1));
const m2 = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('m0->m2', just(141, m0, m2));
console.log('m1->m2', just(141, m1, m2));
// Drop both pairs entirely - identical-70 reverse twice on each?
const m3 = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('m2->m3', just(141, m2, m3));
// Maybe discharge uses copy-identical reverse / icmicn reverse - need Oc adjacent?
// S19 moves i Ps left of Oc - so from m3 bubble Ps left then we're at S19?
console.log('m3->19', just(141, m3, s[19]!));
const m4 = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, i \Ps i_1, j \Ps j_1,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
console.log('m3->m4', just(141, m3, m4));
console.log('m4~S19', fingerprint(m4) === fingerprint(s[19]!));
