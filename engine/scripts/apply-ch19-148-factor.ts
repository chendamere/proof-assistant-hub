/**
 * Insert then@20 factor-align mids (reorder true arm so common prefix factors).
 */
import fs from 'fs';

const path = 'src/data/theorems/Rules_of_Number_Equal_Relationship.tex';
let lines = fs.readFileSync(path, 'utf8').split('\n');

const hits: number[] = [];
for (let i = 0; i < lines.length - 1; i++) {
  const a = lines[i]!;
  const b = lines[i + 1]!;
  if (
    a.includes(
      '\\Bb{if(j_1 \\Pu)}{,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\Pu,  Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}'
    ) &&
    b.includes('\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\\\') &&
    lines[i + 2]?.includes('\\Bb{if(j_1 \\Pu)}{,i_1 \\nPu, j_1 \\Pu,  Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}')
  ) {
    hits.push(i);
  }
}
console.log('hits', hits.length, hits.map((h) => h + 1));
if (hits.length !== 1) {
  // try without requiring b line split
  hits.length = 0;
  for (let i = 0; i < lines.length - 1; i++) {
    const a = lines[i]!;
    const b = lines[i + 1]!;
    const b2 = lines[i + 2] ?? '';
    const aOk = a.includes(
      '\\Bb{if(j_1 \\Pu)}{,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\Pu,'
    ) && a.includes('Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}');
    const bOk =
      (b.includes('\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,') &&
        (b.includes('\\Bb{if(j_1 \\Pu)}{,i_1 \\nPu, j_1 \\Pu,') ||
          b2.includes('\\Bb{if(j_1 \\Pu)}{,i_1 \\nPu, j_1 \\Pu,'))) ||
      (b.includes('\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{,i_1 \\nPu, j_1 \\Pu,'));
    if (aOk && bOk) {
      hits.push(i);
      console.log('alt hit', i + 1);
      console.log('A', a.slice(0, 120));
      console.log('B', b.slice(0, 120));
    }
  }
}
if (hits.length !== 1) throw new Error('not unique: ' + hits.join(','));

const i = hits[0]!;
const FALS =
  '{, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1),  Rc(i_2; j_2),}, \\\\\\';
const wrap = (t: string) => `\\Rq, \\Bb{if(j_1 \\Pu)}{${t}}${FALS}`;
const mids = [
  wrap(', \\In \\Ps i_1, i_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\Pu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'),
  wrap(', \\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_1 \\Pu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'),
  wrap(', \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\Pu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'),
];
lines = [...lines.slice(0, i + 1), ...mids, ...lines.slice(i + 1)];
fs.writeFileSync(path, lines.join('\n'));
console.log('inserted factor align mids after', i + 1);
