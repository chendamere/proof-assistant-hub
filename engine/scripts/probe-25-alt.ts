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

// Skip duplicate: reorder then contradict existing m nPs j with m Ps j
tryPath(25, '25@6-8 alt contradict', [
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,Del(j),m \\Ps j,},},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,m \\Ps j,Del(j),},},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,m \\Ps j,j \\nPn m,Del(j),},},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,\\Or,j \\nPn m,Del(j),},},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,\\Or,},},',
]);

tryPath(25, '25@6-8 alt2', [
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,Del(j),m \\Ps j,},},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,m \\Ps j,Del(j),},},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,\\Or,j \\nPn m,Del(j),},},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,\\Or,},},',
]);

// bare
console.log('18', just(25, ',m \\nPs j,j \\nPn m,Del(j),m \\Ps j,', ',m \\nPs j,j \\nPn m,m \\Ps j,Del(j),'));
console.log('reorder', just(25, ',m \\nPs j,j \\nPn m,m \\Ps j,Del(j),', ',m \\nPs j,m \\Ps j,j \\nPn m,Del(j),'));
console.log('contradict', just(25, ',m \\nPs j,m \\Ps j,j \\nPn m,Del(j),', ',\\Or,j \\nPn m,Del(j),'));
console.log('contradict2', just(25, ',m \\nPs j,j \\nPn m,m \\Ps j,Del(j),', ',\\Or,j \\nPn m,Del(j),'));
