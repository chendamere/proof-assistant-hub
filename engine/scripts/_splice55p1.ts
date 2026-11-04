import fs from 'fs';

const texPath = 'src/data/theorems/Recursive_Function_Rcpo.tex';
const snippet = fs.readFileSync('engine/scripts/_path55p1.texsnippet', 'utf8').trimEnd();
let tex = fs.readFileSync(texPath, 'utf8');

const p2Marker = ',\\In \\Pn i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2), \\Ri \\\\';
const startMarker = ', i \\nPu, \\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),\\\\\\\\';

const idx = tex.indexOf(p2Marker);
if (idx < 0) throw new Error('p2 marker not found');
const after = tex.indexOf(startMarker, idx);
if (after < 0) throw new Error('start not found at ' + idx);
const concl = tex.indexOf('conclusion:\\\\\\\\', after);
if (concl < 0) throw new Error('concl not found');

const before = tex.slice(0, after);
const afterConcl = tex.slice(concl);
tex = before + snippet + '\n' + afterConcl;
fs.writeFileSync(texPath, tex);
console.log('spliced ok, snippet lines', snippet.split(/\n/).length);
console.log('replaced chars', concl - after);
