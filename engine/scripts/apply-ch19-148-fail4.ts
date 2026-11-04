/**
 * Insert verified FAIL4 (base@4) mids into thm148 proof.
 */
import fs from 'fs';

const path = 'src/data/theorems/Rules_of_Number_Equal_Relationship.tex';
const tex = fs.readFileSync(path, 'utf8');
const lines = tex.split('\n');
console.log('nlines', lines.length, 'hasCR', tex.includes('\r'));

// Find unique A line (i_2 Pu without Rc/goal) followed by B (with goal)
let hits: number[] = [];
for (let i = 0; i < lines.length - 1; i++) {
  const a = lines[i]!;
  const b = lines[i + 1]!;
  if (
    a.includes('j_1 \\Pne j_2, i_1 \\Pne i_2, i_2 \\Pu,\\\\') &&
    !a.includes('Rc') &&
    !a.includes('i_2 \\Pu, i_1 \\Pne') &&
    b.includes('j_1 \\Pne j_2, i_1 \\Pne i_2, i_2 \\Pu, i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\')
  ) {
    hits.push(i);
    console.log('hit at line', i + 1);
    console.log('A', JSON.stringify(a));
    console.log('B', JSON.stringify(b));
  }
}
console.log('hits', hits.length);
if (hits.length !== 1) process.exit(1);

const i = hits[0]!;
const mids = [
  '\\Rq, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu,\\\\',
  '\\Rq, i_1 \\Pne i_2, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu,\\\\',
  '\\Rq, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pne i_2, i_2 \\Pu,\\\\',
  '\\Rq, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\Pne j_2, i_1 \\Pne i_2, i_2 \\Pu,\\\\',
  '\\Rq, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu,\\\\',
  '\\Rq, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2,\\\\',
  '\\Rq, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\',
];
// Keep A, insert mids, keep B (B is already the final form after 82 from mid7)
// Sequence: A, mid1..mid7, B — where mid7 ends as i-first form and B is j-first (= after 82)
// Actually verified path ends with B via 82 from mid7, so insert mid1..mid7 between A and B.
const out = [...lines.slice(0, i + 1), ...mids, ...lines.slice(i + 1)];
fs.writeFileSync(path, out.join('\n'));
console.log('inserted', mids.length, 'mids after line', i + 1);
