/**
 * Insert fail108 + fail109 mids.
 */
import fs from 'fs';

const path = 'src/data/theorems/Rules_of_Number_Equal_Relationship.tex';
const raw = fs.readFileSync(path, 'utf8');
const nl = raw.includes('\r\n') ? '\r\n' : '\n';
let lines = raw.split(/\r?\n/);

const a108 =
  '\\Rq ,\\In \\Ps i_1,i_1 \\Pne i_2,j_1 \\Pne j_2,i_1 \\nPu,j_1 \\nPu,Rc(i_1; j_1),i_2 \\nPu,j_2 \\nPu,Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,\\\\\\\\';
const b108Pref = '\\Rq ,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\';
const b108Cont =
  ' i_2 \\nPu, j_2 \\nPu,i_1 \\nPu, j_1 \\nPu,  Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\';

let hit = -1;
for (let i = 0; i < lines.length - 2; i++) {
  if (lines[i] === a108 && lines[i + 1] === b108Pref && lines[i + 2] === b108Cont) {
    hit = i;
    break;
  }
}
console.log('108 hit', hit + 1);
if (hit < 0) throw new Error('108 not found');

const m108 = [
  '\\Rq ,\\In \\Ps i_1,i_1 \\Pne i_2,j_1 \\Pne j_2,i_1 \\nPu,j_1 \\nPu,i_2 \\nPu,Rc(i_1; j_1),j_2 \\nPu,Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq ,\\In \\Ps i_1,i_1 \\Pne i_2,j_1 \\Pne j_2,i_1 \\nPu,i_2 \\nPu,j_1 \\nPu,Rc(i_1; j_1),j_2 \\nPu,Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq ,\\In \\Ps i_1,i_1 \\Pne i_2,j_1 \\Pne j_2,i_2 \\nPu,i_1 \\nPu,j_1 \\nPu,Rc(i_1; j_1),j_2 \\nPu,Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq ,\\In \\Ps i_1,i_1 \\Pne i_2,j_1 \\Pne j_2,i_2 \\nPu,i_1 \\nPu,j_1 \\nPu,j_2 \\nPu,Rc(i_1; j_1),Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq ,\\In \\Ps i_1,i_1 \\Pne i_2,j_1 \\Pne j_2,i_2 \\nPu,i_1 \\nPu,j_2 \\nPu,j_1 \\nPu,Rc(i_1; j_1),Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq ,\\In \\Ps i_1,i_1 \\Pne i_2,j_1 \\Pne j_2,i_2 \\nPu,j_2 \\nPu,i_1 \\nPu,j_1 \\nPu,Rc(i_1; j_1),Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,\\\\\\\\',
];
lines = [...lines.slice(0, hit + 1), ...m108, ...lines.slice(hit + 1)];
console.log('108 inserted', m108.length);

// 109: insert after B108 (2-line), before next book step
let hit109 = -1;
for (let i = 0; i < lines.length - 2; i++) {
  if (lines[i] === b108Pref && lines[i + 1] === b108Cont) {
    hit109 = i + 1;
    break;
  }
}
console.log('109 hit after', hit109 + 1);
if (hit109 < 0) throw new Error('109 not found');

const m109 = [
  '\\Rq ,\\In \\Ps i_1,i_1 \\Pne i_2,i_2 \\nPu,j_1 \\Pne j_2,j_2 \\nPu,i_1 \\nPu,j_1 \\nPu,Rc(i_1; j_1),Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq ,\\In \\Ps i_1,i_1 \\Pne i_2,i_1 \\nPu,j_1 \\Pne j_2,j_2 \\nPu,i_1 \\nPu,j_1 \\nPu,Rc(i_1; j_1),Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq ,\\In \\Ps i_1,i_1 \\Pne i_2,j_1 \\Pne j_2,i_1 \\nPu,j_2 \\nPu,i_1 \\nPu,j_1 \\nPu,Rc(i_1; j_1),Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq ,\\In \\Ps i_1,i_1 \\Pne i_2,i_1 \\nPu,j_1 \\Pne j_2,j_2 \\nPu,i_1 \\nPu,j_1 \\nPu,Rc(i_1; j_1),Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq ,\\In \\Ps i_1,i_1 \\Pne i_2,i_1 \\nPu,j_1 \\Pne j_2,j_1 \\nPu,i_1 \\nPu,j_1 \\nPu,Rc(i_1; j_1),Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,\\\\\\\\',
];
lines = [...lines.slice(0, hit109 + 1), ...m109, ...lines.slice(hit109 + 1)];
console.log('109 inserted', m109.length);
fs.writeFileSync(path, lines.join(nl));
