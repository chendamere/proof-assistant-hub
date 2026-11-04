// node engine/scripts/splice-proof.cjs "<exact \[ ... \] theorem line (trim-compared)>" <proof-body-file>
const fs = require('fs');
const path = 'src/data/theorems/Theorems_of_Insert_Node_Function.tex';
const marker = process.argv[2].trim();
const body = fs.readFileSync(process.argv[3], 'utf8').replace(/\r?\n$/, '');
const lines = fs.readFileSync(path, 'utf8').split(/\r?\n/);
const idx = lines.findIndex((l) => l.trim() === marker);
if (idx < 0) throw new Error('marker not found');
let b = idx;
while (!lines[b].includes('\\begin{math}')) b++;
let e = b;
while (!lines[e].includes('\\end{math}')) e++;
const out = [...lines.slice(0, b + 1), ...body.split('\n'), ...lines.slice(e)];
fs.writeFileSync(path, out.join('\n'));
console.log(`replaced lines ${b + 2}..${e} (${e - b - 1} lines) with ${body.split('\n').length}`);
