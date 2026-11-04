/**
 * Rebuild all 139 mids against current n=24 proof. Insert bottom-up.
 */
import fs from 'fs';
import { fingerprint, stepsFor, just } from './ch19-lab';

function insertAfterExact(tex: string, needle: string, block: string): string {
  const i = tex.indexOf(needle);
  if (i < 0) throw new Error('needle not found: ' + needle.slice(0, 120));
  if (tex.indexOf(needle, i + 1) >= 0) throw new Error('not unique: ' + needle.slice(0, 80));
  const lineEnd = tex.indexOf('\n', i + needle.length);
  const at = lineEnd < 0 ? tex.length : lineEnd + 1;
  return tex.slice(0, at) + block + tex.slice(at);
}

function bookRq(step: string): string {
  let body = step.trim();
  if (body.startsWith(',')) body = body.slice(1).trim();
  if (body.endsWith(',')) body = body.slice(0, -1).trim();
  return `\\Rq,  ${body},  \\\\\\\\`;
}

function build(label: string, L: string, R: string, ops: [string, string][]): string[] {
  const path = [L];
  let cur = L;
  for (const [a, b] of ops) {
    if (!cur.includes(a)) throw new Error(label + ' miss ' + a.slice(0, 60));
    const next = cur.replace(a, b);
    if (!just(139, cur, next)) throw new Error(label + ' FAIL ' + a.slice(0, 40));
    cur = next;
    path.push(cur);
  }
  if (fingerprint(cur) !== fingerprint(R)) throw new Error(label + ' end');
  console.log(label, 'ok', path.length - 2, 'mids');
  return path;
}

const s = stepsFor(139, 'flat');

const p1 = build('1', s[1]!, s[2]!, [
  [', i_0 \\Os, j_0 \\Os, i \\nPu,', ', i_0 \\Os, i \\nPu, j_0 \\Os,'],
  [', i_0 \\Os, i \\nPu, j_0 \\Os,', ', i \\nPu, i_0 \\Os, j_0 \\Os,'],
  [', i_0 \\Pe j_0, i \\nPu, i_0 \\Os,', ', i \\nPu, i_0 \\Pe j_0, i_0 \\Os,'],
  [', Rc(i_0; j_0), i \\nPu,', ', i \\nPu, Rc(i_0; j_0),'],
  [', j \\Oc j_0, i \\nPu,', ', i \\nPu, j \\Oc j_0,'],
]);

const p4 = [s[4]!, s[4]!.replace(', i \\Ps i_0, i_0 \\nPu,', ', i_0 \\nPu,'), s[5]!];
if (!just(139, p4[0]!, p4[1]!) || !just(139, p4[1]!, p4[2]!)) throw new Error('4');
console.log('4 ok');

const p8 = build('8', s[8]!, s[9]!, [
  ['{, i_0 \\nPu, i_0 \\Pe j_0,}', '{, i_0 \\Pe j_0, i_0 \\nPu,}'],
  ['{, i_0 \\Pe j_0, i_0 \\nPu,}', '{, i_0 \\Pe j_0, j_0 \\nPu,}'],
  ['{, i_0 \\Pe j_0, j_0 \\nPu,}', '{, j_0 \\nPu, i_0 \\Pe j_0,}'],
]);

const p10 = build('10', s[10]!, s[11]!, [
  ['{,j_0 \\Pu, j_0 \\nPu, i_0 \\Pe j_0,}', '{,j_0 \\Pu, i_0 \\Pe j_0, j_0 \\nPu,}'],
  ['{,j_0 \\Pu, i_0 \\Pe j_0, j_0 \\nPu,}', '{, i_0 \\Pe j_0, j_0 \\Pu, j_0 \\nPu,}'],
  ['{, i_0 \\Pe j_0, j_0 \\Pu, j_0 \\nPu,}', '{, i_0 \\Pe j_0, \\Or,}'],
  ['{, i_0 \\Pe j_0, \\Or,}', '{, \\Or,}'],
]);

const p14 = build('14', s[14]!, s[15]!, [
  ['{, \\Or,}', '{, i_0 \\Pe j_0, \\Or,}'],
  ['{, i_0 \\Pe j_0, \\Or,}', '{, i_0 \\Pe j_0, i_0 \\Pu, i_0 \\nPu,}'],
  ['{, i_0 \\Pe j_0, i_0 \\Pu, i_0 \\nPu,}', '{, i_0 \\Pu, i_0 \\Pe j_0, i_0 \\nPu,}'],
  ['{, i_0 \\Pu, i_0 \\Pe j_0, i_0 \\nPu,}', '{, i_0 \\Pu, i_0 \\nPu, i_0 \\Pe j_0,}'],
]);

const p15 = build('15', s[15]!, s[16]!, [
  ['{,i_0 \\Pu, i_0 \\nPu, i_0 \\Pe j_0,}', '{,i_0 \\Pu, i_0 \\Pe j_0, i_0 \\nPu,}'],
  ['{,i_0 \\Pu, i_0 \\Pe j_0, i_0 \\nPu,}', '{,i_0 \\Pu, i_0 \\Pe j_0, j_0 \\nPu,}'],
  ['{,i_0 \\Pu, i_0 \\Pe j_0, j_0 \\nPu,}', '{,i_0 \\Pu, j_0 \\nPu, i_0 \\Pe j_0,}'],
]);

