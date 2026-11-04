import fs from 'fs';
import { stepsFor, checkPath, ensure } from './ch19-lab';

const s = stepsFor(128, 'flat');
const L = s[47]!;
const R = s[48]!;

const f1 = L.replace(
  '\\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Os, j_0 \\Os, \\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_1 \\Os, j_1 \\Os, \\Tc c_3,},}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_2, }',
  'i_0 \\Os, j_0 \\Os, \\Bb{if(i_0 \\Pe j_0)}{, \\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_1 \\Os, j_1 \\Os, \\Tc c_3,},}{, i_1 \\Os, j_1 \\Os, \\Tc c_2, }'
);
let cur = f1;
const mids: string[] = [f1];
const apply = (next: string) => {
  cur = next;
  mids.push(next);
};
apply(cur.replace('Rc(i_1; j_1), i_0 \\Os,', 'i_0 \\Os, Rc(i_1; j_1),'));
apply(cur.replace('Rc(i_1; j_1), j_0 \\Os,', 'j_0 \\Os, Rc(i_1; j_1),'));
apply(cur.replace('j \\Oc j_1, i_0 \\Os,', 'i_0 \\Os, j \\Oc j_1,'));
apply(cur.replace('j \\Oc j_1, j_0 \\Os,', 'j_0 \\Os, j \\Oc j_1,'));
apply(cur.replace('i \\Oc i_1 , i_0 \\Os,', 'i_0 \\Os, i \\Oc i_1 ,'));
apply(cur.replace('i \\Oc i_1 , j_0 \\Os,', 'j_0 \\Os, i \\Oc i_1 ,'));
apply(
  cur
    .replace(
      'i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_0 \\Pe j_0)}{, \\Bb{if(i_1 \\Pe j_1)}',
      'i \\Oc i_1 , j \\Oc j_1, \\Bb{if(i_0 \\Pe j_0)}{, Rc(i_1; j_1), \\Bb{if(i_1 \\Pe j_1)}'
    )
    .replace('{, i_1 \\Os, j_1 \\Os, \\Tc c_2, }', '{, Rc(i_1; j_1), i_1 \\Os, j_1 \\Os, \\Tc c_2, }')
);
apply(
  cur
    .replace(
      'i \\Oc i_1 , j \\Oc j_1, \\Bb{if(i_0 \\Pe j_0)}{, Rc(i_1; j_1), \\Bb{if(i_1 \\Pe j_1)}',
      'i \\Oc i_1 , \\Bb{if(i_0 \\Pe j_0)}{, j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_1 \\Pe j_1)}'
    )
    .replace(
      '{, Rc(i_1; j_1), i_1 \\Os, j_1 \\Os, \\Tc c_2, }',
      '{, j \\Oc j_1, Rc(i_1; j_1), i_1 \\Os, j_1 \\Os, \\Tc c_2, }'
    )
);
apply(
  cur
    .replace(
      'i_0 \\Os, j_0 \\Os, i \\Oc i_1 , \\Bb{if(i_0 \\Pe j_0)}{, j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_1 \\Pe j_1)}',
      'i_0 \\Os, j_0 \\Os, \\Bb{if(i_0 \\Pe j_0)}{, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_1 \\Pe j_1)}'
    )
    .replace(
      '{, j \\Oc j_1, Rc(i_1; j_1), i_1 \\Os, j_1 \\Os, \\Tc c_2, }',
      '{, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), i_1 \\Os, j_1 \\Os, \\Tc c_2, }'
    )
);
apply(
  cur.replace(
    'i_0 \\Os, j_0 \\Os, \\Bb{if(i_0 \\Pe j_0)}{, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_1 \\Os, j_1 \\Os, \\Tc c_3,},}{, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), i_1 \\Os, j_1 \\Os, \\Tc c_2, }',
    '\\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Os, j_0 \\Os, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_1 \\Os, j_1 \\Os, \\Tc c_3,},}{, i_0 \\Os, j_0 \\Os, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), i_1 \\Os, j_1 \\Os, \\Tc c_2, }'
  )
);

const f = checkPath(128, [L, ...mids, R], null, false);
console.log(f < 0 ? 'PATH OK' : 'FAIL@' + f, 'n', mids.length);
if (f >= 0 || ensure(cur) !== ensure(R)) process.exit(1);

function toRqBlock(expr: string): string {
  let e = ensure(expr).slice(1, -1);
  const bb = e.indexOf('\\Bb{');
  if (bb > 0) {
    const head = e.slice(0, bb).replace(/,\s*$/, '');
    return `\\Rq, ${head}, \\\\\\\\\\\\\n${e.slice(bb)},\\\\\\\\`;
  }
  return `\\Rq, ${e},\\\\\\\\`;
}

const texPath = 'src/data/theorems/Rules_of_Number_Equal_Relationship.tex';
const lines = fs.readFileSync(texPath, 'utf8').split(/\r?\n/);
// Find the FAIL@47 L line: Rc then i Oc i1 outside Bb with nested i1 Pe
let idx = -1;
for (let i = 0; i < lines.length; i++) {
  if (
    lines[i]!.includes('Rc(i_0; j_0), i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1),') &&
    (lines[i + 1] ?? '').includes('i_0 \\Os, j_0 \\Os, \\Bb{if(i_1 \\Pe j_1)}')
  ) {
    idx = i + 1; // insert after the Bb line
    break;
  }
}
if (idx < 0) {
  console.log('anchor not found');
  process.exit(1);
}
const next = lines[idx + 1] ?? '';
if (!next.includes('Rc(i_0; j_0), \\\\\\') && !next.includes('Rc(i_0; j_0),')) {
  // following should be push-into-arms step
}
console.log('insert after line', idx + 1);
const block = mids.map(toRqBlock).join('\n');
lines.splice(idx + 1, 0, ...block.split('\n'));
fs.writeFileSync(texPath, lines.join('\n'));
console.log('done');
