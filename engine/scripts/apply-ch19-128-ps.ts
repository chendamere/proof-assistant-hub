/**
 * Insert Ps-discharge mids for thm128 between the i1-Pe-j1+Ps step and the no-Ps step.
 */
import fs from 'fs';
import { stepsFor, checkPath, ensure } from './ch19-lab';

const s = stepsFor(128, 'flat');
const L = s[27]!;
const R = s[28]!;

const b1 = L.replace(
  'j \\Oc j_0, j \\Oc j_1, i_0 \\Ps i_1, j_0 \\Ps j_1, Rc',
  'j \\Oc j_0, i_0 \\Ps i_1, j \\Oc j_1, j_0 \\Ps j_1, Rc'
);
const b2 = b1.replace(
  'j \\Oc j_0, i_0 \\Ps i_1, j \\Oc j_1, j_0 \\Ps j_1, Rc',
  'i_0 \\Ps i_1, j \\Oc j_0, j \\Oc j_1, j_0 \\Ps j_1, Rc'
);
const b3 = b2.replace('i \\Oc i_1 , i_0 \\Ps i_1, j \\Oc j_0', 'i \\Oc i_1 , j \\Oc j_0');
const b4 = b3.replace(', j_0 \\Ps j_1, Rc(i_0; j_0)', ', Rc(i_0; j_0)');
const b5 = b4.replace(
  '{, i_0 \\Ps i_1, j_0 \\Ps j_1, i_0 \\Os',
  '{, j_0 \\Ps j_1, i_0 \\Ps i_1, i_0 \\Os'
);
const b6 = b5
  .replace(
    'Rc(i_1; j_1), \\Bb{if(i_0 \\Pe j_0)}{, j_0 \\Ps j_1, i_0 \\Ps i_1,',
    'Rc(i_1; j_1), j_0 \\Ps j_1, \\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Ps i_1,'
  )
  .replace('{, j_0 \\Ps j_1, i_0 \\Ps i_1, i_0 \\Os', '{, i_0 \\Ps i_1, i_0 \\Os');
const b7 = b6
  .replace(
    'j_0 \\Ps j_1, \\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Ps i_1,',
    'j_0 \\Ps j_1, i_0 \\Ps i_1, \\Bb{if(i_0 \\Pe j_0)}{,'
  )
  .replace('{, i_0 \\Ps i_1, i_0 \\Os', '{, i_0 \\Os');
const c1 = b7.replace(
  'Rc(i_0; j_0), Rc(i_1; j_1), j_0 \\Ps j_1, i_0 \\Ps i_1, \\Bb',
  'Rc(i_0; j_0), Rc(i_1; j_1), i_0 \\Ps i_1, j_0 \\Ps j_1, \\Bb'
);
const c2 = c1.replace(
  'Rc(i_0; j_0), Rc(i_1; j_1), i_0 \\Ps i_1, j_0 \\Ps j_1, \\Bb',
  'Rc(i_0; j_0), i_0 \\Ps i_1, Rc(i_1; j_1), j_0 \\Ps j_1, \\Bb'
);
const c3 = c2.replace(
  'Rc(i_0; j_0), i_0 \\Ps i_1, Rc(i_1; j_1), j_0 \\Ps j_1, \\Bb',
  'i_0 \\Ps i_1, Rc(i_0; j_0), Rc(i_1; j_1), j_0 \\Ps j_1, \\Bb'
);
const c4 = c3.replace(
  'i_0 \\Ps i_1, Rc(i_0; j_0), Rc(i_1; j_1), j_0 \\Ps j_1, \\Bb',
  'i_0 \\Ps i_1, Rc(i_0; j_0), j_0 \\Ps j_1, Rc(i_1; j_1), \\Bb'
);
const c5 = c4.replace(
  'i_0 \\Ps i_1, Rc(i_0; j_0), j_0 \\Ps j_1, Rc(i_1; j_1), \\Bb',
  'i_0 \\Ps i_1, j_0 \\Ps j_1, Rc(i_0; j_0), Rc(i_1; j_1), \\Bb'
);
const c6 = c5.replace(
  'j \\Oc j_0, j \\Oc j_1, i_0 \\Ps i_1, j_0 \\Ps j_1, Rc',
  'j \\Oc j_0, i_0 \\Ps i_1, j \\Oc j_1, j_0 \\Ps j_1, Rc'
);
const c7 = c6.replace(
  'j \\Oc j_0, i_0 \\Ps i_1, j \\Oc j_1, j_0 \\Ps j_1, Rc',
  'i_0 \\Ps i_1, j \\Oc j_0, j \\Oc j_1, j_0 \\Ps j_1, Rc'
);
const c8 = c7.replace('i \\Oc i_1 , i_0 \\Ps i_1, j \\Oc j_0', 'i \\Oc i_1 , j \\Oc j_0');
const c9 = c8.replace(', j_0 \\Ps j_1, Rc(i_0; j_0)', ', Rc(i_0; j_0)');

const mids = [b1, b2, b3, b4, b5, b6, b7, c1, c2, c3, c4, c5, c6, c7, c8];
const f = checkPath(128, [L, ...mids, R], null, false);
console.log(f < 0 ? 'PATH OK' : 'PATH FAIL@' + f);
if (f >= 0 || ensure(c9) !== ensure(R)) process.exit(1);

function toRqBlock(expr: string): string {
  let e = ensure(expr);
  e = e.slice(1, -1); // strip wrapping commas from ensure
  const bb = e.indexOf('\\Bb{');
  if (bb > 0) {
    const head = e.slice(0, bb).replace(/,\s*$/, '').replace(/^\s*,?/, '');
    const tail = e.slice(bb);
    return `\\Rq, ${head}, \\\\\\\\\\\\\n${tail},\\\\\\\\`;
  }
  return `\\Rq, ${e},\\\\\\\\`;
}

const texPath = 'src/data/theorems/Rules_of_Number_Equal_Relationship.tex';
const lines = fs.readFileSync(texPath, 'utf8').split(/\r?\n/);
// 1-based line 713 is the Bb with i1 Pe j1 + Ps; insert after it (before Rq discharge)
const insertAt = 713; // 0-based: after line 713 → index 713
const marker = lines[712] ?? '';
if (!marker.includes('i_1 \\Pe j_1') || !marker.includes('j_0 \\Ps j_1, i_0 \\Ps i_1')) {
  console.log('bad marker', marker.slice(0, 120));
  process.exit(1);
}
const nextLine = lines[713] ?? '';
if (!nextLine.includes('j \\Oc j_0, j \\Oc j_1, Rc(i_0; j_0)')) {
  console.log('bad next', nextLine.slice(0, 120));
  process.exit(1);
}

const block = mids.map(toRqBlock).join('\n');
lines.splice(insertAt, 0, ...block.split('\n'));
fs.writeFileSync(texPath, lines.join('\n'));
console.log('inserted', mids.length, 'mids after line 713');
