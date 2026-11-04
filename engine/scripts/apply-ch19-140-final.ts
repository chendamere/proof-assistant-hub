import fs from 'fs';
import { checkPath, fingerprint, stepsFor } from './ch19-lab';

function insertAfterExact(tex: string, needle: string, block: string): string {
  const i = tex.indexOf(needle);
  if (i < 0) throw new Error('needle not found: ' + needle.slice(0, 100));
  // ensure unique
  const j = tex.indexOf(needle, i + 1);
  if (j >= 0) throw new Error('needle not unique: ' + needle.slice(0, 80));
  const lineEnd = tex.indexOf('\n', i + needle.length);
  const at = lineEnd < 0 ? tex.length : lineEnd + 1;
  return tex.slice(0, at) + block + tex.slice(at);
}

function bookRq(step: string): string {
  let body = step.trim();
  if (body.startsWith(',')) body = body.slice(1).trim();
  if (body.endsWith(',')) body = body.slice(0, -1).trim();
  return `\\Rq, ${body},  \\\\\\\\`;
}

const s = stepsFor(140, 'flat');

// --- validate paths ---

const p15 = [
  s[15]!,
  `, \\Bb{if(i_1 \\Pu)}{, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, \\Tc c_1, }{, i_1 \\Pu, j_1 \\nPu, \\Tc c_2,}, }{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\Pu, \\Tc c_1,},`,
  s[16]!,
];
if (checkPath(140, p15, null, false) >= 0) throw new Error('15');

const p20 = [
  s[20]!,
  s[20]!.replace(
    '\\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu, j_1 \\Pu, }{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu, j_1 \\nPu,}, }{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\Pu,}',
    '\\Bb{if(i_1 \\Pu)}{, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, }{, i_1 \\Pu, j_1 \\nPu,}, }{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\Pu,}'
  ),
  s[21]!,
];
if (checkPath(140, p20, null, false) >= 0) throw new Error('20');

const p21 = [
  s[21]!,
  s[21]!.replace(
    '\\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, }{, i_1 \\Pu, j_1 \\nPu,}',
    'i_1 \\Pu, \\Bb{if(j_1 \\Pu)}{, j_1 \\Pu, }{, j_1 \\nPu,}'
  ),
  s[22]!,
];
if (checkPath(140, p21, null, false) >= 0) throw new Error('21');

const p22: string[] = [s[22]!];
{
  let cur = s[22]!;
  cur = cur.replace(
    '{, i_1 \\Pu, \\Bb{if(j_1 \\Pu)}{, j_1 \\Pu, }{, j_1 \\nPu,}, }',
    '{, \\Bb{if(j_1 \\Pu)}{, j_1 \\Pu, }{, j_1 \\nPu,}, }'
  );
  p22.push(cur);
  cur = cur.replace('\\Bb{if(j_1 \\Pu)}{, j_1 \\Pu, }{, j_1 \\nPu,}', '\\Bb{if(j_1 \\Pu)}{,}{, j_1 \\nPu,}');
  p22.push(cur);
  cur = cur.replace('\\Bb{if(j_1 \\Pu)}{,}{, j_1 \\nPu,}', '\\Bb{if(j_1 \\Pu)}{,}{,}');
  p22.push(cur);
  cur = cur.replace('{, \\Bb{if(j_1 \\Pu)}{,}{,}, }', '{,}');
  p22.push(cur);
}
if (fingerprint(p22[p22.length - 1]!) !== fingerprint(s[23]!)) throw new Error('22 end');
if (checkPath(140, p22, null, false) >= 0) throw new Error('22');

function build16(): string[] {
  const path = [s[16]!];
  let cur = s[16]!;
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
    if (!cur.includes(a2)) throw new Error('16 miss ' + a2.slice(0, 50));
    cur = cur.replace(a2, b2);
    path.push(cur);
  }
  if (fingerprint(cur) !== fingerprint(s[17]!)) throw new Error('16 end');
  if (checkPath(140, path, null, false) >= 0) throw new Error('16');
  return path;
}

