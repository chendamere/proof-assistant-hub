import fs from 'fs';
import { checkPath, ensure, fingerprint, stepsFor } from './ch19-lab';

function insertAfterLine(tex: string, afterNeedle: string, block: string): string {
  const i = tex.indexOf(afterNeedle);
  if (i < 0) throw new Error('needle not found: ' + afterNeedle.slice(0, 120));
  const lineEnd = tex.indexOf('\n', i + afterNeedle.length);
  const at = lineEnd < 0 ? tex.length : lineEnd + 1;
  return tex.slice(0, at) + block + tex.slice(at);
}

const s = stepsFor(139, 'flat');

// --- FAIL@21 Or unfold ---
{
  const L = s[21]!;
  const R = s[22]!;
  const a1 = L.replace('{, \\Or,}', '{, i_0 \\Pe j_0, \\Or,}');
  const a2 = a1.replace('{, i_0 \\Pe j_0, \\Or,}', '{, i_0 \\Pe j_0, i_0 \\Pu, i_0 \\nPu,}');
  const a3 = a2.replace('{, i_0 \\Pe j_0, i_0 \\Pu, i_0 \\nPu,}', '{, i_0 \\Pu, i_0 \\Pe j_0, i_0 \\nPu,}');
  const a4 = a3.replace('{, i_0 \\Pu, i_0 \\Pe j_0, i_0 \\nPu,}', '{, i_0 \\Pu, i_0 \\nPu, i_0 \\Pe j_0,}');
  if (checkPath(139, [L, a1, a2, a3, a4], null, false) >= 0) throw new Error('21 path');
  if (fingerprint(a4) !== fingerprint(R)) throw new Error('21 a4!=R');
}

// --- FAIL@22 ---
{
  const L = s[22]!;
  const R = s[23]!;
  const m1 = L.replace('{,i_0 \\Pu, i_0 \\nPu, i_0 \\Pe j_0,}', '{,i_0 \\Pu, i_0 \\Pe j_0, i_0 \\nPu,}');
  const m2 = m1.replace('{,i_0 \\Pu, i_0 \\Pe j_0, i_0 \\nPu,}', '{,i_0 \\Pu, i_0 \\Pe j_0, j_0 \\nPu,}');
  const m3 = m2.replace('{,i_0 \\Pu, i_0 \\Pe j_0, j_0 \\nPu,}', '{,i_0 \\Pu, j_0 \\nPu, i_0 \\Pe j_0,}');
  if (checkPath(139, [L, m1, m2, m3], null, false) >= 0) throw new Error('22 path');
  if (fingerprint(m3) !== fingerprint(R)) throw new Error('22 m3!=R');
}

// --- FAIL@23 ---
{
  const L = s[23]!;
  const R = s[24]!;
  const b1 = L.replace('{,i_0 \\Pu, j_0 \\nPu, i_0 \\Pe j_0,}', '{, j_0 \\nPu, i_0 \\Pu, i_0 \\Pe j_0,}');
  const b2 = b1.replace(
    '\\Bb{if(i_0 \\Pu)}{, j_0 \\nPu, i_0 \\Pu, i_0 \\Pe j_0,}{, j_0 \\nPu, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}',
    'j_0 \\nPu, \\Bb{if(i_0 \\Pu)}{, i_0 \\Pu, i_0 \\Pe j_0,}{, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}'
  );
  const b3 = b2.replace(
    '\\Bb{if(i_0 \\Pu)}{, i_0 \\Pu, i_0 \\Pe j_0,}{, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}, i_0 \\Os',
    '\\Bb{if(i_0 \\Pu)}{, i_0 \\Pu,}{, i_0 \\On, j_0 \\On, Rc(i_0; j_0),}, i_0 \\Pe j_0, i_0 \\Os'
  );
  if (checkPath(139, [L, b1, b2, b3], null, false) >= 0) throw new Error('23 path');
  if (fingerprint(b3) !== fingerprint(R)) throw new Error('23 b3!=R');
}

// --- FAIL@28 ---
{
  const L = s[28]!;
  const R = s[29]!;
  const path = [
    L,
    `,i \\Oc i_0, j \\Oc j_0, j \\nPu, Rc(i_0; j_0), i_0 \\Pe j_0, i_0 \\Os, j_0 \\Os,`,
    `,i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), j \\nPu, i_0 \\Pe j_0, i_0 \\Os, j_0 \\Os,`,
    `,i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), i_0 \\Pe j_0, j \\nPu, i_0 \\Os, j_0 \\Os,`,
    `,i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), i_0 \\Pe j_0, i_0 \\Os, j \\nPu, j_0 \\Os,`,
    `,i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), i_0 \\Pe j_0, i_0 \\Os, j_0 \\Os, j \\nPu,`,
  ];
  if (checkPath(139, path, null, false) >= 0) throw new Error('28 path');
  if (fingerprint(path[path.length - 1]!) !== fingerprint(R)) throw new Error('28 end!=R');
}

