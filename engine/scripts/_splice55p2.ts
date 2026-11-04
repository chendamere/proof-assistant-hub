import fs from 'fs';

const texPath = 'src/data/theorems/Recursive_Function_Rcpo.tex';
const snippet = fs.readFileSync('engine/scripts/_path55p2.texsnippet', 'utf8').trimEnd();
let tex = fs.readFileSync(texPath, 'utf8');

const p2Marker = ', \\In \\Pn i, IsCpo(i;r), IsCpo(j;r), Rcpo(i;r), Rcpo(j;r),\\\\\\\\';
const startMarker = ', i \\nPu, \\In \\Ps i, IsCpo(i;r), IsCpo(j;r), Rcpo(i;r), Rcpo(j;r),\\\\\\\\';

const idx = tex.indexOf(p2Marker);
if (idx < 0) throw new Error('p2 marker not found');
const after = tex.indexOf(startMarker, idx);
if (after < 0) throw new Error('start not found');
const concl = tex.indexOf('conclusion:\\\\\\\\', after);
if (concl < 0) throw new Error('concl not found');

tex = tex.slice(0, after) + snippet + '\n' + tex.slice(concl);
fs.writeFileSync(texPath, tex);
console.log('spliced p2, lines', snippet.split(/\n/).length, 'replaced', concl - after);
