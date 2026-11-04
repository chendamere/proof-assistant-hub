import fs from 'fs';
const lines = fs.readFileSync('src/data/theorems/Rules_of_Number_Equal_Relationship.tex', 'utf8').split(/\r?\n/);
for (let i = 0; i < lines.length; i++) {
  if (lines[i]!.includes('\\In \\Pn i_1') && lines[i + 1]?.includes('i_1 \\Pne i_2, j_1 \\Pne j_2') && lines[i + 1]?.includes('i_1 \\Pne i_2, j_1 \\Pne j_2,')) {
    // trailing Pne on cont
    if ((lines[i]!.includes('j_2\\On') || lines[i - 1]?.includes('j_2\\On')) && lines[i + 1]!.includes('Rc(i_2; j_2), i_1 \\Pne')) {
      console.log('---', i + 1);
      for (let k = i - 1; k <= i + 4; k++) console.log(k + 1, JSON.stringify(lines[k]));
    }
  }
  if (lines[i]!.includes('\\In \\Pn i_1, i_1 \\Pne i_2') && lines[i]!.includes('i_1 \\Pne i_2, j_1 \\Pne j_2,\\\\\\\\')) {
    console.log('single-line', i + 1, JSON.stringify(lines[i]));
    console.log(' next', JSON.stringify(lines[i + 1]));
  }
}
