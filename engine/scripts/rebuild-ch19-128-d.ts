/**
 * Continue from partial2: Ps-discharge on ensure()-normalized forms, then push+fold.
 */
import fs from 'fs';
import { just, ensure, checkPath } from './ch19-lab';

const r = String.raw;
const path: string[] = JSON.parse(fs.readFileSync('engine/scripts/out/ch19-128-path-partial2.json', 'utf8'));
// Trim the identity no-ops: keep through checkpoint B (n=28)
while (path.length > 28) path.pop();
console.log('resume n=', path.length);
console.log('cur', path[path.length - 1]);

function add(expr: string, expect?: string) {
  const e = ensure(expr);
  if (ensure(path[path.length - 1]!) === e) {
    console.log(`skip identity (want ${expect})`);
    return;
  }
  const j = just(128, path[path.length - 1]!, e);
  const i = path.length - 1;
  console.log(`${i}->${path.length}: ${j ?? 'FAIL'} (want ${expect})`);
  if (!j) {
    console.log('  L', path[path.length - 1]);
    console.log('  R', e);
    throw new Error(`hop fail at ${i}`);
  }
  path.push(e);
}

let cur = path[path.length - 1]!;

// Normalized form has no spaces around commas inside mostly.
// L: ,i \Oc i_0,i \Oc i_1,j \Oc j_0,j \Oc j_1,i_0 \Ps i_1,j_0 \Ps j_1,Rc(i_0; j_0),Rc(i_1; j_1),\Bb{i_0 \Pe j_0}{,j_0 \Ps j_1,i_0 \Ps i_1,\Bb{i_1 \Pe j_1}{,...}{,...},}{,i_0 \Ps i_1,j_0 \Ps j_1,i_0 \Os,...,\Tc c_2,},

function hop(nextRaw: string, label: string) {
  const next = ensure(nextRaw);
  add(next, label);
  cur = path[path.length - 1]!;
}

// b1: move i0 Ps left past j Oc j1
hop(
  cur.replace('j \\Oc j_0,j \\Oc j_1,i_0 \\Ps i_1,j_0 \\Ps j_1,Rc', 'j \\Oc j_0,i_0 \\Ps i_1,j \\Oc j_1,j_0 \\Ps j_1,Rc'),
  'identical-33'
);
// b2: move i0 Ps left past j Oc j0
hop(
  cur.replace('j \\Oc j_0,i_0 \\Ps i_1,j \\Oc j_1,j_0 \\Ps j_1,Rc', 'i_0 \\Ps i_1,j \\Oc j_0,j \\Oc j_1,j_0 \\Ps j_1,Rc'),
  'identical-33'
);
// b3: drop i0 Ps adjacent to i Oc i1 (reverse icmicn)
hop(cur.replace('i \\Oc i_1,i_0 \\Ps i_1,j \\Oc j_0', 'i \\Oc i_1,j \\Oc j_0'), 'icmicn-drop');
// b4: drop j0 Ps before Rc
hop(cur.replace(',j_0 \\Ps j_1,Rc(i_0; j_0)', ',Rc(i_0; j_0)'), 'icmicn-drop');

// b5: swap Ps in false arm
hop(
  cur.replace('{,i_0 \\Ps i_1,j_0 \\Ps j_1,i_0 \\Os', '{,j_0 \\Ps j_1,i_0 \\Ps i_1,i_0 \\Os'),
  'identical-47'
);
// b6: pull j0 Ps out of true arm (and remove from false? apply did both)
hop(
  cur
    .replace(
      'Rc(i_1; j_1),\\Bb{i_0 \\Pe j_0}{,j_0 \\Ps j_1,i_0 \\Ps i_1,',
      'Rc(i_1; j_1),j_0 \\Ps j_1,\\Bb{i_0 \\Pe j_0}{,i_0 \\Ps i_1,'
    )
    .replace('{,j_0 \\Ps j_1,i_0 \\Ps i_1,i_0 \\Os', '{,i_0 \\Ps i_1,i_0 \\Os'),
  'derived'
);
// b7: pull i0 Ps out of true arm
hop(
  cur
    .replace(
      'j_0 \\Ps j_1,\\Bb{i_0 \\Pe j_0}{,i_0 \\Ps i_1,',
      'j_0 \\Ps j_1,i_0 \\Ps i_1,\\Bb{i_0 \\Pe j_0}{,'
    )
    .replace('{,i_0 \\Ps i_1,i_0 \\Os', '{,i_0 \\Os'),
  'derived'
);

