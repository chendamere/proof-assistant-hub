import fs from 'fs';

const texPath = 'src/data/theorems/Function_Cpo.tex';
const frag = fs.readFileSync('out/ch26-38-base-premise1.tex', 'utf8').replace(/\s+$/, '');
let tex = fs.readFileSync(texPath, 'utf8');

// Find the SECOND "premise 1" (thm 38) — first is earlier theorem
const marker = 'premise \\; 1:\\\\';
const first = tex.indexOf(marker);
const second = tex.indexOf(marker, first + 1);
if (second < 0) throw new Error('no second premise 1');
const bodyStart = second + marker.length;
// skip leading newline
const start = tex[bodyStart] === '\n' ? bodyStart + 1 : bodyStart;

const endMarker = 'premise \\; 2:\\\\';
const e = tex.indexOf(endMarker, start);
if (e < 0) throw new Error('no premise 2 after');

const newTex = tex.slice(0, start) + frag + '\n' + tex.slice(e);
fs.writeFileSync(texPath, newTex);
console.log('patched premise1 lines', frag.split('\n').length);
console.log('around junction:');
const j = newTex.indexOf(endMarker, start);
console.log(newTex.slice(j - 120, j + 40));
