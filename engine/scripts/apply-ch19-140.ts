import fs from 'fs';
import { checkPath, fingerprint, stepsFor } from './ch19-lab';

function insertAfterLine(tex: string, afterNeedle: string, block: string): string {
  const i = tex.indexOf(afterNeedle);
  if (i < 0) throw new Error('needle not found: ' + afterNeedle.slice(0, 140));
  const lineEnd = tex.indexOf('\n', i + afterNeedle.length);
  const at = lineEnd < 0 ? tex.length : lineEnd + 1;
  return tex.slice(0, at) + block + tex.slice(at);
}

const s = stepsFor(140, 'flat');

// validate paths
{
  const L = s[0]!;
  const R = s[1]!;
  const m1 = L.replace('\\Bb{if(i_1 \\Pu)}{,}{, j_1 \\Pu,}', '\\Bb{if(i_1 \\Pu)}{, i_1 \\Pu,}{, j_1 \\Pu,}');
  const m2 = m1.replace(
    '\\Bb{if(i_1 \\Pu)}{, i_1 \\Pu,}{, j_1 \\Pu,}',
    '\\Bb{if(i_1 \\Pu)}{, i_1 \\Pu,}{, i_1 \\nPu, j_1 \\Pu,}'
  );
  if (checkPath(140, [L, m1, m2], null, false) >= 0) throw new Error('0');
  if (fingerprint(m2) !== fingerprint(R)) throw new Error('0 end');
}
{
  const L = s[2]!;
  const R = s[3]!;
  const m1 = L.replace('\\Bb{if(j_1 \\Pu)}{,}{,}', '\\Bb{if(j_1 \\Pu)}{,}{, j_1 \\nPu,}');
  const m2 = m1.replace('\\Bb{if(j_1 \\Pu)}{,}{, j_1 \\nPu,}', '\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu,}{, j_1 \\nPu,}');
  if (checkPath(140, [L, m1, m2], null, false) >= 0) throw new Error('2');
  if (fingerprint(m2) !== fingerprint(R)) throw new Error('2 end');
}
{
  const L = s[4]!;
  const R = s[5]!;
  const path = [L];
  let cur = L;
  for (const [a, b] of [
    ['{, i_1 \\Pu, j_1 \\Pu,}', '{, i_1 \\Pu, j_1 \\Pu, j_1 \\Pu,}'],
    ['{, i_1 \\Pu, j_1 \\Pu, j_1 \\Pu,}', '{, i_1 \\Pu, i_1 \\Pe j_1, j_1 \\Pu,}'],
    ['{, i_1 \\Pu, i_1 \\Pe j_1, j_1 \\Pu,}', '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}'],
    ['{, i_1 \\Pu, j_1 \\nPu,}', '{, i_1 \\Pu, j_1 \\nPu, j_1 \\nPu,}'],
    ['{, i_1 \\Pu, j_1 \\nPu, j_1 \\nPu,}', '{, i_1 \\Pu, i_1 \\nPe j_1, j_1 \\nPu,}'],
    ['{, i_1 \\Pu, i_1 \\nPe j_1, j_1 \\nPu,}', '{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}'],
    ['{, i_1 \\nPu, j_1 \\Pu,}', '{, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1,}'],
  ] as const) {
    cur = cur.replace(a, b);
    path.push(cur);
  }
  if (checkPath(140, path, null, false) >= 0) throw new Error('4');
  if (fingerprint(path[path.length - 1]!) !== fingerprint(R)) throw new Error('4 end');
}

const texPath = 'src/data/theorems/Rules_of_Number_Equal_Relationship.tex';
let tex = fs.readFileSync(texPath, 'utf8');

// FAIL@4 — after line 996
tex = insertAfterLine(
  tex,
  '\\Rq, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu,}{, i_1 \\Pu, j_1 \\nPu,}, }{, i_1 \\nPu, j_1 \\Pu,}, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{ ,\\Tc c_2,},  \\\\\\\\',
  `\\Rq, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, j_1 \\Pu,}{, i_1 \\Pu, j_1 \\nPu,}, }{, i_1 \\nPu, j_1 \\Pu,}, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{ ,\\Tc c_2,},  \\\\\\\\
\\Rq, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, i_1 \\Pe j_1, j_1 \\Pu,}{, i_1 \\Pu, j_1 \\nPu,}, }{, i_1 \\nPu, j_1 \\Pu,}, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{ ,\\Tc c_2,},  \\\\\\\\
\\Rq, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pu, j_1 \\nPu,}, }{, i_1 \\nPu, j_1 \\Pu,}, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{ ,\\Tc c_2,},  \\\\\\\\
\\Rq, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pu, j_1 \\nPu, j_1 \\nPu,}, }{, i_1 \\nPu, j_1 \\Pu,}, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{ ,\\Tc c_2,},  \\\\\\\\
\\Rq, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pu, i_1 \\nPe j_1, j_1 \\nPu,}, }{, i_1 \\nPu, j_1 \\Pu,}, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{ ,\\Tc c_2,},  \\\\\\\\
\\Rq, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}, }{, i_1 \\nPu, j_1 \\Pu,}, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{ ,\\Tc c_2,},  \\\\\\\\
`
);

// FAIL@2 — only nPu mid (Pu+nPu line already present as next)
tex = insertAfterLine(
  tex,
  '\\Rq, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(i_1 \\Pu)}{, i_1 \\Pu, \\Bb{if(j_1 \\Pu)}{,}{,}, }{, i_1 \\nPu, j_1 \\Pu,}, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,},  \\\\\\\\',
  '\\Rq, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(i_1 \\Pu)}{, i_1 \\Pu, \\Bb{if(j_1 \\Pu)}{,}{, j_1 \\nPu,}, }{, i_1 \\nPu, j_1 \\Pu,}, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,},  \\\\\\\\\n'
);

// FAIL@0 — fill then mid (else nPu mid not needed? path had both; R already has both — insert then-only, next book line is full R)
// Actually path: empty→fill then→fill else=R. Book goes empty→R. Insert fill-then only.
tex = insertAfterLine(
  tex,
  ', i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(i_1 \\Pu)}{,}{, j_1 \\Pu,}, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,},\\\\\\\\',
  '\\Rq, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(i_1 \\Pu)}{, i_1 \\Pu,}{, j_1 \\Pu,}, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,},  \\\\\\\\\n'
);

fs.writeFileSync(texPath, tex);
console.log('140 mids applied');
