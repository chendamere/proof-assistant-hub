/**
 * Insert then@0 and then@5 mids (nPu bubble / reorder). Bottom-up: then@5 first.
 */
import fs from 'fs';

const path = 'src/data/theorems/Rules_of_Number_Equal_Relationship.tex';
let lines = fs.readFileSync(path, 'utf8').split('\n');

function findUnique(pred: (a: string, b: string, i: number) => boolean, label: string): number {
  const hits: number[] = [];
  for (let i = 0; i < lines.length - 1; i++) {
    if (pred(lines[i]!, lines[i + 1]!, i)) hits.push(i);
  }
  console.log(label, 'hits', hits.length, hits.map((h) => h + 1));
  if (hits.length !== 1) throw new Error(label + ' not unique');
  return hits[0]!;
}

function insertAfter(i: number, mids: string[]) {
  lines = [...lines.slice(0, i + 1), ...mids, ...lines.slice(i + 1)];
}

// ---- then@5: reorder nPu to front of true arm ----
// A true: , \In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2,i_1 \nPu, j_1 \Pu, Rc(i_2; j_2),
// B true: ,i_1 \nPu, \In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, j_1 \Pu, Rc(i_2; j_2),
{
  const i = findUnique((a, b) => {
    return (
      a.includes('\\Bb{if(j_1 \\Pu)}{, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, j_1 \\Pu, Rc(i_2; j_2),}') &&
      b.includes('\\Bb{if(j_1 \\Pu)}{,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\Pu, Rc(i_2; j_2),}')
    );
  }, 'then5');
  const fals =
    '{, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1),  Rc(i_2; j_2),},\\\\';
  const wrap = (t: string) => `\\Rq, \\Bb{if(j_1 \\Pu)}{${t}}${fals}`;
  const mids = [
    wrap(', \\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_1 \\Pu, Rc(i_2; j_2),'),
    wrap(', \\In \\Ps i_1, i_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\Pu, Rc(i_2; j_2),'),
  ];
  // B already has m3 form; insert m1,m2 between A and B
  insertAfter(i, mids);
  console.log('inserted then5 mids');
}

// ---- then@0: bubble nPu past Ps/Pne ----
{
  const i = findUnique((a, b) => {
    return (
      a.includes(',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),') &&
      !a.includes('\\Bb') &&
      b.includes('\\Rq, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2),')
    );
  }, 'then0');
  // A is the then-start line without \Rq; B has \Rq
  // Actually looking at tex:
  // ,i_1 \nPu, \In \Ps i_1, ... \\\\
  // \Rq, \In \Ps i_1, ... i_1 \nPu, ...
  const mids = [
    '\\Rq, \\In \\Ps i_1, i_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), \\\\',
    '\\Rq, \\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), \\\\',
  ];
  insertAfter(i, mids);
  console.log('inserted then0 mids');
}

fs.writeFileSync(path, lines.join('\n'));
console.log('done, nlines', lines.length);
