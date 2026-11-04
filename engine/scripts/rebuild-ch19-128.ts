/**
 * Reconstruct full mid-path for thm128 and replace its proof block.
 * Resumes from out/ch19-128-path-partial.json when present.
 */
import fs from 'fs';
import { just, ensure, checkPath } from './ch19-lab';

const r = String.raw;
const TEX = 'src/data/theorems/Rules_of_Number_Equal_Relationship.tex';
const PARTIAL = 'engine/scripts/out/ch19-128-path-partial.json';

const path: string[] = JSON.parse(fs.readFileSync(PARTIAL, 'utf8'));
console.log('resume n=', path.length);

function add(expr: string, expect?: string) {
  const e = ensure(expr);
  const j = just(128, path[path.length - 1]!, e);
  const i = path.length - 1;
  console.log(`${i}->${path.length}: ${j ?? 'FAIL'}${expect ? ` (want ${expect})` : ''}`);
  if (!j) {
    console.log('  L', path[path.length - 1]);
    console.log('  R', e);
    throw new Error(`hop fail at ${i}`);
  }
  path.push(e);
}

const osArm = r`i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`;
const headDup = r`,i \Oc i_0,i \Oc i_1,j \Oc j_0,j \Oc j_1,i_0 \Ps i_1,j_0 \Ps j_1,Rc(i_0; j_0),Rc(i_1; j_1),`;
// Current last has trailing Ps before BbOs
const BbNest0 = r`\Bb{if(i_0 \Pe j_0)}{, \Bb{if(i_0 \Pe j_0)}{, ${osArm}\Tc c_1, }{, ${osArm}\Tc c_3,},}{,${osArm}\Tc c_2, }`;
const BbNestPs = r`\Bb{if(i_0 \Pe j_0)}{, i_0 \Ps i_1, j_0 \Ps j_1, \Bb{if(i_0 \Pe j_0)}{, ${osArm}\Tc c_1, }{, ${osArm}\Tc c_3,},}{, i_0 \Ps i_1, j_0 \Ps j_1, ${osArm}\Tc c_2, }`;
const BbNestPsJ = r`\Bb{if(i_0 \Pe j_0)}{, i_0 \Ps i_1, j_0 \Ps j_1, \Bb{if(i_0 \Pe j_1)}{, ${osArm}\Tc c_1, }{, ${osArm}\Tc c_3,},}{, i_0 \Ps i_1, j_0 \Ps j_1, ${osArm}\Tc c_2, }`;
const BbNestPsSwap = r`\Bb{if(i_0 \Pe j_0)}{, j_0 \Ps j_1, i_0 \Ps i_1, \Bb{if(i_0 \Pe j_1)}{, ${osArm}\Tc c_1, }{, ${osArm}\Tc c_3,},}{, i_0 \Ps i_1, j_0 \Ps j_1, ${osArm}\Tc c_2, }`;
const BbNestPsI = r`\Bb{if(i_0 \Pe j_0)}{, j_0 \Ps j_1, i_0 \Ps i_1, \Bb{if(i_1 \Pe j_1)}{, ${osArm}\Tc c_1, }{, ${osArm}\Tc c_3,},}{, i_0 \Ps i_1, j_0 \Ps j_1, ${osArm}\Tc c_2, }`;

// Current end: headDup + trailing Ps + BbOs
// i.e. ...Rc,Rc,i0 Ps,j0 Ps,BbOs
console.log('cur', path[path.length - 1]);

// 1) biej on BbOs → nest (keep trailing Ps)
add(
  r`${headDup}i_0 \Ps i_1,j_0 \Ps j_1,${BbNest0},`,
  'theorems-of-relationship-of-node-value-comparison-40-biej'
);

// 2) push trailing Ps into arms
add(r`${headDup}${BbNestPs},`, 'derived');

// 3) Pe subst j0→j1 in nested cond
add(r`${headDup}${BbNestPsJ},`, 'derived');

// 4) swap Ps in true arm
add(r`${headDup}${BbNestPsSwap},`, 'theorems-of-identical-node-comparison-47-isjmsn');

// 5) Pe subst i0→i1
add(r`${headDup}${BbNestPsI},`, 'derived');

console.log('--- checkpoint B n=', path.length);

// ---- Ps discharge (apply-ch19-128-ps / probe-ch19-128ag) ----
const L = path[path.length - 1]!;
// Use string surgery on book-like form with spaces matching apply script
// Rebuild L in book spacing for replace chains
const Lbook = ensure(
  r`,i \Oc i_0,i \Oc i_1 , j \Oc j_0, j \Oc j_1, i_0 \Ps i_1, j_0 \Ps j_1, Rc(i_0; j_0), Rc(i_1; j_1), \Bb{if(i_0 \Pe j_0)}{, j_0 \Ps j_1, i_0 \Ps i_1, \Bb{if(i_1 \Pe j_1)}{, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os, \Tc c_1, }{, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os, \Tc c_3,},}{, i_0 \Ps i_1, j_0 \Ps j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os, \Tc c_2, },`
);
if (fingerprintSafe(L) !== fingerprintSafe(Lbook)) {
  console.log('L vs Lbook mismatch');
  console.log('L    ', L);
  console.log('Lbook', ensure(Lbook));
}

function fingerprintSafe(s: string) {
  return ensure(s);
}

function hopReplace(cur: string, next: string, label: string) {
  add(next, label);
  return ensure(next);
}