const p16 = build('16', s[16]!, s[17]!, [
  ['{,i_0 \\Pu, j_0 \\nPu, i_0 \\Pe j_0,}', '{, j_0 \\nPu, i_0 \\Pu, i_0 \\Pe j_0,}'],
  [
    '\\Bb{if(i_0 \\Pu)}{, j_0 \\nPu, i_0 \\Pu, i_0 \\Pe j_0,}{, j_0 \\nPu, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}',
    'j_0 \\nPu, \\Bb{if(i_0 \\Pu)}{, i_0 \\Pu, i_0 \\Pe j_0,}{, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}',
  ],
  [
    '\\Bb{if(i_0 \\Pu)}{, i_0 \\Pu, i_0 \\Pe j_0,}{, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}, i_0 \\Os',
    '\\Bb{if(i_0 \\Pu)}{, i_0 \\Pu,}{, i_0 \\On, j_0 \\On, Rc(i_0; j_0),}, i_0 \\Pe j_0, i_0 \\Os',
  ],
]);

const p21 = [
  s[21]!,
  `,i \\Oc i_0, j \\Oc j_0, j \\nPu, Rc(i_0; j_0), i_0 \\Pe j_0, i_0 \\Os, j_0 \\Os,`,
  `,i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), j \\nPu, i_0 \\Pe j_0, i_0 \\Os, j_0 \\Os,`,
  `,i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), i_0 \\Pe j_0, j \\nPu, i_0 \\Os, j_0 \\Os,`,
  `,i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), i_0 \\Pe j_0, i_0 \\Os, j \\nPu, j_0 \\Os,`,
  `,i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), i_0 \\Pe j_0, i_0 \\Os, j_0 \\Os, j \\nPu,`,
];
for (let i = 0; i < p21.length - 1; i++) {
  if (!just(139, p21[i]!, p21[i + 1]!)) throw new Error('21@' + i);
}
if (fingerprint(p21[p21.length - 1]!) !== fingerprint(s[22]!)) throw new Error('21 end');
console.log('21 ok');

const texPath = 'src/data/theorems/Rules_of_Number_Equal_Relationship.tex';
let tex = fs.readFileSync(texPath, 'utf8');

const jobs: { needle: string; mids: string[] }[] = [
  {
    needle:
      '\\Rq,  i \\Oc i_0, j \\Oc j_0, j \\Ps j_0,  j \\nPu,  Rc(i_0; j_0), i_0 \\Pe j_0, i_0 \\Os, j_0 \\Os,  \\\\\\\\',
    mids: p21.slice(1, -1),
  },
  {
    needle:
      '\\Rq,  i \\Oc i_0, j \\Oc j_0,\\Bb{if(i_0 \\Pu)}{,i_0 \\Pu, j_0 \\nPu, i_0 \\Pe j_0,}{, j_0 \\nPu, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}, i_0 \\Os, j_0 \\Os,  \\\\\\\\',
    mids: p16.slice(1, -1),
  },
  {
    needle:
      '\\Rq,  i \\Oc i_0, j \\Oc j_0,\\Bb{if(i_0 \\Pu)}{,i_0 \\Pu, i_0 \\nPu, i_0 \\Pe j_0,}{, j_0 \\nPu, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}, i_0 \\Os, j_0 \\Os,  \\\\\\\\',
    mids: p15.slice(1, -1),
  },
  {
    needle:
      '\\Rq,  i \\Oc i_0, j \\Oc j_0,\\Bb{if(i_0 \\Pu)}{, \\Or,}{, j_0 \\nPu, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}, i_0 \\Os, j_0 \\Os,  \\\\\\\\',
    mids: p14.slice(1, -1),
  },
  {
    needle:
      '\\Rq,  i \\Oc i_0, j \\Oc j_0,\\Bb{if(j_0 \\Pu)}{,j_0 \\Pu, j_0 \\nPu, i_0 \\Pe j_0,}{, i_0 \\nPu, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}, i_0 \\Os, j_0 \\Os,  \\\\\\\\',
    mids: p10.slice(1, -1),
  },
  {
    needle:
      '\\Rq,  i \\Oc i_0, j \\Oc j_0,\\Bb{if(j_0 \\Pu)}{, i_0 \\nPu, i_0 \\Pe j_0,}{, i_0 \\nPu, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}, i_0 \\Os, j_0 \\Os,  \\\\\\\\',
    mids: p8.slice(1, -1),
  },
  {
    needle:
      '\\Rq,  i \\Oc i_0, i \\Ps i_0, i_0 \\nPu, j \\Oc j_0, Rc(i_0; j_0), i_0 \\Pe j_0, i_0 \\Os, j_0 \\Os,  \\\\',
    mids: p4.slice(1, -1),
  },
  {
    needle:
      '\\Rq,  i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), i_0 \\Pe j_0, i_0 \\Os, j_0 \\Os, i \\nPu,  \\\\',
    mids: p1.slice(1, -1),
  },
];

for (const job of jobs) {
  const block = job.mids.map(bookRq).join('\n') + '\n';
  console.log('insert', job.mids.length, 'after', job.needle.slice(0, 70));
  tex = insertAfterExact(tex, job.needle, block);
}

fs.writeFileSync(texPath, tex);
console.log('139 rebuilt');
