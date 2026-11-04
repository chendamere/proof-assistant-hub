import { just, stepsFor, fingerprint, checkPath } from './ch19-lab';

const s = stepsFor(140, 'flat');
const L = s[16]!;
const R = s[17]!;

let cur = L;
const go = (a: string, b: string, lab: string) => {
  if (!cur.includes(a)) {
    console.log(lab, 'NEEDLE MISSING', a.slice(0, 60));
    return false;
  }
  const nxt = cur.replace(a, b);
  const j = just(140, cur, nxt);
  console.log(lab, j);
  if (!j) return false;
  cur = nxt;
  return true;
};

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
// restore Pne order in tt: i2 Pu, j1 Pne, j2 Pu → i1 Pne, j1 Pne, i2 Pu, j2 Pu
go(
  '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_2 \\Pu, \\Tc c_1, }',
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\Pu, \\Tc c_1, }',
  'tt restore Pne'
);

console.log('has te?', cur.includes('j_1 \\nPu'));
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
  'te restore'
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
  'el restore'
);

console.log('==R', fingerprint(cur) === fingerprint(R));
console.log('cur', cur);
console.log('R  ', R);
