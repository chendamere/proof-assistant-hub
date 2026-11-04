/**
 * Insert fail106 Rc-bubble + fail107 On-drop mids. Run after fail105.
 */
import fs from 'fs';

const path = 'src/data/theorems/Rules_of_Number_Equal_Relationship.tex';
const raw = fs.readFileSync(path, 'utf8');
const nl = raw.includes('\r\n') ? '\r\n' : '\n';
let lines = raw.split(/\r?\n/);

function insertBetween(aExact: string, bStart: string, mids: string[], label: string) {
  let hit = -1;
  for (let i = 0; i < lines.length - 1; i++) {
    if (lines[i] === aExact && lines[i + 1]!.startsWith(bStart)) {
      hit = i;
      break;
    }
  }
  // also try 2-line B
  if (hit < 0) {
    for (let i = 0; i < lines.length - 2; i++) {
      if (lines[i] === aExact && lines[i + 1]!.includes('\\In \\Ps i_1') && lines[i + 2]?.includes(bStart.replace(/^\\Rq ,?\\s*/, ''))) {
        // no
      }
    }
  }
  console.log(label, 'hit', hit + 1);
  if (hit < 0) {
    for (let i = 0; i < lines.length; i++) {
      if (lines[i]!.includes('i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On,i_2 \\nPu') || lines[i] === aExact.slice(0, 80)) {
        console.log('near', i + 1, JSON.stringify(lines[i]).slice(0, 160));
      }
    }
    throw new Error(label + ' not found');
  }
  lines = [...lines.slice(0, hit + 1), ...mids, ...lines.slice(hit + 1)];
}

// After 105, A106 is the grouped form (possibly 2-line)
const a106a =
  '\\Rq ,\\In \\Ps i_1,i_1 \\Pne i_2,j_1 \\Pne j_2,i_1 \\nPu,j_1 \\nPu,i_1 \\On,j_1 \\On,i_2 \\nPu,j_2 \\nPu,i_2 \\On,j_2\\On,Rc(i_1; j_1),Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,\\\\\\\\';
const a106bPref = '\\Rq ,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\';
const a106bCont =
  ' i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On,i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_1; j_1),  Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\';

let hit106 = -1;
let aEnd = -1;
for (let i = 0; i < lines.length - 2; i++) {
  if (lines[i] === a106a) {
    hit106 = i;
    aEnd = i;
    break;
  }
  if (lines[i] === a106bPref && lines[i + 1] === a106bCont) {
    hit106 = i;
    aEnd = i + 1;
    break;
  }
}
console.log('106 hit', hit106 + 1, 'aEnd', aEnd + 1);
if (hit106 < 0) throw new Error('106 A not found');

const m106 = [
  '\\Rq ,\\In \\Ps i_1,i_1 \\Pne i_2,j_1 \\Pne j_2,i_1 \\nPu,j_1 \\nPu,i_1 \\On,j_1 \\On,i_2 \\nPu,j_2 \\nPu,i_2 \\On,Rc(i_1; j_1),j_2\\On,Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq ,\\In \\Ps i_1,i_1 \\Pne i_2,j_1 \\Pne j_2,i_1 \\nPu,j_1 \\nPu,i_1 \\On,j_1 \\On,i_2 \\nPu,j_2 \\nPu,Rc(i_1; j_1),i_2 \\On,j_2\\On,Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq ,\\In \\Ps i_1,i_1 \\Pne i_2,j_1 \\Pne j_2,i_1 \\nPu,j_1 \\nPu,i_1 \\On,j_1 \\On,i_2 \\nPu,Rc(i_1; j_1),j_2 \\nPu,i_2 \\On,j_2\\On,Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq ,\\In \\Ps i_1,i_1 \\Pne i_2,j_1 \\Pne j_2,i_1 \\nPu,j_1 \\nPu,i_1 \\On,j_1 \\On,Rc(i_1; j_1),i_2 \\nPu,j_2 \\nPu,i_2 \\On,j_2\\On,Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,\\\\\\\\',
];
lines = [...lines.slice(0, aEnd + 1), ...m106, ...lines.slice(aEnd + 1)];
console.log('106 inserted', m106.length);

// 107: after 106 mids, A is last m106, B is drop Ons
const a107 =
  '\\Rq ,\\In \\Ps i_1,i_1 \\Pne i_2,j_1 \\Pne j_2,i_1 \\nPu,j_1 \\nPu,i_1 \\On,j_1 \\On,Rc(i_1; j_1),i_2 \\nPu,j_2 \\nPu,i_2 \\On,j_2\\On,Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,\\\\\\\\';
let hit107 = lines.indexOf(a107);
console.log('107 hit', hit107 + 1);
if (hit107 < 0) throw new Error('107 A not found');
const m107 = [
  '\\Rq ,\\In \\Ps i_1,i_1 \\Pne i_2,j_1 \\Pne j_2,i_1 \\nPu,j_1 \\nPu,Rc(i_1; j_1),i_2 \\nPu,j_2 \\nPu,i_2 \\On,j_2\\On,Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,\\\\\\\\',
];
lines = [...lines.slice(0, hit107 + 1), ...m107, ...lines.slice(hit107 + 1)];
console.log('107 inserted', m107.length);

fs.writeFileSync(path, lines.join(nl));
console.log('done');
