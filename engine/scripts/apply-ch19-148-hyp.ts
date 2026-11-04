import fs from 'fs';

const path = 'src/data/theorems/Rules_of_Number_Equal_Relationship.tex';
let tex = fs.readFileSync(path, 'utf8');

const old = `,\\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),  \\Rq \\\\\\n,\\In \\Pn i_1,  i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), \\Ri \\\\\\\\\\`;

const neu = `,\\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), \\Rq ,\\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2, \\Ri \\\\\\\\`;

const count = tex.split(old).length - 1;
console.log('old hyp count', count);
if (count !== 1) {
  // try finding by lines
  const lines = tex.split('\n');
  const hits: number[] = [];
  for (let i = 0; i < lines.length - 1; i++) {
    if (
      lines[i]!.includes(',\\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),  \\Rq') &&
      lines[i + 1]!.includes(',\\In \\Pn i_1,  i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), \\Ri')
    ) {
      hits.push(i);
      console.log('line hit', i + 1, JSON.stringify(lines[i]));
      console.log(' next', JSON.stringify(lines[i + 1]));
    }
  }
  if (hits.length !== 1) {
    console.error('not unique', hits);
    process.exit(1);
  }
  const i = hits[0]!;
  lines.splice(
    i,
    2,
    `,\\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), \\Rq ,\\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2, \\Ri \\\\\\\\`
  );
  fs.writeFileSync(path, lines.join('\n'));
  console.log('replaced hyp via lines');
} else {
  tex = tex.replace(old, neu);
  fs.writeFileSync(path, tex);
  console.log('replaced hyp via string');
}
