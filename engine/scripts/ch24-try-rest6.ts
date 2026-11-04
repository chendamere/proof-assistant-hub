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

// Absorb LEFT of Or then error-code trailing
show(
  28,
  [
    ',j \\nPu,j \\Pn i,\\Or,i \\nPs j,Del(j),i \\Ps j,',
    ',j \\nPu,\\Or,i \\nPs j,Del(j),i \\Ps j,',
    ',\\Or,i \\nPs j,Del(j),i \\Ps j,',
    ',\\Or,',
  ],
  'thm28 absorb-left then error-code'
);

// Full thm28 left arm path
show(
  28,
  [
    ',j \\nPu,j \\Pn i,j \\Pnm i,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,',
    ',j \\nPu,j \\Pn i,i \\Pne j,j \\Pnm i,i \\nPs j,Del(j),i \\Ps j,',
    ',j \\nPu,j \\Pn i,j \\Pne i,j \\Pnm i,i \\nPs j,Del(j),i \\Ps j,',
    ',j \\nPu,j \\Pn i,\\Or,i \\nPs j,Del(j),i \\Ps j,',
    ',j \\nPu,\\Or,i \\nPs j,Del(j),i \\Ps j,',
    ',\\Or,i \\nPs j,Del(j),i \\Ps j,',
    ',\\Or,',
  ],
  'thm28 full left collapse'
);

// Inside Bb
show(
  28,
  [
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,j \\Pnm i,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,i \\Pne j,j \\Pnm i,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,j \\Pne i,j \\Pnm i,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,\\Or,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    ',\\Bb{j \\Pn i}{,j \\nPu,\\Or,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    ',\\Bb{j \\Pn i}{,\\Or,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    ',\\Bb{j \\Pn i}{,\\Or,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
  ],
  'thm28 Bb left arm full'
);

// Right arm: i Pne j, i nPs j, Del, i Ps j → Or
show(
  28,
  [
    ',i \\Pne j,i \\nPs j,Del(j),i \\Ps j,',
    ',i \\Pne j,Del(j),i \\nPs j,i \\Ps j,',
    ',i \\Pne j,Del(j),\\Or,',
  ],
  'thm28 right: nPs Ps to Or'
);

show(
  28,
  [
    ',i \\Pne j,Del(j),\\Or,',
    ',i \\Pne j,\\Or,',
    ',\\Or,',
  ],
  'thm28 right: absorb Del then Pne'
);

show(
  28,
  [
    ',i \\Pne j,Del(j),\\Or,',
    ',\\Or,i \\Pne j,Del(j),',
    ',\\Or,',
  ],
  'thm28 right: Or front somehow'
);

// Can Del absorb with Or? 
show(28, [',Del(j),\\Or,', ',\\Or,'], 'Del,Or absorb');
show(28, [',i \\Pne j,\\Or,', ',\\Or,'], 'Pne,Or absorb');

// thm25: copy nPs via CreateCopyThroughOr / 71
show(
  25,
  [
    ',m \\nPs j,j \\nPn m,Del(j),m \\Ps j,',
    ',m \\nPs j,j \\nPn m,Del(j),m \\nPs j,m \\Ps j,',
  ],
  'bare copy nPs before Ps'
);

show(
  25,
  [
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,Del(j),m \\Ps j,},},',
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,m \\nPs j,j \\nPn m,Del(j),m \\Ps j,},},',
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,Del(j),m \\nPs j,m \\Ps j,},},',
  ],
  'thm25 nested copy via 71 then move'
);

// thm25 distribute stepwise
show(
  25,
  [
    ',\\Bb{m \\Ps j}{,}{,m \\nPs j,\\Bb{j \\Pn m}{,}{,j \\nPn m,},},Del(j),m \\Ps j,',
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,m \\nPs j,\\Bb{j \\Pn m}{,}{,j \\nPn m,},Del(j),m \\Ps j,},',
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,m \\nPs j,\\Bb{j \\Pn m}{,Del(j),m \\Ps j,}{,j \\nPn m,Del(j),m \\Ps j,},},',
  ],
  'thm25 distribute stepwise'
);
