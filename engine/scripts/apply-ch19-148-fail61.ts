/**
 * Insert then@61 Pne-bubble mids. j_2\On glued. Line-based for CRLF.
 * Run AFTER fail60 apply.
 */
import fs from 'fs';

const path = 'src/data/theorems/Rules_of_Number_Equal_Relationship.tex';
const raw = fs.readFileSync(path, 'utf8');
const nl = raw.includes('\r\n') ? '\r\n' : '\n';
let lines = raw.split(/\r?\n/);

const aCont =
  'i_1 \\nPu,i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1),  Rc(i_2; j_2),\\\\\\\\';
const bPref = '\\Rq , \\In \\Ps i_1,i_1 \\nPu,i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On,\\\\\\\\';
const bCont = '  i_1 \\Pne i_2, j_1 \\Pne j_2,Rc(i_1; j_1),  Rc(i_2; j_2),\\\\\\\\';

let hit = -1;
for (let i = 0; i < lines.length - 3; i++) {
  if (
    lines[i]!.includes('\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,') &&
    lines[i + 1] === aCont &&
    lines[i + 2] === bPref &&
    lines[i + 3] === bCont
  ) {
    hit = i;
    break;
  }
}
console.log('hit', hit + 1);
if (hit < 0) {
  // debug
  for (let i = 0; i < lines.length; i++) {
    if (lines[i] === aCont) console.log('aCont at', i + 1, 'next', JSON.stringify(lines[i + 1]));
  }
  throw new Error('anchor not found');
}

const tails = [
  'i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),\\\\\\\\',
  'i_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),\\\\\\\\',
  'i_1 \\nPu, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),\\\\\\\\',
  'i_1 \\nPu, i_2 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),\\\\\\\\',
  'i_1 \\nPu, i_2 \\nPu, i_1 \\Pne i_2, i_1 \\On, j_1 \\Pne j_2, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),\\\\\\\\',
  'i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),\\\\\\\\',
  'i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_1 \\Pne i_2, i_2 \\On, j_1 \\Pne j_2, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),\\\\\\\\',
  'i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),\\\\\\\\',
  'i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, i_1 \\Pne i_2, j_1 \\nPu, j_1 \\Pne j_2, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),\\\\\\\\',
  'i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, i_1 \\Pne i_2, j_1 \\nPu, j_2 \\nPu, j_1 \\Pne j_2, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),\\\\\\\\',
  'i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, i_1 \\Pne i_2, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_1 \\Pne j_2, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),\\\\\\\\',
  'i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, i_1 \\Pne i_2, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),\\\\\\\\',
  'i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, i_1 \\Pne i_2, j_2 \\nPu, j_1 \\On, j_2\\On, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),\\\\\\\\',
  'i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, i_1 \\Pne i_2, j_1 \\On, j_2\\On, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),\\\\\\\\',
  'i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, i_1 \\Pne i_2, j_2\\On, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),\\\\\\\\',
  'i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),\\\\\\\\',
];
const mids: string[] = [];
for (const t of tails) {
  mids.push(`\\Rq , \\In \\Ps i_1, ${t}`);
}
lines = [...lines.slice(0, hit + 2), ...mids, ...lines.slice(hit + 2)];
fs.writeFileSync(path, lines.join(nl));
console.log('inserted', tails.length, 'fail61 mids');
