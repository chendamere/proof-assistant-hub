import fs from 'fs';
import { checkPath, fingerprint, stepsFor } from './ch19-lab';

function insertAfterLine(tex: string, afterNeedle: string, block: string): string {
  const i = tex.indexOf(afterNeedle);
  if (i < 0) throw new Error('needle not found: ' + afterNeedle.slice(0, 120));
  const lineEnd = tex.indexOf('\n', i + afterNeedle.length);
  const at = lineEnd < 0 ? tex.length : lineEnd + 1;
  return tex.slice(0, at) + block + tex.slice(at);
}

const s = stepsFor(140, 'flat');
// Find current FAIL@19 index after previous inserts
const fails: number[] = [];
for (let i = 0; i < s.length - 1; i++) {
  const { just } = await import('./ch19-lab');
  if (!just(140, s[i]!, s[i + 1]!)) fails.push(i);
}
console.log('fails before 19 apply', fails);

// Rebuild 19 path from probe-ch19-140aj — find L that has Pe in arms and Pe Bb i2
const Lidx = fails.find((i) => s[i]!.includes('i_2 \\Pe j_2') && s[i]!.includes('i_2 \\nPe j_2'));
if (Lidx == null) throw new Error('no 19-like fail');
const L = s[Lidx]!;
const R = s[Lidx + 1]!;
console.log('19 at', Lidx);

let cur = L;
const path = [cur];
const go = (a: string, b: string) => {
  let a2 = a;
  let b2 = b;
  if (!cur.includes(a2)) {
    a2 = a.replace(', }', ',}');
    b2 = b.replace(', }', ',}');
  }
  if (!cur.includes(a2)) throw new Error('missing ' + a.slice(0, 50));
  cur = cur.replace(a2, b2);
  path.push(cur);
};

go(
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_2 \\Pu, i_2 \\Pe j_2,}',
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_2 \\Pu,}'
);
go(
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\Pu, i_2 \\Pe j_2, }',
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, i_2 \\Pe j_2, j_2 \\Pu, }'
);
go(
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, i_2 \\Pe j_2, j_2 \\Pu, }',
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\Pu, j_2 \\Pu, }'
);
go(
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\Pu, j_2 \\Pu, }',
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\Pu, }'
);
go(
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\nPu, i_2 \\nPe j_2,}',
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, i_2 \\nPe j_2, j_2 \\nPu,}'
);
go(
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, i_2 \\nPe j_2, j_2 \\nPu,}',
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\nPu, j_2 \\nPu,}'
);
go(
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\nPu, j_2 \\nPu,}',
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\nPu,}'
);
go(
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\Pu, }',
  '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_2 \\Pu, }'
);
go(
  '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_2 \\Pu, }',
  '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_2 \\Pu, }'
);
go(
  '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_2 \\Pu, }',
  '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_1 \\Pu, }'
);
go(
  '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_1 \\Pu, }',
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu, j_1 \\Pu, }'
);
go(
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\nPu,}',
  '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_2 \\nPu,}'
);
go(
  '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_2 \\nPu,}',
  '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_2 \\nPu,}'
);
go(
  '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_2 \\nPu,}',
  '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_1 \\nPu,}'
);
go(
  '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_1 \\nPu,}',
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu, j_1 \\nPu,}'
);
go(
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_2 \\Pu,}',
  '{, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, j_2 \\Pu,}'
);
go(
  '{, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, j_2 \\Pu,}',
  '{, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_2 \\Pu,}'
);
go(
  '{, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_2 \\Pu,}',
  '{, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_1 \\Pu,}'
);
go(
  '{, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_1 \\Pu,}',
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\Pu,}'
);

if (fingerprint(cur) !== fingerprint(R)) throw new Error('19 end mismatch');
if (checkPath(140, path, null, false) >= 0) throw new Error('19 path');

const texPath = 'src/data/theorems/Rules_of_Number_Equal_Relationship.tex';
let tex = fs.readFileSync(texPath, 'utf8');
const key = L.replace(/^,/, '').trim().slice(0, 70);
const idx = tex.indexOf(key);
if (idx < 0) throw new Error('L not in tex');
const lineStart = tex.lastIndexOf('\n', idx) + 1;
const lineEnd = tex.indexOf('\n', idx);
const needle = tex.slice(lineStart, lineEnd);
const block =
  path
    .slice(1, -1)
    .map((step) => {
      let body = step.trim();
      if (body.startsWith(',')) body = body.slice(1).trim();
      if (body.endsWith(',')) body = body.slice(0, -1).trim();
      return `\\Rq, ${body},  \\\\\\\\`;
    })
    .join('\n') + '\n';
tex = insertAfterLine(tex, needle, block);
fs.writeFileSync(texPath, tex);
console.log('19 mids applied', path.length - 2);
