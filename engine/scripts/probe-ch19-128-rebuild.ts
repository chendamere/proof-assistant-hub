import fs from 'fs';
import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const r = String.raw;
const s = stepsFor(128, 'flat');
console.log('n', s.length);
const fails: number[] = [];
for (let i = 0; i < s.length - 1; i++) {
  const j = just(128, s[i]!, s[i + 1]!);
  if (!j) fails.push(i);
}
console.log('fails', fails.join(',') || 'none');

const L = s[1]!;
const R = s[2]!;
console.log('L', ensure(L));
console.log('R', ensure(R));

// create-copy for i only first
const mid = ensure(
  r`,i \Oc i_0, j \Oc j_0, Rc(i_0; j_0),i \Oc i_1,i_1 \Os,\Bb{if(i_0 \Pe j_0)}{,i_0 \Os, j_0 \Os, \Tc c_1, }{,i_0 \Os, j_0 \Os, \Tc c_2, },`
);
console.log('L→mid', just(128, L, mid));
console.log('mid→R', just(128, mid, R));

// alt spacing from L by inserting after Rc
const mid2 = L.replace(
  'Rc(i_0; j_0),\\Bb{if(i_0 \\Pe j_0)}',
  'Rc(i_0; j_0),i \\Oc i_1, i_1 \\Os,\\Bb{if(i_0 \\Pe j_0)}'
);
console.log('mid2', ensure(mid2));
console.log('L→mid2', just(128, L, mid2));
console.log('mid2→R', just(128, mid2, R));

// locate proof lines
const tex = fs.readFileSync('src/data/theorems/Rules_of_Number_Equal_Relationship.tex', 'utf8');
const lines = tex.split(/\r?\n/);
const stmt =
  ', \\Bb{if(i \\Pne j)}{,\\Tc c_1,}{,\\Tc c_2,}, \\Rq , \\Bb{if(i \\Pne j)}{,\\Bb{if(i \\Pne j)}{,\\Tc c_1,}{,\\Tc c_3,},}{,\\Tc c_2,},';
let start = -1;
for (let i = 0; i < lines.length; i++) {
  if (lines[i]!.includes(stmt.slice(0, 60))) {
    start = i;
    break;
  }
}
console.log('stmt line', start + 1);
if (start >= 0) {
  for (let i = start; i < Math.min(start + 80, lines.length); i++) {
    console.log(String(i + 1).padStart(4) + '|' + lines[i]);
    if (i > start && lines[i]!.includes('\\end{math}')) break;
  }
}