let cur = Lbook;
const b1 = cur.replace(
  'j \\Oc j_0, j \\Oc j_1, i_0 \\Ps i_1, j_0 \\Ps j_1, Rc',
  'j \\Oc j_0, i_0 \\Ps i_1, j \\Oc j_1, j_0 \\Ps j_1, Rc'
);
cur = hopReplace(cur, b1, 'identical-33');
const b2 = cur.replace(
  'j \\Oc j_0, i_0 \\Ps i_1, j \\Oc j_1, j_0 \\Ps j_1, Rc',
  'i_0 \\Ps i_1, j \\Oc j_0, j \\Oc j_1, j_0 \\Ps j_1, Rc'
);
cur = hopReplace(cur, b2, 'identical-33');
const b3 = cur.replace('i \\Oc i_1 , i_0 \\Ps i_1, j \\Oc j_0', 'i \\Oc i_1 , j \\Oc j_0');
cur = hopReplace(cur, b3, 'icmicn-drop');
const b4 = cur.replace(', j_0 \\Ps j_1, Rc(i_0; j_0)', ', Rc(i_0; j_0)');
cur = hopReplace(cur, b4, 'icmicn-drop');
const b5 = cur.replace(
  '{, i_0 \\Ps i_1, j_0 \\Ps j_1, i_0 \\Os',
  '{, j_0 \\Ps j_1, i_0 \\Ps i_1, i_0 \\Os'
);
cur = hopReplace(cur, b5, 'identical-47');
const b6 = cur
  .replace(
    'Rc(i_1; j_1), \\Bb{if(i_0 \\Pe j_0)}{, j_0 \\Ps j_1, i_0 \\Ps i_1,',
    'Rc(i_1; j_1), j_0 \\Ps j_1, \\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Ps i_1,'
  )
  .replace('{, j_0 \\Ps j_1, i_0 \\Ps i_1, i_0 \\Os', '{, i_0 \\Ps i_1, i_0 \\Os');
cur = hopReplace(cur, b6, 'derived');
const b7 = cur
  .replace(
    'j_0 \\Ps j_1, \\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Ps i_1,',
    'j_0 \\Ps j_1, i_0 \\Ps i_1, \\Bb{if(i_0 \\Pe j_0)}{,'
  )
  .replace('{, i_0 \\Ps i_1, i_0 \\Os', '{, i_0 \\Os');
cur = hopReplace(cur, b7, 'derived');

const c1 = cur.replace(
  'Rc(i_0; j_0), Rc(i_1; j_1), j_0 \\Ps j_1, i_0 \\Ps i_1, \\Bb',
  'Rc(i_0; j_0), Rc(i_1; j_1), i_0 \\Ps i_1, j_0 \\Ps j_1, \\Bb'
);
cur = hopReplace(cur, c1, 'identical-47');
const c2 = cur.replace(
  'Rc(i_0; j_0), Rc(i_1; j_1), i_0 \\Ps i_1, j_0 \\Ps j_1, \\Bb',
  'Rc(i_0; j_0), i_0 \\Ps i_1, Rc(i_1; j_1), j_0 \\Ps j_1, \\Bb'
);
cur = hopReplace(cur, c2, 'rc-31');
const c3 = cur.replace(
  'Rc(i_0; j_0), i_0 \\Ps i_1, Rc(i_1; j_1), j_0 \\Ps j_1, \\Bb',
  'i_0 \\Ps i_1, Rc(i_0; j_0), Rc(i_1; j_1), j_0 \\Ps j_1, \\Bb'
);
cur = hopReplace(cur, c3, 'rc-31');
const c4 = cur.replace(
  'i_0 \\Ps i_1, Rc(i_0; j_0), Rc(i_1; j_1), j_0 \\Ps j_1, \\Bb',
  'i_0 \\Ps i_1, Rc(i_0; j_0), j_0 \\Ps j_1, Rc(i_1; j_1), \\Bb'
);
cur = hopReplace(cur, c4, 'rc-31');
const c5 = cur.replace(
  'i_0 \\Ps i_1, Rc(i_0; j_0), j_0 \\Ps j_1, Rc(i_1; j_1), \\Bb',
  'i_0 \\Ps i_1, j_0 \\Ps j_1, Rc(i_0; j_0), Rc(i_1; j_1), \\Bb'
);
cur = hopReplace(cur, c5, 'rc-31');
const c6 = cur.replace(
  'j \\Oc j_0, j \\Oc j_1, i_0 \\Ps i_1, j_0 \\Ps j_1, Rc',
  'j \\Oc j_0, i_0 \\Ps i_1, j \\Oc j_1, j_0 \\Ps j_1, Rc'
);
cur = hopReplace(cur, c6, 'identical-33');
const c7 = cur.replace(
  'j \\Oc j_0, i_0 \\Ps i_1, j \\Oc j_1, j_0 \\Ps j_1, Rc',
  'i_0 \\Ps i_1, j \\Oc j_0, j \\Oc j_1, j_0 \\Ps j_1, Rc'
);
cur = hopReplace(cur, c7, 'identical-33');
const c8 = cur.replace('i \\Oc i_1 , i_0 \\Ps i_1, j \\Oc j_0', 'i \\Oc i_1 , j \\Oc j_0');
cur = hopReplace(cur, c8, 'icmicn-drop');
const c9 = cur.replace(', j_0 \\Ps j_1, Rc(i_0; j_0)', ', Rc(i_0; j_0)');
cur = hopReplace(cur, c9, 'icmicn-drop');

console.log('--- checkpoint C (post Ps discharge) n=', path.length);
console.log('cur', path[path.length - 1]);
fs.writeFileSync('engine/scripts/out/ch19-128-path-partial2.json', JSON.stringify(path));
console.log('wrote partial2');
