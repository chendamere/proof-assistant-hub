import fs from 'fs';

const texPath = 'src/data/theorems/Rules_of_Number_Equal_Relationship.tex';
const midsPath = 'engine/scripts/out-148-mids2.tex';

let tex = fs.readFileSync(texPath, 'utf8');
const mids = fs.readFileSync(midsPath, 'utf8').trimEnd();

// Normalize mids line endings to \\\\ (4 backslashes) to match nearby inserted block
const midsNorm = mids
  .split(/\r?\n/)
  .map((line) => {
    const body = line.replace(/\\+$/, '');
    return body + '\\\\\\\\';
  })
  .join('\n');

const startMarker =
  '\\Rq ,\\In \\Ps i_1,i_1 \\Pne i_2,j_1 \\Pne j_2,i_1 \\nPu,i_2 \\nPu,i_1 \\On,i_2 \\On,j_1 \\nPu,j_2 \\nPu,j_1 \\On,j_2\\On,Rc(i_1; j_1),Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,';
const endMarker =
  '\\Rq,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,';

const startIdx = tex.indexOf(startMarker);
if (startIdx < 0) throw new Error('start marker not found');

const endIdx = tex.indexOf(endMarker, startIdx);
if (endIdx < 0) throw new Error('end marker not found');

// Include full end line through newline
const endLineEnd = tex.indexOf('\n', endIdx);
if (endLineEnd < 0) throw new Error('end line newline missing');

const before = tex.slice(0, startIdx);
const after = tex.slice(endLineEnd + 1);

// midsNorm already ends with s[146]; don't duplicate end line
tex = before + midsNorm + '\n' + after;
fs.writeFileSync(texPath, tex);
console.log('replaced', startIdx, '..', endLineEnd, 'with', midsNorm.split('\n').length, 'mid lines');
