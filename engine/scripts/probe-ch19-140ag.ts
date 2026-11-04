import { just, stepsFor, fingerprint, checkPath } from './ch19-lab';

const s = stepsFor(140, 'flat');
const L = s[16]!;
const R = s[17]!;
let cur = L;
const path = [cur];
const go = (a: string, b: string, lab: string) => {
  if (!cur.includes(a)) {
    // try without space before }
    const a2 = a.replace(', }', ',}');
    const b2 = b.replace(', }', ',}');
    if (cur.includes(a2)) {
      const nxt = cur.replace(a2, b2);
      const j = just(140, cur, nxt);
      console.log(lab + ' (nosp)', j);
      if (!j) throw new Error(lab);
      cur = nxt;
      path.push(cur);
      return;
    }
    console.log(lab, 'MISSING');
    console.log(' snippet', cur.slice(cur.indexOf('nPu') - 40, cur.indexOf('nPu') + 50));
    throw new Error(lab);
  }
  const nxt = cur.replace(a, b);
  const j = just(140, cur, nxt);
  console.log(lab, j);
  if (!j) throw new Error(lab);
  cur = nxt;
  path.push(cur);
};

const arm = (
  pnes: string,
  iPu: string,
  jPu: string,
  tc: string,
  sp = true
) => `{, ${pnes}, ${iPu}, ${jPu}, ${tc},${sp ? ' ' : ''}}`;

go(
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu, j_1 \\Pu, \\Tc c_1, }',
  '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_1 \\Pu, \\Tc c_1, }',
  'tt re'
);
go(
  '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_1 \\Pu, \\Tc c_1, }',
  '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_1 \\Pu, \\Tc c_1, }',
  'tt i'
);
go(
  '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_1 \\Pu, \\Tc c_1, }',
  '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_2 \\Pu, \\Tc c_1, }',
  'tt j'
);
go(
  '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_2 \\Pu, \\Tc c_1, }',
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\Pu, \\Tc c_1, }',
  'tt rest'
);

go(
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu, j_1 \\nPu, \\Tc c_2, }',
  '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_1 \\nPu, \\Tc c_2, }',
  'te re'
);
go(
  '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_1 \\nPu, \\Tc c_2, }',
  '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_1 \\nPu, \\Tc c_2, }',
  'te i'
);
go(
  '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_1 \\nPu, \\Tc c_2, }',
  '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_2 \\nPu, \\Tc c_2, }',
  'te j'
);
go(
  '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_2 \\nPu, \\Tc c_2, }',
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\nPu, \\Tc c_2, }',
  'te rest'
);

go(
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\Pu, \\Tc c_1,}',
  '{, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_1 \\Pu, \\Tc c_1,}',
  'el re'
);
go(
  '{, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_1 \\Pu, \\Tc c_1,}',
  '{, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, j_1 \\Pu, \\Tc c_1,}',
  'el i'
);
go(
  '{, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, j_1 \\Pu, \\Tc c_1,}',
  '{, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, j_2 \\Pu, \\Tc c_1,}',
  'el j'
);
go(
  '{, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, j_2 \\Pu, \\Tc c_1,}',
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_2 \\Pu, \\Tc c_1,}',
  'el rest'
);

console.log('path', checkPath(140, path, null, false));
console.log('==R', fingerprint(cur) === fingerprint(R));
