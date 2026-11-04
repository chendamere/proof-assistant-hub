import fs from 'fs';
import { checkPath, ensure, fingerprint, stepsFor } from './ch19-lab';

function insertAfterLine(tex: string, afterNeedle: string, block: string): string {
  const i = tex.indexOf(afterNeedle);
  if (i < 0) throw new Error('needle not found: ' + afterNeedle.slice(0, 100));
  const lineEnd = tex.indexOf('\n', i + afterNeedle.length);
  const at = lineEnd < 0 ? tex.length : lineEnd + 1;
  return tex.slice(0, at) + block + tex.slice(at);
}

const s = stepsFor(139, 'flat');
const L = s[17]!;
const R = s[18]!;
const m1 = L.replace('{,j_0 \\Pu, j_0 \\nPu, i_0 \\Pe j_0,}', '{,j_0 \\Pu, i_0 \\Pe j_0, j_0 \\nPu,}');
const m2 = m1.replace('{,j_0 \\Pu, i_0 \\Pe j_0, j_0 \\nPu,}', '{, i_0 \\Pe j_0, j_0 \\Pu, j_0 \\nPu,}');
const m3 = m2.replace('{, i_0 \\Pe j_0, j_0 \\Pu, j_0 \\nPu,}', '{, i_0 \\Pe j_0, \\Or,}');
const m4 = m3.replace('{, i_0 \\Pe j_0, \\Or,}', '{, \\Or,}');
if (checkPath(139, [L, m1, m2, m3, m4], null, true) >= 0) throw new Error('139 s17 path fail');
if (fingerprint(m4) !== fingerprint(R)) throw new Error('m4 != R: ' + ensure(m4) + ' vs ' + ensure(R));

const texPath = 'src/data/theorems/Rules_of_Number_Equal_Relationship.tex';
let tex = fs.readFileSync(texPath, 'utf8');

const needle =
  '\\Rq,  i \\Oc i_0, j \\Oc j_0,\\Bb{if(j_0 \\Pu)}{,j_0 \\Pu, j_0 \\nPu, i_0 \\Pe j_0,}{, i_0 \\nPu, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}, i_0 \\Os, j_0 \\Os,  \\\\\\\\';

const block = `\\Rq,  i \\Oc i_0, j \\Oc j_0,\\Bb{if(j_0 \\Pu)}{,j_0 \\Pu, i_0 \\Pe j_0, j_0 \\nPu,}{, i_0 \\nPu, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}, i_0 \\Os, j_0 \\Os,  \\\\\\\\
\\Rq,  i \\Oc i_0, j \\Oc j_0,\\Bb{if(j_0 \\Pu)}{, i_0 \\Pe j_0, j_0 \\Pu, j_0 \\nPu,}{, i_0 \\nPu, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}, i_0 \\Os, j_0 \\Os,  \\\\\\\\
\\Rq,  i \\Oc i_0, j \\Oc j_0,\\Bb{if(j_0 \\Pu)}{, i_0 \\Pe j_0, \\Or,}{, i_0 \\nPu, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}, i_0 \\Os, j_0 \\Os,  \\\\\\\\
`;

if (!tex.includes(needle)) throw new Error('L17 needle missing');
tex = insertAfterLine(tex, needle, block);
fs.writeFileSync(texPath, tex);
console.log('139 s17 Or-fold mids applied');
