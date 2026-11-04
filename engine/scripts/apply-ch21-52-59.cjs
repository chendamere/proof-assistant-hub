// Replaces the proof blocks of ch21 theorems 52,53,58,59 in the TeX with chains from out/ch21-proofs.json.
const fs = require('fs');
const texPath = 'src/data/theorems/Rules_of_Assign_Operator_Temp_Space.tex';
let tex = fs.readFileSync(texPath, 'utf8');
const crlf = tex.includes('\r\n');
tex = tex.replace(/\r\n/g, '\n');
const proofs = JSON.parse(fs.readFileSync('engine/scripts/out/ch21-proofs.json', 'utf8'));
const heads = {
  52: '\\[, &Fam(i), i \\Oc m, R(m), R(n), m \\Ps n, m \\Os, \\Rq',
  53: '\\[, &Fam(i), j \\Oc m, R(m), R(n), m \\Ps n, m \\Os, \\Rq',
  58: '\\[, &Fam(i), i \\Pc j, \\Rq',
  59: '\\[, &Fam(i), m \\Pc n, \\Rq',
};
for (const [t, head] of Object.entries(heads)) {
  const h = tex.indexOf(head);
  if (h < 0) throw new Error('head not found ' + t);
  if (tex.indexOf(head, h + 1) >= 0) throw new Error('head not unique ' + t);
  const b = tex.indexOf('\\begin{math}', h);
  const e = tex.indexOf('\\end{math}', b);
  const body = proofs[t]
    .map((s, i) => (i === 0 ? '' : '\\Rq') + s + (i === proofs[t].length - 1 ? '' : '\\\\\\\\'))
    .join('\n');
  tex = tex.slice(0, b) + '\\begin{math} \n' + body + '\n' + tex.slice(e);
}
if (crlf) tex = tex.replace(/\n/g, '\r\n');
fs.writeFileSync(texPath, tex);
console.log('ok');
