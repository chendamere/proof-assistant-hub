import { just, fingerprint } from './ch24-lab';

const path = [
  ',j \\Pn m,m \\Op,Del(j),',
  ',m \\Op,j \\Ps m,Del(j),',
  ',m \\Op,m \\Ps j,Del(j),', // flip
  ',m \\Op,m \\Ps j,m \\On,Del(j),', // mutation reverse
  ',m \\Op,j \\Ps m,m \\On,Del(j),', // flip back = B
  ',j \\Pn m,m \\Op,m \\On,Del(j),',
  ',j \\Pn m,m \\On,m \\Op,Del(j),',
  ',j \\Pn m,Del(j),',
];

for (let i = 0; i < path.length - 1; i++) {
  console.log(
    `${i}->${i + 1}`,
    just(7, path[i]!, path[i + 1]!) ?? 'FAIL',
    fingerprint(path[i + 1]!)
  );
}