// c1–c5: reorder Ps past Rc
hop(
  cur.replace(
    'Rc(i_0; j_0),Rc(i_1; j_1),j_0 \\Ps j_1,i_0 \\Ps i_1,\\Bb',
    'Rc(i_0; j_0),Rc(i_1; j_1),i_0 \\Ps i_1,j_0 \\Ps j_1,\\Bb'
  ),
  'identical-47'
);
hop(
  cur.replace(
    'Rc(i_0; j_0),Rc(i_1; j_1),i_0 \\Ps i_1,j_0 \\Ps j_1,\\Bb',
    'Rc(i_0; j_0),i_0 \\Ps i_1,Rc(i_1; j_1),j_0 \\Ps j_1,\\Bb'
  ),
  'rc-31'
);
hop(
  cur.replace(
    'Rc(i_0; j_0),i_0 \\Ps i_1,Rc(i_1; j_1),j_0 \\Ps j_1,\\Bb',
    'i_0 \\Ps i_1,Rc(i_0; j_0),Rc(i_1; j_1),j_0 \\Ps j_1,\\Bb'
  ),
  'rc-31'
);
hop(
  cur.replace(
    'i_0 \\Ps i_1,Rc(i_0; j_0),Rc(i_1; j_1),j_0 \\Ps j_1,\\Bb',
    'i_0 \\Ps i_1,Rc(i_0; j_0),j_0 \\Ps j_1,Rc(i_1; j_1),\\Bb'
  ),
  'rc-31'
);
hop(
  cur.replace(
    'i_0 \\Ps i_1,Rc(i_0; j_0),j_0 \\Ps j_1,Rc(i_1; j_1),\\Bb',
    'i_0 \\Ps i_1,j_0 \\Ps j_1,Rc(i_0; j_0),Rc(i_1; j_1),\\Bb'
  ),
  'rc-31'
);

// c6–c9: bubble and drop outer Ps
hop(
  cur.replace(
    'j \\Oc j_0,j \\Oc j_1,i_0 \\Ps i_1,j_0 \\Ps j_1,Rc',
    'j \\Oc j_0,i_0 \\Ps i_1,j \\Oc j_1,j_0 \\Ps j_1,Rc'
  ),
  'identical-33'
);
hop(
  cur.replace(
    'j \\Oc j_0,i_0 \\Ps i_1,j \\Oc j_1,j_0 \\Ps j_1,Rc',
    'i_0 \\Ps i_1,j \\Oc j_0,j \\Oc j_1,j_0 \\Ps j_1,Rc'
  ),
  'identical-33'
);
hop(cur.replace('i \\Oc i_1,i_0 \\Ps i_1,j \\Oc j_0', 'i \\Oc i_1,j \\Oc j_0'), 'icmicn-drop');
hop(cur.replace(',j_0 \\Ps j_1,Rc(i_0; j_0)', ',Rc(i_0; j_0)'), 'icmicn-drop');

console.log('--- post discharge n=', path.length);
console.log('cur', path[path.length - 1]);
console.log('has Ps?', /\\Ps/.test(path[path.length - 1]!));

fs.writeFileSync('engine/scripts/out/ch19-128-path-partial3.json', JSON.stringify(path));
console.log('wrote partial3');
