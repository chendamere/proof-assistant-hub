/**
 * Close last gaps and assemble full validated path for thm141.
 */
import { stepsFor, just, ensure, checkPath, fingerprint } from './ch19-lab';
import fs from 'fs';

const r = String.raw;
const s = stepsFor(141, 'flat');

function walk(label: string, start: string, steps: string[]): string | null {
  let cur = start;
  for (let i = 0; i < steps.length; i++) {
    const next = ensure(steps[i]!);
    const j = just(141, cur, next);
    if (!j) {
      console.log(`${label}${i} FAIL`, j);
      console.log('  want', ensure(next).slice(0, 180));
      console.log('  cur ', ensure(cur).slice(0, 180));
      return null;
    }
    console.log(`${label}${i}`, j);
    cur = next;
  }
  return cur;
}

console.log('=== 18->19 cont ===');
const after73 = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, i \Ps i_0, j \Ps j_1, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
const dis2 = [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, i \Ps i_1, j \Oc j_0, i \Ps i_0, j \Ps j_1, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, i \Ps i_1, i \Ps i_0, j \Oc j_0, j \Ps j_1, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, i \Ps i_0, i \Ps i_1, j \Oc j_0, j \Ps j_1, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, i \Ps i_1, j \Oc j_0, j \Ps j_1, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, i \Ps i_1, j \Oc j_0, j \Ps j_0, j \Ps j_1, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, i \Ps i_1, j \Oc j_0, j \Ps j_1, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, i \Ps i_1,i \Oc i_0, j \Ps j_1, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, i \Ps i_1, j \Ps j_1,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
];
walk('dis2', after73, dis2);

console.log('\n=== 19->20 Pe past Oc ===');
const mid1920 = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Ps i_1, j \Ps j_1, Rc(i_1; j_1),i \Oc i_0, j \Oc j_0, i_1 \Pe j_1, Rc(i_0; j_0), i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
const p1920 = [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Ps i_1, j \Ps j_1, Rc(i_1; j_1),i \Oc i_0, i_1 \Pe j_1, j \Oc j_0, Rc(i_0; j_0), i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Ps i_1, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1,i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
];
walk('p1920', mid1920, p1920);

console.log('\n=== 21->22 fix ===');
const mid2122 = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i \Ps i_1, i_1 \On, j \On, j_1 \On, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`
);
const p2122 = [
  r`,i \Oc i_1,i_1 \nPu, i \Ps i_1, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \Ps j_1, j \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1,i_1 \nPu, j \Oc j_1, j \Ps j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
];
// get to mid2122 from S21
const toMid = [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, i \Ps i_1, j_1 \On, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, i \Ps i_1, j \On, j_1 \On, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i \Ps i_1, i_1 \On, j \On, j_1 \On, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
];
const at = walk('toMid', s[21]!, toMid);
if (at) walk('p2122', at, p2122);

console.log('\n=== 22->23 fix ===');
const mid2223 = ensure(
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i_1 \nPu, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`
);
const p2223 = [
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i_1 \nPu, i \On, j_1 \nPu, i_1 \On, j \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, i_1 \nPu, j_1 \nPu, i_1 \On, j \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, i_1 \nPu, i_1 \On, j_1 \nPu, j \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, i_1 \nPu, i_1 \On, j \On, j_1 \nPu, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On, i_1 \nPu, i_1 \On, j_1 \nPu, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
];
walk('p2223', mid2223, p2223);

console.log('\n=== 24->25 fix ===');
const p2425 = [
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i_1 \nPu, j_1 \nPu, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, i_1 \nPu, j \Oc j_1, j \Ps j_1, j_1 \nPu, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
];
// first move both nPu left of On as a block
console.log('24->block', just(141, s[24]!, ensure(p2425[0]!)));
const p2425b = [
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i_1 \nPu, i \On, j_1 \nPu, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
];
console.log('24->alt', just(141, s[24]!, ensure(p2425b[0]!)));
// S24: i Oc i1, i Ps i1, j Oc j1, j Ps j1, i On, j On, i1 nPu, j1 nPu, Rc...
const p2425c = [
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, i_1 \nPu, j \On, j_1 \nPu, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i_1 \nPu, i \On, j_1 \nPu, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i_1 \nPu, j_1 \nPu, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, i_1 \nPu, j \Oc j_1, j \Ps j_1, j_1 \nPu, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
];
walk('p2425', s[24]!, p2425c);

console.log('\n=== 27->28 fix ===');
const p2728 = [
  r`,i \Oc i_1, j \Oc j_1, i \nPu, j \nPu, Rc(i_1; j_1), i \On, j \On,i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), i \nPu, j \nPu, i \On, j \On,i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, Rc(i_1; j_1),i_1 \Pe j_1, i \nPu, j \nPu, i \On, j \On, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os, i \nPu, j \nPu, i \On, j \On,`,
];
const start2728 = ensure(
  r`,i \Oc i_1, j \Oc j_1, i \nPu, j \nPu, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`
);
console.log('27->start', just(141, s[27]!, start2728));
walk('p2728', start2728, p2728);
