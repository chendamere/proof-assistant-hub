/**
 * Fix 18-19, 19-20, 21-28 adjacency.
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
      return null;
    }
    cur = next;
  }
  return cur;
}

console.log('=== 18->19: reorder then 73 ===');
const onePair = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
const dis = [
  // put i Ps next to i1 Ps
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, i_1 \Ps i_0, j \Ps j_1, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, i \Ps i_0, j \Ps j_1, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, i \Ps i_0, j \Ps j_1, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  // move i Ps i0 next to i Oc i0 (past nothing if we bubble i Ps i1 left first?)
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, i \Ps i_1, i \Ps i_0, j \Oc j_0, j \Ps j_1, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, i \Ps i_0, i \Ps i_1, j \Oc j_0, j \Ps j_1, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, i \Ps i_1, j \Oc j_0, j \Ps j_1, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  // drop j Ps j0 similarly
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, i \Ps i_1, j \Oc j_0, j \Ps j_0, j \Ps j_1, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, i \Ps i_1, j \Oc j_0, j \Ps j_1, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, i \Ps i_1,i \Oc i_0, j \Ps j_1, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, i \Ps i_1, j \Ps j_1,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
];
walk('dis', onePair, dis);

console.log('\n=== 19->20 finer Rc/Pe bubble ===');
const p1920 = [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Ps i_1, j \Ps j_1,i \Oc i_0, Rc(i_1; j_1), j \Oc j_0, Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Ps i_1, j \Ps j_1, Rc(i_1; j_1),i \Oc i_0, j \Oc j_0, Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Ps i_1, j \Ps j_1, Rc(i_1; j_1),i \Oc i_0, j \Oc j_0, i_1 \Pe j_1, Rc(i_0; j_0), i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Ps i_1, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1,i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
];
walk('p1920', s[19]!, p1920);

console.log('\n=== 21->22 Ps left past On/nPu ===');
const p2122 = [
  // from S21: ... i On, i1 On, j On, j1 On, i Ps i1, j Ps j1, Rc...
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, i \Ps i_1, j_1 \On, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, i \Ps i_1, j \On, j_1 \On, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i \Ps i_1, i_1 \On, j \On, j_1 \On, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, i \Ps i_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, i \Ps i_1, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  // similarly j Ps
  r`,i \Oc i_1, i \Ps i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j \Ps j_1, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \Ps j_1, j \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1,i_1 \nPu, j \Oc j_1, j \Ps j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
];
walk('p2122', s[21]!, p2122);

console.log('\n=== 22->23 nPu/On bubble ===');
const p2223 = [
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1,i_1 \nPu, j \Ps j_1,j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1,i_1 \nPu, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i_1 \nPu, i \On, j_1 \nPu, i_1 \On, j \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, i_1 \nPu, j \On, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On, i_1 \nPu, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On, i_1 \nPu, i_1 \On, j_1 \nPu, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
];
walk('p2223', s[22]!, p2223);

console.log('\n=== 23->24 regroup On then rc-5 reverse ===');
const p2324 = [
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On, i_1 \nPu, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On, i_1 \nPu, j_1 \nPu, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
];
walk('p2324', s[23]!, p2324);

console.log('\n=== 24->25 nPu left ===');
const p2425 = [
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i_1 \nPu, i \On, j_1 \nPu, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i_1 \nPu, j_1 \nPu, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, i_1 \nPu, j \Oc j_1, j \Ps j_1, j_1 \nPu, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
];
walk('p2425', s[24]!, p2425);

console.log('\n=== 26->27 copy-identical drop Ps ===');
console.log('direct', just(141, s[26]!, s[27]!));
const p2627 = [
  r`,i \Oc i_1, i \nPu, i \Ps i_1, j \Oc j_1, j \nPu, j \Ps j_1, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \nPu, j \Oc j_1, j \nPu, i \Ps i_1, j \Ps j_1, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \nPu, j \Oc j_1, j \nPu, i \On, j \On, i \Ps i_1, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
];
// Actually copy-identical needs Oc adjacent Ps: from S26 i Oc i1, i Ps i1 is adjacent!
console.log('S26 slice', ensure(s[26]!).slice(0, 80));
console.log('drop i Ps only', just(141,
  ensure(r`,i \Oc i_1,i \Ps i_1, i \nPu, j \Oc j_1, j \Ps j_1,j \nPu, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`),
  ensure(r`,i \Oc i_1, i \nPu, j \Oc j_1, j \Ps j_1,j \nPu, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`)
));
console.log('drop both', just(141,
  ensure(r`,i \Oc i_1,i \Ps i_1, i \nPu, j \Oc j_1, j \Ps j_1,j \nPu, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`),
  ensure(r`,i \Oc i_1, i \nPu, j \Oc j_1, j \nPu, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`)
));
walk('p2627', s[26]!, [
  r`,i \Oc i_1, i \nPu, j \Oc j_1, j \Ps j_1,j \nPu, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \nPu, j \Oc j_1, j \nPu, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
]);

console.log('\n=== 27->28 bubble ===');
const p2728 = [
  r`,i \Oc i_1, j \Oc j_1, i \nPu, j \nPu, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \nPu, j \nPu, Rc(i_1; j_1), i \On, j \On,i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), i \nPu, j \nPu, i \On, j \On,i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, Rc(i_1; j_1),i_1 \Pe j_1, i \nPu, j \nPu, i \On, j \On, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os, i \nPu, j \nPu, i \On, j \On,`,
];
// first step from S27: need to move j Oc past i nPu etc
walk('p2728', s[27]!, [
  r`,i \Oc i_1, i \nPu, j \Oc j_1, j \nPu, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  ...p2728,
]);
