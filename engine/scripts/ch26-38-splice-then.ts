import fs from 'fs';

const texPath = 'src/data/theorems/Function_Cpo.tex';
const frag = fs.readFileSync('out/ch26-38-then-premise2.tex', 'utf8').replace(/\s+$/, '');
let tex = fs.readFileSync(texPath, 'utf8');

// Second "premise 2" is thm 38 then — but premise 2 starts with a one-liner hyp Rq then the path.
// Structure:
//   premise \; 2:\\
//   ,\In \Pn ... \Rq ,\In \Pn ... \Ri \\
//   ,r_1 \nPu, ...   <-- then steps start here
//   \Rq,...
//   ...
//   \end{math}

const p2marker = 'premise \\; 2:\\\\';
const first = tex.indexOf(p2marker);
const second = tex.indexOf(p2marker, first + 1);
if (second < 0) throw new Error('no second premise 2');

// Find the then-steps start: line after the hyp one-liner (contains \Ri)
const afterP2 = second + p2marker.length;
const ri = tex.indexOf('\\Ri', afterP2);
if (ri < 0) throw new Error('no Ri');
const afterRiLine = tex.indexOf('\n', ri);
if (afterRiLine < 0) throw new Error('no newline after Ri');
const bodyStart = afterRiLine + 1; // start of `,r_1 \nPu,...`

const endMath = tex.indexOf('\\end{math}', bodyStart);
if (endMath < 0) throw new Error('no end math');

const newTex = tex.slice(0, bodyStart) + frag + '\n' + tex.slice(endMath);
fs.writeFileSync(texPath, newTex);
console.log('patched then lines', frag.split('\n').length);
console.log('tail junction:\n', newTex.slice(endMath - 100, endMath + 30));
