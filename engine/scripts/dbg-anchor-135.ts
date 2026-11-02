import fs from 'fs';
import { normalizeSpacing, stripDisplayIfConditions } from '../src/inferenceRules/utils';

function ensure(s: string) {
  let t = normalizeSpacing(stripDisplayIfConditions(s)).trim();
  if (!t.startsWith(',')) t = ',' + t;
  if (!t.endsWith(',')) t = t + ',';
  return t;
}
function fingerprint(expr: string): string {
  return ensure(expr)
    .replace(/,\s+/g, ',')
    .replace(/\s+,/g, ',')
    .replace(/\{\s+/g, '{')
    .replace(/\s+\}/g, '}')
    .replace(/\s+/g, ' ')
    .trim();
}

const lines = fs
  .readFileSync('src/data/theorems/Rules_of_Relationship_of_Subnode.tex', 'utf8')
  .split(/\r?\n/);
for (let i = 805; i <= 812; i++) console.log(i + 1, JSON.stringify(lines[i]));

const want =
  ',i \\Pb j,\\Bb{j \\Pc t}{,\\Ot n,n \\Pu,\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,},}{,i \\Od n,n \\nPu,\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,},},';
console.log('WANT', fingerprint(want));

const raw = lines[808]!.replace(/^\s*\\Rq\s*/, '').replace(/\\+\s*$/, '');
console.log('RAW ', raw);
console.log('GOT ', fingerprint(raw));
console.log('EQ', fingerprint(want) === fingerprint(raw));

// also try all Rq fingerprints near 790-815
for (let i = 790; i < 815; i++) {
  if (!/\\Rq/.test(lines[i]!)) continue;
  const buf: string[] = [];
  let jn = i;
  while (jn < lines.length) {
    const l = lines[jn]!;
    if (jn > i && (/\\end\{math\}/.test(l) || /\\Rq/.test(l))) break;
    buf.push(l.replace(/^\s*\\Rq\s*/, '').replace(/\\+\s*$/, ''));
    const continues = /\\+\s*$/.test(l);
    jn++;
    if (!continues) break;
    if (jn < lines.length && /\\Rq/.test(lines[jn]!)) break;
  }
  const fp = fingerprint(buf.join(' '));
  console.log('line', i + 1, '->', jn, fp.slice(0, 90));
}
