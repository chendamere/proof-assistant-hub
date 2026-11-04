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
    ',j \\Pne i,j \\Pnm i,',
    ',\\Or,',
  ],
  'Pne sym then 186'
);

show(
  28,
  [
    ',j \\nPu,j \\Pn i,j \\Pnm i,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,',
    ',j \\nPu,j \\Pn i,i \\Pne j,j \\Pnm i,i \\nPs j,Del(j),i \\Ps j,',
    ',j \\nPu,j \\Pn i,j \\Pne i,j \\Pnm i,i \\nPs j,Del(j),i \\Ps j,',
    ',j \\nPu,j \\Pn i,\\Or,i \\nPs j,Del(j),i \\Ps j,',
  ],
  'thm28 step6 full'
);

// Collapse: need Or to front
show(
  28,
  [
    ',j \\nPu,j \\Pn i,\\Or,i \\nPs j,Del(j),i \\Ps j,',
    ',\\Or,j \\nPu,j \\Pn i,i \\nPs j,Del(j),i \\Ps j,',
    ',\\Or,',
  ],
  'collapse with Or front'
);

show(
  28,
  [
    ',j \\nPu,j \\Pn i,\\Or,i \\nPs j,Del(j),i \\Ps j,',
    ',j \\nPu,\\Or,j \\Pn i,i \\nPs j,Del(j),i \\Ps j,',
    ',\\Or,j \\nPu,j \\Pn i,i \\nPs j,Del(j),i \\Ps j,',
    ',\\Or,',
  ],
  'bubble Or left'
);

// Final: i Pne j, Del, Or
show(
  28,
  [
    ',i \\Pne j,Del(j),\\Or,',
    ',i \\Pne j,\\Or,Del(j),',
    ',\\Or,i \\Pne j,Del(j),',
    ',\\Or,',
  ],
  'final bubble Or'
);

show(
  28,
  [
    ',i \\Pne j,Del(j),\\Or,',
    ',\\Or,i \\Pne j,Del(j),',
    ',\\Or,',
  ],
  'final Or jump'
);

// thm25 step6 - copy m nPs via 71 then Or
show(
  25,
  [
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,Del(j),m \\Ps j,},},',
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,m \\nPs j,j \\nPn m,Del(j),m \\Ps j,},},',
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,Del(j),m \\nPs j,m \\Ps j,},},',
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,Del(j),\\Or,},},',
  ],
  'thm25 step6-7'
);

// thm25 step8 drop nPs j beside Or in innermost
show(
  25,
  [
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,Del(j),\\Or,},},',
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{\\Or,},},',
  ],
  'thm25 step8 bad braces'
);

show(
  25,
  [
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,Del(j),\\Or,},},',
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,\\Or,},},',
  ],
  'thm25 step8'
);
