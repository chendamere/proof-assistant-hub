/**
 * Insert then@137 reverse-interleave mids (fail105). CRLF-safe.
 */
import fs from 'fs';

const path = 'src/data/theorems/Rules_of_Number_Equal_Relationship.tex';
const raw = fs.readFileSync(path, 'utf8');
const nl = raw.includes('\r\n') ? '\r\n' : '\n';
let lines = raw.split(/\r?\n/);

const aLine =
  '\\Rq ,\\In \\Ps i_1,i_1 \\Pne i_2,j_1 \\Pne j_2,i_1 \\nPu,i_2 \\nPu,i_1 \\On,i_2 \\On,j_1 \\nPu,j_2 \\nPu,j_1 \\On,j_2\\On,Rc(i_1; j_1),Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,\\\\\\\\';
const bPref = '\\Rq ,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\';
const bCont =
  ' i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On,i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_1; j_1),  Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\';

let hit = -1;
for (let i = 0; i < lines.length - 2; i++) {
  if (lines[i] === aLine && lines[i + 1] === bPref && lines[i + 2] === bCont) {
    hit = i;
    break;
  }
}
console.log('hit', hit + 1);
if (hit < 0) {
  for (let i = 0; i < lines.length; i++) {
    if (lines[i]!.includes('i_1 \\nPu,i_2 \\nPu,i_1 \\On,i_2 \\On,j_1 \\nPu,j_2 \\nPu,j_1 \\On,j_2\\On,Rc')) {
      console.log(i + 1, JSON.stringify(lines[i]));
      console.log(' +1', JSON.stringify(lines[i + 1]));
      console.log(' +2', JSON.stringify(lines[i + 2]));
    }
  }
  throw new Error('not found');
}

const mids = [
  '\\Rq ,\\In \\Ps i_1,i_1 \\Pne i_2,j_1 \\Pne j_2,i_1 \\nPu,i_2 \\nPu,i_1 \\On,j_1 \\nPu,i_2 \\On,j_2 \\nPu,j_1 \\On,j_2\\On,Rc(i_1; j_1),Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq ,\\In \\Ps i_1,i_1 \\Pne i_2,j_1 \\Pne j_2,i_1 \\nPu,i_2 \\nPu,j_1 \\nPu,i_1 \\On,i_2 \\On,j_2 \\nPu,j_1 \\On,j_2\\On,Rc(i_1; j_1),Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq ,\\In \\Ps i_1,i_1 \\Pne i_2,j_1 \\Pne j_2,i_1 \\nPu,j_1 \\nPu,i_2 \\nPu,i_1 \\On,i_2 \\On,j_2 \\nPu,j_1 \\On,j_2\\On,Rc(i_1; j_1),Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq ,\\In \\Ps i_1,i_1 \\Pne i_2,j_1 \\Pne j_2,i_1 \\nPu,j_1 \\nPu,i_2 \\nPu,i_1 \\On,j_2 \\nPu,i_2 \\On,j_1 \\On,j_2\\On,Rc(i_1; j_1),Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq ,\\In \\Ps i_1,i_1 \\Pne i_2,j_1 \\Pne j_2,i_1 \\nPu,j_1 \\nPu,i_2 \\nPu,j_2 \\nPu,i_1 \\On,i_2 \\On,j_1 \\On,j_2\\On,Rc(i_1; j_1),Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq ,\\In \\Ps i_1,i_1 \\Pne i_2,j_1 \\Pne j_2,i_1 \\nPu,j_1 \\nPu,i_2 \\nPu,j_2 \\nPu,i_1 \\On,j_1 \\On,i_2 \\On,j_2\\On,Rc(i_1; j_1),Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq ,\\In \\Ps i_1,i_1 \\Pne i_2,j_1 \\Pne j_2,i_1 \\nPu,j_1 \\nPu,i_2 \\nPu,i_1 \\On,j_2 \\nPu,j_1 \\On,i_2 \\On,j_2\\On,Rc(i_1; j_1),Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq ,\\In \\Ps i_1,i_1 \\Pne i_2,j_1 \\Pne j_2,i_1 \\nPu,j_1 \\nPu,i_1 \\On,i_2 \\nPu,j_2 \\nPu,j_1 \\On,i_2 \\On,j_2\\On,Rc(i_1; j_1),Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq ,\\In \\Ps i_1,i_1 \\Pne i_2,j_1 \\Pne j_2,i_1 \\nPu,j_1 \\nPu,i_1 \\On,i_2 \\nPu,j_1 \\On,j_2 \\nPu,i_2 \\On,j_2\\On,Rc(i_1; j_1),Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq ,\\In \\Ps i_1,i_1 \\Pne i_2,j_1 \\Pne j_2,i_1 \\nPu,j_1 \\nPu,i_1 \\On,j_1 \\On,i_2 \\nPu,j_2 \\nPu,i_2 \\On,j_2\\On,Rc(i_1; j_1),Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,\\\\\\\\',
];
lines = [...lines.slice(0, hit + 1), ...mids, ...lines.slice(hit + 1)];
fs.writeFileSync(path, lines.join(nl));
console.log('inserted', mids.length);
