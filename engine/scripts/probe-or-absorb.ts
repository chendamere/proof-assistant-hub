import { just, fingerprint } from './ch24-lab.ts';

const thm = 28;
const probes: [string, string][] = [
  [',\\Or,i \\Pne j,', ',\\Or,'],
  [',i \\Pne j,\\Or,', ',\\Or,'],
  [',\\Or,Del(j),', ',\\Or,'],
  [',Del(j),\\Or,', ',\\Or,'],
  [',\\Or,i \\Pne j,Del(j),', ',\\Or,'],
  [',i \\Pne j,Del(j),\\Or,', ',\\Or,'],
  [',i \\nPs j,\\Or,', ',\\Or,'],
  [',i \\Ps j,\\Or,', ',\\Or,'],
  [',j \\Pn i,\\Or,', ',\\Or,'],
  [',j \\nPu,\\Or,', ',\\Or,'],
  // 27 Del Or inside needs factor out
  [',\\Bb{m \\Ps j}{,Del(j),\\Or,}{,x,},', ',\\Bb{m \\Ps j}{,\\Or,}{,x,},'],
  [',\\Bb{m \\Ps j}{,Del(j),\\Or,}{,x,},', ',Del(j),\\Or,\\Bb{m \\Ps j}{,}{,x,},'],
  [',\\Bb{m \\Ps j}{,Del(j),\\Or,}{,x,},', ',\\Or,\\Bb{m \\Ps j}{,}{,x,},'],
  [',Del(j),\\Or,\\Bb{m \\Ps j}{,}{,x,},', ',\\Or,\\Bb{m \\Ps j}{,}{,x,},'],
];
for (const [a, b] of probes) {
  console.log(just(thm, a, b) ?? 'FAIL', '::', fingerprint(a), '=>', fingerprint(b));
}

// Can we use thm 18 of delete for Del commute with facts inside arms?
console.log('\n--- thm27 Del Or ---');
console.log(
  just(27, ',\\Bb{m \\Ps j}{,Del(j),\\Or,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),\\Or,}{,Del(j),m \\nPs j,},},', ',\\Bb{m \\Ps j}{,\\Or,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),\\Or,}{,Del(j),m \\nPs j,},},')
);

// Factor Del,Or out of true arm only - null-10 style?
console.log(
  'factor true',
  just(
    27,
    ',\\Bb{m \\Ps j}{,Del(j),\\Or,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),\\Or,}{,Del(j),m \\nPs j,},},',
    ',Del(j),\\Or,\\Bb{m \\Ps j}{,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),\\Or,}{,Del(j),m \\nPs j,},},'
  )
);
