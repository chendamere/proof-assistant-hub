import { just, fingerprint } from './ch24-lab.ts';

function show(thm: number, path: string[], label: string) {
  console.log('\n' + label);
  let ok = true;
  for (let i = 0; i < path.length - 1; i++) {
    const j = just(thm, path[i]!, path[i + 1]!);
    if (!j) ok = false;
    console.log(`${i}->${i + 1}:`, (j ?? 'FAIL').padEnd(50), fingerprint(path[i + 1]!));
  }
  console.log(ok ? 'PASS' : 'HAS FAIL');
}

show(
  28,
  [
    ',j \\Pnm i,i \\Pne j,',
    ',i \\Pne j,j \\Pnm i,',
    ',i \\Pne j,i \\Pnm i,',
    ',\\Or,',
  ],
  'Pnm Pne convert'
);

show(
  28,
  [
    ',j \\nPu,j \\Pn i,j \\Pnm i,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,',
    ',j \\nPu,j \\Pn i,i \\Pne j,j \\Pnm i,i \\nPs j,Del(j),i \\Ps j,',
    ',j \\nPu,j \\Pn i,i \\Pne j,i \\Pnm i,i \\nPs j,Del(j),i \\Ps j,',
    ',j \\nPu,j \\Pn i,\\Or,i \\nPs j,Del(j),i \\Ps j,',
  ],
  'thm28 step6 mids'
);

show(
  28,
  [
    ',j \\nPu,j \\Pn i,\\Or,i \\nPs j,Del(j),i \\Ps j,',
    ',\\Or,j \\nPu,j \\Pn i,i \\nPs j,Del(j),i \\Ps j,',
    ',\\Or,',
  ],
  'thm28 collapse via error-code'
);

show(
  28,
  [
    ',i \\Pne j,Del(j),\\Or,',
    ',\\Or,i \\Pne j,Del(j),',
    ',\\Or,',
  ],
  'thm28 final Or — reorder first?'
);

// Can error-code eat Del+Pne together if Or is leftmost?
show(
  28,
  [',\\Or,i \\Pne j,Del(j),', ',\\Or,'],
  'error-code both'
);

show(
  28,
  [',\\Or,Del(j),', ',\\Or,'],
  'error-code Del'
);

show(
  28,
  [',\\Or,i \\Pne j,', ',\\Or,'],
  'error-code Pne'
);

// Nested: apply Pnm/Pne inside Bb
show(
  28,
  [
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,j \\Pnm i,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,i \\Pne j,j \\Pnm i,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,i \\Pne j,i \\Pnm i,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,\\Or,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    ',\\Bb{j \\Pn i}{,\\Or,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
  ],
  'thm28 Bb arm Pnm path'
);

// thm25 remaining fails after distribute
show(
  25,
  [
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,Del(j),m \\Ps j,},},',
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,Del(j),m \\nPs j,m \\Ps j,},},',
  ],
  'thm25 step6 copy nPs'
);

show(
  25,
  [
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,Del(j),m \\nPs j,m \\Ps j,},},',
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,Del(j),\\Or,},},',
  ],
  'thm25 step7 to Or'
);

show(
  25,
  [
    ',m \\nPs j,j \\nPn m,Del(j),m \\nPs j,m \\Ps j,',
    ',m \\nPs j,j \\nPn m,Del(j),\\Or,',
  ],
  'thm25 bare nPs Ps Or'
);
