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

// thm28: Or cleanup
show(
  28,
  [
    ',i \\Pne j,Del(j),\\Or,',
    ',i \\Pne j,\\Or,Del(j),',
    ',i \\Pne j,\\Or,',
    ',\\Or,',
  ],
  'thm28 drop Del then Pne'
);

show(
  28,
  [
    ',i \\Pne j,Del(j),\\Or,',
    ',\\Or,i \\Pne j,Del(j),',
    ',\\Or,',
  ],
  'thm28 Or first'
);

// thm28 step 6: Pnm + Pne => Or inside arm
show(
  28,
  [
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,j \\Pnm i,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,\\Or,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
  ],
  'thm28 Pnm Pne to Or'
);

show(
  28,
  [
    ',j \\nPu,j \\Pn i,j \\Pnm i,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,',
    ',j \\nPu,j \\Pn i,\\Or,i \\nPs j,Del(j),i \\Ps j,',
  ],
  'thm28 top-level Pnm Pne'
);

show(
  28,
  [
    ',j \\Pnm i,i \\Pne j,',
    ',\\Or,',
  ],
  'thm28 bare Pnm Pne'
);

show(
  28,
  [
    ',j \\nPu,j \\Pn i,j \\Pnm i,i \\Pne j,',
    ',j \\nPu,j \\Pn i,\\Or,',
  ],
  'thm28 with nPu Pn'
);

// thm28 step 7 collapse
show(
  28,
  [
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,\\Or,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    ',\\Bb{j \\Pn i}{,\\Or,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
  ],
  'thm28 collapse true arm'
);

show(
  28,
  [
    ',j \\nPu,j \\Pn i,\\Or,i \\nPs j,Del(j),i \\Ps j,',
    ',\\Or,',
  ],
  'thm28 true arm to Or'
);

// thm25 distribute Del into nested Bb
show(
  25,
  [
    ',\\Bb{m \\Ps j}{,}{,m \\nPs j,\\Bb{j \\Pn m}{,}{,j \\nPn m,},},Del(j),m \\Ps j,',
    ',\\Bb{m \\Ps j}{,Del(j),}{,m \\nPs j,\\Bb{j \\Pn m}{,}{,j \\nPn m,},Del(j),},m \\Ps j,',
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,m \\nPs j,\\Bb{j \\Pn m}{,}{,j \\nPn m,},Del(j),m \\Ps j,},',
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,m \\nPs j,\\Bb{j \\Pn m}{,Del(j),m \\Ps j,}{,j \\nPn m,Del(j),m \\Ps j,},},',
  ],
  'thm25 distribute stepwise'
);
