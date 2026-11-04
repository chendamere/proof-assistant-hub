/**
 * Insert then@8 goal-intro mids, then@5 nPu reorder, then@0 bubble — bottom-up.
 */
import fs from 'fs';

const path = 'src/data/theorems/Rules_of_Number_Equal_Relationship.tex';
let lines = fs.readFileSync(path, 'utf8').split('\n');

function findUnique(pred: (a: string, b: string) => boolean, label: string): number {
  const hits: number[] = [];
  for (let i = 0; i < lines.length - 1; i++) {
    if (pred(lines[i]!, lines[i + 1]!)) hits.push(i);
  }
  console.log(label, 'hits', hits.length, hits.map((h) => h + 1));
  if (hits.length !== 1) throw new Error(label + ' not unique: ' + hits.join(','));
  return hits[0]!;
}

function insertAfter(i: number, mids: string[]) {
  lines = [...lines.slice(0, i + 1), ...mids, ...lines.slice(i + 1)];
}

const FALS =
  '{, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1),  Rc(i_2; j_2),}, \\\\\\';

// ========== then@8 (bottom): goal intro in true arm ==========
{
  const i = findUnique(
    (a, b) =>
      a.includes(
        '\\Bb{if(j_1 \\Pu)}{,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_2 \\Pu,}{, \\In \\Ps i_1'
      ) &&
      b.includes(
        '\\Bb{if(j_1 \\Pu)}{,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_2 \\Pu, i_1 \\Pne i_2, j_1 \\Pne j_2,}{, \\In \\Ps i_1'
      ),
    'then8'
  );
  const wrap = (t: string) => `\\Rq, \\Bb{if(j_1 \\Pu)}{${t}}${FALS}`;
  const mids = [
    wrap(',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\Pne i_2, j_1 \\Pne j_2, j_2 \\Pu,'),
    wrap(',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pne i_2, j_2 \\Pu,'),
    wrap(',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\Pne j_2, i_1 \\Pne i_2, j_2 \\Pu,'),
    wrap(',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pne i_2, j_1 \\Pne j_2, j_2 \\Pu,'),
    wrap(',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pne i_2, j_2 \\Pu, j_1 \\Pne j_2,'),
  ];
  // B is final; path has 6 mids (p0→...→p6=B). Insert 5 between A and B.
  insertAfter(i, mids);
  console.log('then8 ok');
}

// ========== then@5 ==========
{
  const i = findUnique(
    (a, b) =>
      a.includes(
        '\\Bb{if(j_1 \\Pu)}{, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, j_1 \\Pu, Rc(i_2; j_2),}'
      ) &&
      b.includes(
        '\\Bb{if(j_1 \\Pu)}{,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\Pu, Rc(i_2; j_2),}'
      ),
    'then5'
  );
  const wrap = (t: string) => `\\Rq, \\Bb{if(j_1 \\Pu)}{${t}}${FALS}`;
  const mids = [
    wrap(', \\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_1 \\Pu, Rc(i_2; j_2),'),
    wrap(', \\In \\Ps i_1, i_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\Pu, Rc(i_2; j_2),'),
  ];
  insertAfter(i, mids);
  console.log('then5 ok');
}

// ========== then@0 ==========
{
  const i = findUnique((a, b) => {
    const aOk =
      a.includes(',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),') &&
      !a.includes('\\Bb') &&
      !a.includes('i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne');
    const bOk =
      b.includes('\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2),') &&
      !b.includes('\\Bb');
    return aOk && bOk;
  }, 'then0');
  const mids = [
    '\\Rq, \\In \\Ps i_1, i_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), \\\\',
    '\\Rq, \\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), \\\\',
  ];
  insertAfter(i, mids);
  console.log('then0 ok');
}

fs.writeFileSync(path, lines.join('\n'));
console.log('wrote nlines', lines.length);
