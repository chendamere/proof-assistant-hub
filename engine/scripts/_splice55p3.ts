import fs from 'fs';

const texPath = 'src/data/theorems/Recursive_Function_Rcpo.tex';
const snippet = fs.readFileSync('engine/scripts/_path55p3.texsnippet', 'utf8').trimEnd();
let tex = fs.readFileSync(texPath, 'utf8');

// Unique markers for thm55 proofIdx 3 (r1/r2 dual Rcpo then-block)
const premise2End =
  ',\\In \\Pn i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1), \\Ri \\\\';
const startMarker =
  ', i \\nPu, \\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),\\\\\\\\';

const idx = tex.indexOf(premise2End);
if (idx < 0) throw new Error('premise2 end not found');
const after = tex.indexOf(startMarker, idx);
if (after < 0) throw new Error('start not found after premise2');
const concl = tex.indexOf('conclusion:\\\\\\\\', after);
if (concl < 0) throw new Error('concl not found');

tex = tex.slice(0, after) + snippet + '\n' + tex.slice(concl);
fs.writeFileSync(texPath, tex);
console.log('spliced p3, snippet lines', snippet.split(/\n/).length, 'replaced chars', concl - after);
