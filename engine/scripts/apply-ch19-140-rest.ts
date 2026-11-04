import fs from 'fs';
import { checkPath, fingerprint, stepsFor, just } from './ch19-lab';

function insertAfterLine(tex: string, afterNeedle: string, block: string): string {
  const i = tex.indexOf(afterNeedle);
  if (i < 0) throw new Error('needle not found: ' + afterNeedle.slice(0, 120));
  const lineEnd = tex.indexOf('\n', i + afterNeedle.length);
  const at = lineEnd < 0 ? tex.length : lineEnd + 1;
  return tex.slice(0, at) + block + tex.slice(at);
}

const s = stepsFor(140, 'flat');
const rq = (body: string) =>
  `\\Rq, ${body.replace(/^,/, '').trim().replace(/,$/, '')},  \\\\\\\\\n`;

// --- validate & collect mids ---

// 15
const p15 = [
  s[15]!,
  `, \\Bb{if(i_1 \\Pu)}{, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, \\Tc c_1, }{, i_1 \\Pu, j_1 \\nPu, \\Tc c_2,}, }{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\Pu, \\Tc c_1,},`,
  s[16]!,
];
if (checkPath(140, p15, null, false) >= 0) throw new Error('15');

// 20
const p20 = [
  s[20]!,
  s[20]!.replace(
    '\\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu, j_1 \\Pu, }{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu, j_1 \\nPu,}, }{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\Pu,}',
    '\\Bb{if(i_1 \\Pu)}{, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, }{, i_1 \\Pu, j_1 \\nPu,}, }{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\Pu,}'
  ),
  s[21]!,
];
if (checkPath(140, p20, null, false) >= 0) throw new Error('20');

// 21
const p21 = [
  s[21]!,
  s[21]!.replace(
    '\\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, }{, i_1 \\Pu, j_1 \\nPu,}',
    'i_1 \\Pu, \\Bb{if(j_1 \\Pu)}{, j_1 \\Pu, }{, j_1 \\nPu,}'
  ),
  s[22]!,
];
if (checkPath(140, p21, null, false) >= 0) throw new Error('21');

// 22
const p22 = [
  s[22]!,
  s[22]!.replace(
    '{, i_1 \\Pu, \\Bb{if(j_1 \\Pu)}{, j_1 \\Pu, }{, j_1 \\nPu,}, }',
    '{, \\Bb{if(j_1 \\Pu)}{, j_1 \\Pu, }{, j_1 \\nPu,}, }'
  ),
];
p22.push(p22[1]!.replace('\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu, }{, j_1 \\nPu,}', '\\Bb{if(j_1 \\Pu)}{,}{, j_1 \\nPu,}'));
p22.push(p22[2]!.replace('\\Bb{if(j_1 \\Pu)}{,}{, j_1 \\nPu,}', '\\Bb{if(j_1 \\Pu)}{,}{,}'));
p22.push(p22[3]!.replace('{, \\Bb{if(j_1 \\Pu)}{,}{,}, }', '{,}'));
if (fingerprint(p22[4]!) !== fingerprint(s[23]!)) throw new Error('22 end');
if (checkPath(140, p22, null, false) >= 0) throw new Error('22');

console.log('15/20/21/22 paths ok');

// For 16 and 19 - long paths; build programmatically like probes
function build16(): string[] {
  const L = s[16]!;
  let cur = L;
  const path = [cur];
  const steps: [string, string][] = [
    [
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu, j_1 \\Pu, \\Tc c_1, }',
      '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_1 \\Pu, \\Tc c_1, }',
    ],
    [
      '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_1 \\Pu, \\Tc c_1, }',
      '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_1 \\Pu, \\Tc c_1, }',
    ],
    [
      '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_1 \\Pu, \\Tc c_1, }',
      '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_2 \\Pu, \\Tc c_1, }',
    ],
    [
      '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_2 \\Pu, \\Tc c_1, }',
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\Pu, \\Tc c_1, }',
    ],
    [
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu, j_1 \\nPu, \\Tc c_2, }',
      '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_1 \\nPu, \\Tc c_2, }',
    ],
    [
      '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_1 \\nPu, \\Tc c_2, }',
      '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_1 \\nPu, \\Tc c_2, }',
    ],
    [
      '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_1 \\nPu, \\Tc c_2, }',
      '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_2 \\nPu, \\Tc c_2, }',
    ],
    [
      '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_2 \\nPu, \\Tc c_2, }',
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\nPu, \\Tc c_2, }',
    ],
    [
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\Pu, \\Tc c_1,}',
      '{, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_1 \\Pu, \\Tc c_1,}',
    ],
    [
      '{, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_1 \\Pu, \\Tc c_1,}',
      '{, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, j_1 \\Pu, \\Tc c_1,}',
    ],
    [
      '{, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, j_1 \\Pu, \\Tc c_1,}',
      '{, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, j_2 \\Pu, \\Tc c_1,}',
    ],
    [
      '{, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, j_2 \\Pu, \\Tc c_1,}',
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_2 \\Pu, \\Tc c_1,}',
    ],
  ];
  for (const [a, b] of steps) {
    let a2 = a;
    let b2 = b;
    if (!cur.includes(a2)) {
      a2 = a.replace(', }', ',}');
      b2 = b.replace(', }', ',}');
    }
    if (!cur.includes(a2)) throw new Error('16 missing ' + a2);
    cur = cur.replace(a2, b2);
    path.push(cur);
  }
  if (fingerprint(cur) !== fingerprint(s[17]!)) throw new Error('16 end');
  if (checkPath(140, path, null, false) >= 0) throw new Error('16 path');
  return path;
}

const p16 = build16();
console.log('16 ok', p16.length);

// Apply tex inserts bottom-up for shorter ones first; 16/19 are long - insert mid lines

const texPath = 'src/data/theorems/Rules_of_Number_Equal_Relationship.tex';
let tex = fs.readFileSync(texPath, 'utf8');

function bookLine(step: string): string {
  // steps from table start with comma; book uses \Rq,
  let body = step.trim();
  if (body.startsWith(',')) body = body.slice(1).trim();
  if (body.endsWith(',')) body = body.slice(0, -1).trim();
  return `\\Rq, ${body},  \\\\\\\\`;
}

// Helper: insert mids after a needle that equals the L step's book form
function insertMids(afterStep: string, mids: string[]) {
  // Find book line containing distinctive substring of afterStep
  const key = afterStep.replace(/^,/, '').trim().slice(0, 80);
  const idx = tex.indexOf(key);
  if (idx < 0) throw new Error('key not in tex: ' + key.slice(0, 60));
  // find start of line
  const lineStart = tex.lastIndexOf('\n', idx) + 1;
  const lineEnd = tex.indexOf('\n', idx);
  const needle = tex.slice(lineStart, lineEnd);
  const block = mids.map(bookLine).join('\n') + '\n';
  tex = insertAfterLine(tex, needle, block);
}

// 22 mids (before R)
insertMids(s[22]!, p22.slice(1, -1));
// 21
insertMids(s[21]!, p21.slice(1, -1));
// 20
insertMids(s[20]!, p20.slice(1, -1));
// 16 - all intermediate
insertMids(s[16]!, p16.slice(1, -1));
// 15
insertMids(s[15]!, p15.slice(1, -1));

fs.writeFileSync(texPath, tex);
console.log('applied 15/16/20/21/22; 19 next');
