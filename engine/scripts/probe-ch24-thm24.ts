import { just, fingerprint } from './ch24-lab';

const A = ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),}{,j \\Pn m,Del(j),},';
const B = ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),m \\Ps j,}{,j \\Pn m,Del(j),m \\Ps j,},';
const p = [
  A,
  ',\\Bb{m \\Ps j}{,m \\Ps j,m \\Ps j,Del(j),}{,j \\Pn m,Del(j),},',
  ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),m \\Ps j,}{,j \\Pn m,Del(j),},',
  B,
];
for (let i = 0; i < p.length - 1; i++) {
  console.log(i, just(24, p[i]!, p[i + 1]!) ?? 'FAIL');
}

// also try distribute
const Fact = ',m \\Ps j,\\Bb{m \\Ps j}{,Del(j),}{,j \\Pn m,Del(j),},';
console.log('A->Fact', just(24, A, Fact));
console.log('dup out', just(24, Fact, ',m \\Ps j,m \\Ps j,\\Bb{m \\Ps j}{,Del(j),}{,j \\Pn m,Del(j),},'));
console.log(
  'dist',
  just(
    24,
    ',m \\Ps j,m \\Ps j,\\Bb{m \\Ps j}{,Del(j),}{,j \\Pn m,Del(j),},',
    ',m \\Ps j,\\Bb{m \\Ps j}{,m \\Ps j,Del(j),}{,m \\Ps j,j \\Pn m,Del(j),},'
  )
);