function build19(): string[] {
  const path = [s[19]!];
  let cur = s[19]!;
  const ops: [string, string][] = [
    [
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_2 \\Pu, i_2 \\Pe j_2,}',
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_2 \\Pu,}',
    ],
    [
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\Pu, i_2 \\Pe j_2, }',
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, i_2 \\Pe j_2, j_2 \\Pu, }',
    ],
    [
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, i_2 \\Pe j_2, j_2 \\Pu, }',
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\Pu, j_2 \\Pu, }',
    ],
    [
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\Pu, j_2 \\Pu, }',
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\Pu, }',
    ],
    [
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\nPu, i_2 \\nPe j_2,}',
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, i_2 \\nPe j_2, j_2 \\nPu,}',
    ],
    [
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, i_2 \\nPe j_2, j_2 \\nPu,}',
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\nPu, j_2 \\nPu,}',
    ],
    [
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\nPu, j_2 \\nPu,}',
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\nPu,}',
    ],
    [
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\Pu, }',
      '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_2 \\Pu, }',
    ],
    [
      '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_2 \\Pu, }',
      '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_2 \\Pu, }',
    ],
    [
      '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_2 \\Pu, }',
      '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_1 \\Pu, }',
    ],
    [
      '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_1 \\Pu, }',
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu, j_1 \\Pu, }',
    ],
    [
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\nPu,}',
      '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_2 \\nPu,}',
    ],
    [
      '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_2 \\nPu,}',
      '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_2 \\nPu,}',
    ],
    [
      '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_2 \\nPu,}',
      '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_1 \\nPu,}',
    ],
    [
      '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_1 \\nPu,}',
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu, j_1 \\nPu,}',
    ],
    [
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_2 \\Pu,}',
      '{, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, j_2 \\Pu,}',
    ],
    [
      '{, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, j_2 \\Pu,}',
      '{, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_2 \\Pu,}',
    ],
    [
      '{, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_2 \\Pu,}',
      '{, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_1 \\Pu,}',
    ],
    [
      '{, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_1 \\Pu,}',
      '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\Pu,}',
    ],
  ];
  for (const [a, b] of ops) {
    let a2 = a;
    let b2 = b;
    if (!cur.includes(a2)) {
      a2 = a.replace(', }', ',}');
      b2 = b.replace(', }', ',}');
    }
    if (!cur.includes(a2)) throw new Error('19 miss ' + a.slice(0, 50));
    cur = cur.replace(a2, b2);
    path.push(cur);
  }
  if (fingerprint(cur) !== fingerprint(s[20]!)) throw new Error('19 end');
  if (checkPath(140, path, null, false) >= 0) throw new Error('19');
  return path;
}

const p16 = build16();
const p19 = build19();
console.log('all paths validated', {
  p15: p15.length,
  p16: p16.length,
  p19: p19.length,
  p20: p20.length,
  p21: p21.length,
  p22: p22.length,
});

const texPath = 'src/data/theorems/Rules_of_Number_Equal_Relationship.tex';
let tex = fs.readFileSync(texPath, 'utf8');

// Exact book-line anchors from the current proof block (unique within file).
// Insert bottom-up so earlier needles stay at first occurrence.

