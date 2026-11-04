import fs from 'fs';

const t = fs.readFileSync('src/data/theorems/Rules_of_Number_Equal_Relationship.tex', 'utf8');
const lines = t.split('\n');
for (let i = 0; i < lines.length; i++) {
  if (lines[i]!.includes('i_2 \\On, j_2\\On,  Rc(i_2; j_2)') && lines[i]!.includes('i_1 \\nPu, j_1 \\nPu')) {
    console.log('line', i + 1);
    console.log(JSON.stringify(lines[i - 1]));
    console.log(JSON.stringify(lines[i]));
    console.log(JSON.stringify(lines[i + 1]));
    console.log(JSON.stringify(lines[i + 2]));
  }
}
