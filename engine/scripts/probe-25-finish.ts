import { just, fingerprint } from './ch24-lab.ts';

function tryPath(thm: number, label: string, path: string[]) {
  console.log(`\n## ${label}`);
  let ok = true;
  for (let i = 0; i < path.length - 1; i++) {
    const j = just(thm, path[i]!, path[i + 1]!);
    console.log(` ${i}->${i + 1}: ${j ?? 'FAIL'}`);
    if (!j) {
      console.log('   L', fingerprint(path[i]!));
      console.log('   R', fingerprint(path[i + 1]!));
      ok = false;
    }
  }
  console.log(ok ? 'PATH OK' : 'PATH FAIL');
}

const base =
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,Del(j),m \\Ps j,},},';
const goal =
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,Del(j),m \\nPs j,m \\Ps j,},},';

tryPath(25, '25@6 full', [
  base,
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,m \\nPs j,j \\nPn m,Del(j),m \\Ps j,},},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,m \\nPs j,Del(j),m \\Ps j,},},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,Del(j),m \\nPs j,m \\Ps j,},},',
]);

// bare commute Del past nPs
console.log('del nPs', just(25, ',m \\nPs j,Del(j),', ',Del(j),m \\nPs j,'));
console.log('nPs del', just(25, ',Del(j),m \\nPs j,', ',m \\nPs j,Del(j),'));
console.log(
  'ctx',
  just(
    25,
    ',m \\nPs j,j \\nPn m,m \\nPs j,Del(j),m \\Ps j,',
    ',m \\nPs j,j \\nPn m,Del(j),m \\nPs j,m \\Ps j,'
  )
);
console.log(
  'thm22?',
  just(25, ',m \\nPs j,Del(j),m \\Ps j,', ',Del(j),m \\nPs j,m \\Ps j,')
);
console.log(
  'thm18',
  just(25, ',m \\nPs j,Del(j),m \\Ps j,', ',m \\nPs j,m \\Ps j,Del(j),')
);

// alt: collide path differently - add m nPs j via focus of outer?
// Or: m Ps j with existing m nPs j already - use identical contradiction mid differently

// Try: reorder m Ps j next to m nPs j then the insert is duplicate of focus?
tryPath(25, '25@6 via Ps reorder', [
  base,
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,m \\Ps j,j \\nPn m,Del(j),},},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,m \\nPs j,m \\Ps j,j \\nPn m,Del(j),},},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,m \\nPs j,m \\Ps j,Del(j),},},',
  goal,
]);