const jobs: { needle: string; mids: string[] }[] = [
  // 22: after line 849 L, before final R (850)
  {
    needle:
      '\\Rq, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(i_1 \\Pu)}{, i_1 \\Pu, \\Bb{if(j_1 \\Pu)}{, j_1 \\Pu, }{, j_1 \\nPu,}, }{, j_1 \\Pu,},  \\Bb{if(i_2 \\Pe j_2)}{, \\Tc c_1, }{, \\Tc c_2,}, \\\\\\\\',
    mids: p22.slice(1, -1),
  },
  // 21: after line 848
  {
    needle:
      '\\Rq, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, }{, i_1 \\Pu, j_1 \\nPu,}, }{, i_1 \\nPu, j_1 \\Pu,},  \\Bb{if(i_2 \\Pe j_2)}{, \\Tc c_1, }{, \\Tc c_2,}, \\\\\\\\',
    mids: p21.slice(1, -1),
  },
  // 20: after the SECOND line of the multiline L (847), which ends the step
  {
    needle: '\\Bb{if(i_2 \\Pe j_2)}{, \\Tc c_1, }{, \\Tc c_2,}, \\\\\\\\',
    // This appears twice (845 and 847). Prefer the later one by searching from after 844's distinctive start.
    mids: p20.slice(1, -1),
    // handled specially below
  } as any,
  // 19: after second line of multiline L (845)
  // 16: after line 841
  {
    needle:
      '\\Rq, \\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu, j_1 \\Pu, \\Tc c_1, }{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu, j_1 \\nPu, \\Tc c_2,}, }{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\Pu, \\Tc c_1,},  \\\\\\\\',
    mids: p16.slice(1, -1),
  },
  // 15: after line 840
  {
    needle:
      '\\Rq, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, \\Tc c_1, }{, i_1 \\Pu, j_1 \\nPu, \\Tc c_2,}, }{, i_1 \\nPu, j_1 \\Pu, \\Tc c_1,},  \\\\\\\\',
    mids: p15.slice(1, -1),
  },
];

// Do 22, 21 with unique needles first
for (const job of [jobs[0]!, jobs[1]!]) {
  const block = job.mids.map(bookRq).join('\n') + '\n';
  console.log('insert', job.mids.length, 'after', job.needle.slice(0, 60));
  tex = insertAfterExact(tex, job.needle, block);
}

// 20: find the L that starts with outer Bb and Pu arms WITHOUT Pe/Tc inside (line 846-847)
{
  const marker =
    '\\Rq, \\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu, j_1 \\Pu, }{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu, j_1 \\nPu,}, }{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\Pu,},\\\\\\';
  const i = tex.indexOf(marker);
  if (i < 0) throw new Error('20 marker missing');
  // insert after the following Bb{if(i_2 Pe j_2)} line
  const afterMarker = i + marker.length;
  const bbLine = '\\Bb{if(i_2 \\Pe j_2)}{, \\Tc c_1, }{, \\Tc c_2,}, \\\\\\\\';
  const bi = tex.indexOf(bbLine, afterMarker);
  if (bi < 0) throw new Error('20 bb line missing');
  const lineEnd = tex.indexOf('\n', bi + bbLine.length);
  const at = lineEnd < 0 ? tex.length : lineEnd + 1;
  const block = p20.slice(1, -1).map(bookRq).join('\n') + '\n';
  console.log('insert', p20.length - 2, 'for 20');
  tex = tex.slice(0, at) + block + tex.slice(at);
}

// 19: after multiline L ending at first Bb{if(i_2 Pe j_2)} after the Pe-inside arms (844-845)
{
  const marker =
    '\\Rq, \\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\Pu, i_2 \\Pe j_2, }{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\nPu, i_2 \\nPe j_2,}, }{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_2 \\Pu, i_2 \\Pe j_2,},\\\\\\';
  const i = tex.indexOf(marker);
  if (i < 0) throw new Error('19 marker missing');
  const afterMarker = i + marker.length;
  const bbLine = '\\Bb{if(i_2 \\Pe j_2)}{, \\Tc c_1, }{, \\Tc c_2,}, \\\\\\\\';
  const bi = tex.indexOf(bbLine, afterMarker);
  if (bi < 0) throw new Error('19 bb line missing');
  const lineEnd = tex.indexOf('\n', bi + bbLine.length);
  const at = lineEnd < 0 ? tex.length : lineEnd + 1;
  const block = p19.slice(1, -1).map(bookRq).join('\n') + '\n';
  console.log('insert', p19.length - 2, 'for 19');
  tex = tex.slice(0, at) + block + tex.slice(at);
}

// 16 then 15
for (const job of [jobs[3]!, jobs[4]!]) {
  const block = job.mids.map(bookRq).join('\n') + '\n';
  console.log('insert', job.mids.length, 'after', job.needle.slice(0, 60));
  tex = insertAfterExact(tex, job.needle, block);
}

fs.writeFileSync(texPath, tex);
console.log('done');
