import { just, stepsFor, fingerprint, checkPath } from './ch19-lab';

const s = stepsFor(140, 'flat');
const L = s[19]!;
const R = s[20]!;

// First: PeCopy reverse - drop Pe from else while nested then still has Pe
const m0 = L.replace(
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_2 \\Pu, i_2 \\Pe j_2,}',
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_2 \\Pu,}'
);
console.log('PeCopy rev else', just(140, L, m0));

// Then drop Pe/nPe from then arms via rev62 paths, then reverse subst
let cur = m0;
const path = [L, m0];
const go = (a: string, b: string, lab: string) => {
  let a2 = a;
  let b2 = b;
  if (!cur.includes(a2)) {
    a2 = a.replace(', }', ',}');
    b2 = b.replace(', }', ',}');
  }
  if (!cur.includes(a2)) {
    console.log(lab, 'MISSING');
    return false;
  }
  const nxt = cur.replace(a2, b2);
  const j = just(140, cur, nxt);
  console.log(lab, j);
  if (!j) return false;
  cur = nxt;
  path.push(cur);
  return true;
};

go(
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\Pu, i_2 \\Pe j_2, }',
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, i_2 \\Pe j_2, j_2 \\Pu, }',
  'tt bub'
);
go(
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, i_2 \\Pe j_2, j_2 \\Pu, }',
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\Pu, j_2 \\Pu, }',
  'tt rev62'
);
go(
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\Pu, j_2 \\Pu, }',
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\Pu, }',
  'tt dup'
);

// te nPe drop
go(
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\nPu, i_2 \\nPe j_2,}',
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, i_2 \\nPe j_2, j_2 \\nPu,}',
  'te bub'
);
go(
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, i_2 \\nPe j_2, j_2 \\nPu,}',
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\nPu, j_2 \\nPu,}',
  'te rev63'
);
go(
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\nPu, j_2 \\nPu,}',
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\nPu,}',
  'te dup'
);

console.log('after Pe drops', fingerprint(cur));
console.log('need subst back to i1/j1');

// Reverse of 16: i2→i1, j2→j1 with adjacency
const substBack = () => {
  const arms: [string, string, string][] = [
    ['i_2 \\Pu, j_2 \\Pu', 'i_1 \\Pu, j_1 \\Pu', 'tt'],
    ['i_2 \\Pu, j_2 \\nPu', 'i_1 \\Pu, j_1 \\nPu', 'te'],
    ['i_2 \\nPu, j_2 \\Pu', 'i_1 \\nPu, j_1 \\Pu', 'el'],
  ];
  // do carefully with reorder like 16 reverse
};

// One arm reverse subst for tt: i2 Pu → i1 Pu under Pne
go(
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\Pu, }',
  '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_2 \\Pu, }',
  'tt re'
);
go(
  '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_2 \\Pu, }',
  '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_2 \\Pu, }',
  'tt i back'
);
go(
  '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_2 \\Pu, }',
  '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_1 \\Pu, }',
  'tt j back'
);
go(
  '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_1 \\Pu, }',
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu, j_1 \\Pu, }',
  'tt rest'
);

// te
go(
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\nPu,}',
  '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_2 \\nPu,}',
  'te re'
);
go(
  '{, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2, j_2 \\nPu,}',
  '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_2 \\nPu,}',
  'te i'
);
go(
  '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_2 \\nPu,}',
  '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_1 \\nPu,}',
  'te j'
);
go(
  '{, i_1 \\Pne i_2, i_1 \\Pu, j_1 \\Pne j_2, j_1 \\nPu,}',
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pu, j_1 \\nPu,}',
  'te rest'
);

// else
go(
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_2 \\Pu,}',
  '{, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, j_2 \\Pu,}',
  'el re'
);
go(
  '{, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, j_2 \\Pu,}',
  '{, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_2 \\Pu,}',
  'el i'
);
go(
  '{, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_2 \\Pu,}',
  '{, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_1 \\Pu,}',
  'el j'
);
go(
  '{, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_1 \\Pu,}',
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\Pu,}',
  'el rest'
);

console.log('==R', fingerprint(cur) === fingerprint(R));
console.log('pathlen', path.length, 'check', checkPath(140, path, null, false));
