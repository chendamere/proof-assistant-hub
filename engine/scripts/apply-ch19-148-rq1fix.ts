/**
 * Replace \Rq <1> / %branch glue with a normal \Rq so induction extract
 * yields a clean caseFocus hop (Bb → false arm).
 */
import fs from 'fs';

const path = 'src/data/theorems/Rules_of_Number_Equal_Relationship.tex';
const lines = fs.readFileSync(path, 'utf8').split(/\r?\n/);

let i = -1;
for (let k = 0; k < lines.length; k++) {
  if (lines[k]!.includes('\\Rq <1>') && lines[k + 1]?.includes('%branch')) {
    if (i >= 0) throw new Error('ambiguous');
    i = k;
  }
}
if (i < 0) throw new Error('Rq <1> block not found');

const branch = lines[i + 2]!;
if (!branch.includes('j_1 \\nPu, \\In \\Ps i_1')) throw new Error('branch line unexpected: ' + branch);

// Replace 3 lines (Rq <1>, %branch, branch expr) with one normal Rq line
const body = branch.replace(/^\s*,\s*/, '').replace(/\\\\+$/, '');
const neu = `\\Rq, ${body}\\\\`;
const out = [...lines.slice(0, i), neu, ...lines.slice(i + 3)];
fs.writeFileSync(path, out.join('\n'));
console.log('replaced lines', i + 1, '-', i + 3, 'with', neu.slice(0, 80));
