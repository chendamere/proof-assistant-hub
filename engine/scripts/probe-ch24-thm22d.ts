import { just, fingerprint } from './ch24-lab';

const A3 = ',\\Bb{m \\Ps j}{,m \\Ps j,m \\Ps n,Del(j),}{,m \\nPs j,m \\Ps n,Del(j),},';
const B3 = ',\\Bb{m \\Ps j}{,m \\Ps j,m \\Ps n,Del(j),m \\Ps n,}{,m \\nPs j,m \\Ps n,Del(j),m \\Ps n,},';

const Tdup = ',\\Bb{m \\Ps j}{,m \\Ps j,m \\Ps n,m \\Ps n,Del(j),}{,m \\nPs j,m \\Ps n,Del(j),},';
const BothDup = ',\\Bb{m \\Ps j}{,m \\Ps j,m \\Ps n,m \\Ps n,Del(j),}{,m \\nPs j,m \\Ps n,m \\Ps n,Del(j),},';
const Tord = ',\\Bb{m \\Ps j}{,m \\Ps j,m \\Ps n,Del(j),m \\Ps n,}{,m \\nPs j,m \\Ps n,m \\Ps n,Del(j),},';

console.log('A3->Tdup', just(22, A3, Tdup));
console.log('Tdup->BothDup', just(22, Tdup, BothDup));
console.log('BothDup->B3', just(22, BothDup, B3));
console.log('BothDup->Tord', just(22, BothDup, Tord));
console.log('Tord->B3', just(22, Tord, B3));

// factor path
const Fact = ',m \\Ps n,\\Bb{m \\Ps j}{,m \\Ps j,Del(j),}{,m \\nPs j,Del(j),},';
console.log('\nA3->Fact', just(22, A3, Fact));
console.log('Fact->dup', just(22, Fact, ',m \\Ps n,m \\Ps n,\\Bb{m \\Ps j}{,m \\Ps j,Del(j),}{,m \\nPs j,Del(j),},'));
const Dist = ',\\Bb{m \\Ps j}{,m \\Ps n,m \\Ps j,Del(j),}{,m \\Ps n,m \\nPs j,Del(j),},';
console.log('from dup outside', just(22, ',m \\Ps n,m \\Ps n,\\Bb{m \\Ps j}{,m \\Ps j,Del(j),}{,m \\nPs j,Del(j),},', Dist));
console.log('Dist->?', just(22, Dist, B3));

// Full path with arm dups + reorder
const p = [A3, Tdup, BothDup, 
  ',\\Bb{m \\Ps j}{,m \\Ps j,m \\Ps n,Del(j),m \\Ps n,}{,m \\nPs j,m \\Ps n,m \\Ps n,Del(j),},',
  B3];
console.log('\np:');
for (let i = 0; i < p.length - 1; i++) console.log(i, just(22, p[i]!, p[i + 1]!) ?? 'FAIL');