const texPath = 'src/data/theorems/Rules_of_Number_Equal_Relationship.tex';
let tex = fs.readFileSync(texPath, 'utf8');

// Insert bottom-up so earlier needles stay unique.

// FAIL@28: after Ps+nPu line, before final Rc...j nPu
{
  const needle =
    '\\Rq,  i \\Oc i_0, j \\Oc j_0, j \\Ps j_0,  j \\nPu,  Rc(i_0; j_0), i_0 \\Pe j_0, i_0 \\Os, j_0 \\Os,  \\\\\\\\';
  const block = `\\Rq,  i \\Oc i_0, j \\Oc j_0, j \\nPu, Rc(i_0; j_0), i_0 \\Pe j_0, i_0 \\Os, j_0 \\Os,  \\\\\\\\
\\Rq,  i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), j \\nPu, i_0 \\Pe j_0, i_0 \\Os, j_0 \\Os,  \\\\\\\\
\\Rq,  i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), i_0 \\Pe j_0, j \\nPu, i_0 \\Os, j_0 \\Os,  \\\\\\\\
\\Rq,  i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), i_0 \\Pe j_0, i_0 \\Os, j \\nPu, j_0 \\Os,  \\\\\\\\
`;
  tex = insertAfterLine(tex, needle, block);
}

// FAIL@23
{
  const needle =
    '\\Rq,  i \\Oc i_0, j \\Oc j_0,\\Bb{if(i_0 \\Pu)}{,i_0 \\Pu, j_0 \\nPu, i_0 \\Pe j_0,}{, j_0 \\nPu, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}, i_0 \\Os, j_0 \\Os,  \\\\\\\\';
  const block = `\\Rq,  i \\Oc i_0, j \\Oc j_0,\\Bb{if(i_0 \\Pu)}{, j_0 \\nPu, i_0 \\Pu, i_0 \\Pe j_0,}{, j_0 \\nPu, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}, i_0 \\Os, j_0 \\Os,  \\\\\\\\
\\Rq,  i \\Oc i_0, j \\Oc j_0, j_0 \\nPu, \\Bb{if(i_0 \\Pu)}{, i_0 \\Pu, i_0 \\Pe j_0,}{, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}, i_0 \\Os, j_0 \\Os,  \\\\\\\\
`;
  tex = insertAfterLine(tex, needle, block);
}

// FAIL@22
{
  const needle =
    '\\Rq,  i \\Oc i_0, j \\Oc j_0,\\Bb{if(i_0 \\Pu)}{,i_0 \\Pu, i_0 \\nPu, i_0 \\Pe j_0,}{, j_0 \\nPu, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}, i_0 \\Os, j_0 \\Os,  \\\\\\\\';
  const block = `\\Rq,  i \\Oc i_0, j \\Oc j_0,\\Bb{if(i_0 \\Pu)}{,i_0 \\Pu, i_0 \\Pe j_0, i_0 \\nPu,}{, j_0 \\nPu, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}, i_0 \\Os, j_0 \\Os,  \\\\\\\\
\\Rq,  i \\Oc i_0, j \\Oc j_0,\\Bb{if(i_0 \\Pu)}{,i_0 \\Pu, i_0 \\Pe j_0, j_0 \\nPu,}{, j_0 \\nPu, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}, i_0 \\Os, j_0 \\Os,  \\\\\\\\
`;
  tex = insertAfterLine(tex, needle, block);
}

// FAIL@21
{
  const needle =
    '\\Rq,  i \\Oc i_0, j \\Oc j_0,\\Bb{if(i_0 \\Pu)}{, \\Or,}{, j_0 \\nPu, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}, i_0 \\Os, j_0 \\Os,  \\\\\\\\';
  const block = `\\Rq,  i \\Oc i_0, j \\Oc j_0,\\Bb{if(i_0 \\Pu)}{, i_0 \\Pe j_0, \\Or,}{, j_0 \\nPu, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}, i_0 \\Os, j_0 \\Os,  \\\\\\\\
\\Rq,  i \\Oc i_0, j \\Oc j_0,\\Bb{if(i_0 \\Pu)}{, i_0 \\Pe j_0, i_0 \\Pu, i_0 \\nPu,}{, j_0 \\nPu, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}, i_0 \\Os, j_0 \\Os,  \\\\\\\\
\\Rq,  i \\Oc i_0, j \\Oc j_0,\\Bb{if(i_0 \\Pu)}{, i_0 \\Pu, i_0 \\Pe j_0, i_0 \\nPu,}{, j_0 \\nPu, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}, i_0 \\Os, j_0 \\Os,  \\\\\\\\
`;
  tex = insertAfterLine(tex, needle, block);
}

fs.writeFileSync(texPath, tex);
console.log('139 rest mids applied');
console.log('ensure smoke', ensure(s[21]!).slice(0, 40));
