/**
 * Insert then@104 Pn→Ps restore + Pne bubble mids.
 */
import fs from 'fs';

const path = 'src/data/theorems/Rules_of_Number_Equal_Relationship.tex';
const raw = fs.readFileSync(path, 'utf8');
const nl = raw.includes('\r\n') ? '\r\n' : '\n';
let lines = raw.split(/\r?\n/);

const aPref =
  '\\Rq ,i_1 \\nPu,i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On,\\\\\\\\';
const aCont =
  '  \\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,Rc(i_1; j_1),  Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\';
const bPref = '\\Rq ,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\';
const bCont =
  ' i_1 \\nPu,i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1),  Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\';

let hit = -1;
for (let i = 0; i < lines.length - 3; i++) {
  if (lines[i] === aPref && lines[i + 1] === aCont && lines[i + 2] === bPref && lines[i + 3] === bCont) {
    hit = i;
    break;
  }
}
console.log('hit', hit + 1);
if (hit < 0) {
  for (let i = 0; i < lines.length; i++) {
    if (lines[i]!.includes('\\In \\Pn i_1') && lines[i + 1]?.includes('i_1 \\Pne i_2, j_1 \\Pne j_2,Rc') && lines[i + 1]?.includes('i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\')) {
      console.log('cand', i + 1, JSON.stringify(lines[i]));
      console.log(' +1', JSON.stringify(lines[i + 1]));
      console.log(' +2', JSON.stringify(lines[i + 2]));
      console.log(' +3', JSON.stringify(lines[i + 3]));
    }
  }
  throw new Error('anchor not found');
}

const mids = [
  '\\Rq , i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, \\In \\Pn i_1, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq , i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, \\In \\Pn i_1, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq , i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, \\In \\Pn i_1, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq , i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, \\In \\Pn i_1, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq , i_1 \\nPu, i_2 \\nPu, i_1 \\On, \\In \\Pn i_1, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq , i_1 \\nPu, i_2 \\nPu, \\In \\Ps i_1, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq , i_1 \\nPu, \\In \\Ps i_1, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq , \\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq , \\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, i_1 \\Pne i_2, j_2\\On, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq , \\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, i_1 \\Pne i_2, j_1 \\On, j_2\\On, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq , \\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, i_1 \\Pne i_2, j_2 \\nPu, j_1 \\On, j_2\\On, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq , \\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, i_1 \\Pne i_2, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq , \\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_1 \\Pne i_2, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq , \\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\Pne i_2, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq , \\In \\Ps i_1, i_1 \\nPu, i_1 \\Pne i_2, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq , \\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq , \\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_1 \\Pne j_2, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq , \\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\Pne j_2, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq , \\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_1 \\Pne j_2, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq , \\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\Pne j_2, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq , \\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\Pne j_2, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq , \\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, i_2 \\nPu, j_1 \\Pne j_2, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq , \\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\',
  '\\Rq , \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\',
];
lines = [...lines.slice(0, hit + 2), ...mids, ...lines.slice(hit + 2)];
fs.writeFileSync(path, lines.join(nl));
console.log('inserted', mids.length, 'fail104 mids');
