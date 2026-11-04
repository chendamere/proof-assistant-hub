import fs from 'fs';
import { just, stepsFor, checkPath, ensure } from './ch19-lab';

const r = String.raw;

function insertAfterLine(tex: string, afterNeedle: string, block: string): string {
  const i = tex.indexOf(afterNeedle);
  if (i < 0) throw new Error('needle not found: ' + afterNeedle.slice(0, 80));
  const lineEnd = tex.indexOf('\n', i + afterNeedle.length);
  const at = lineEnd < 0 ? tex.length : lineEnd + 1;
  return tex.slice(0, at) + block + tex.slice(at);
}

// --- thm 138 step 1 ---
{
  const s = stepsFor(138, 'flat');
  const L = s[1]!;
  const R = s[2]!;
  const m1 = r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),i_0 \Pe j_0,i_0 \Os,i \Pu,j_0 \Os,`;
  const m2 = r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),i_0 \Pe j_0,i \Pu,i_0 \Os,j_0 \Os,`;
  const m3 = r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),i \Pu,i_0 \Pe j_0,i_0 \Os,j_0 \Os,`;
  const m4 = r`,i \Oc i_0,j \Oc j_0,i \Pu,Rc(i_0; j_0),i_0 \Pe j_0,i_0 \Os,j_0 \Os,`;
  if (checkPath(138, [L, m1, m2, m3, m4, R], null, false) >= 0) throw new Error('138 s1 path');
}

// --- thm 138 step 14 ---
{
  const s = stepsFor(138, 'flat');
  const L = s[14]!;
  const R = s[15]!;
  const m1 = r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),j \Pu,i_0 \Pe j_0,i_0 \Os,j_0 \Os,`;
  const m2 = r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),i_0 \Pe j_0,j \Pu,i_0 \Os,j_0 \Os,`;
  const m3 = r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),i_0 \Pe j_0,i_0 \Os,j \Pu,j_0 \Os,`;
  if (checkPath(138, [L, m1, m2, m3, R], null, false) >= 0) throw new Error('138 s14 path');
}

const texPath = 'src/data/theorems/Rules_of_Number_Equal_Relationship.tex';
let tex = fs.readFileSync(texPath, 'utf8');

const block1 = `\\Rq,  i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), i_0 \\Pe j_0, i_0 \\Os, i \\Pu, j_0 \\Os,  \\\\\\\\
\\Rq,  i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), i_0 \\Pe j_0, i \\Pu, i_0 \\Os, j_0 \\Os,  \\\\\\\\
\\Rq,  i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), i \\Pu, i_0 \\Pe j_0, i_0 \\Os, j_0 \\Os,  \\\\\\\\
\\Rq,  i \\Oc i_0, j \\Oc j_0, i \\Pu, Rc(i_0; j_0), i_0 \\Pe j_0, i_0 \\Os, j_0 \\Os,  \\\\\\\\
`;

tex = insertAfterLine(
  tex,
  '\\Rq,  i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), i_0 \\Pe j_0, i_0 \\Os, j_0 \\Os, i \\Pu,  \\\\',
  block1
);

const block14 = `\\Rq,  i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), j \\Pu, i_0 \\Pe j_0, i_0 \\Os, j_0 \\Os,  \\\\\\\\
\\Rq,  i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), i_0 \\Pe j_0, j \\Pu, i_0 \\Os, j_0 \\Os,  \\\\\\\\
\\Rq,  i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), i_0 \\Pe j_0, i_0 \\Os, j \\Pu, j_0 \\Os,  \\\\\\\\
`;

tex = insertAfterLine(
  tex,
  '\\Rq,  i \\Oc i_0, j \\Oc j_0, j \\Pu, Rc(i_0; j_0), i_0 \\Pe j_0, i_0 \\Os, j_0 \\Os,  \\\\',
  block14
);

fs.writeFileSync(texPath, tex);
console.log('138 mids applied');
