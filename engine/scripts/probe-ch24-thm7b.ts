import { just, fingerprint } from './ch24-lab';

const start = ',j \\Pn m,m \\Op,Del(j),';
const A = ',m \\Op,j \\Ps m,Del(j),';
const B = ',m \\Op,j \\Ps m,m \\On,Del(j),';
const C = ',j \\Pn m,m \\Op,m \\On,Del(j),';
const D = ',j \\Pn m,m \\On,m \\Op,Del(j),';
const goal = ',j \\Pn m,Del(j),';

// Path idea: start -> add On via create near Op, then rewrite
const paths: string[][] = [
  [
    start,
    ',j \\Pn m,m \\On,m \\Op,Del(j),',
    ',j \\Pn m,m \\Op,m \\On,Del(j),',
    ',m \\Op,j \\Ps m,m \\On,Del(j),',
  ],
  [
    start,
    A,
    ',m \\Op,j \\Ps m,m \\On,m \\Op,Del(j),',
    ',m \\Op,m \\On,j \\Ps m,m \\Op,Del(j),',
    ',m \\Op,m \\On,j \\Ps m,Del(j),',
    B,
  ],
  [
    start,
    A,
    ',m \\Op,j \\Ps m,m \\On,m \\Op,Del(j),',
    ',m \\Op,j \\Ps m,m \\On,Del(j),', // drop extra Op?
  ],
  [
    start,
    A,
    ',m \\Op,j \\Ps m,Del(j),m \\On,',
    B,
  ],
  // From Insert pattern
  [
    start,
    ',j \\Pn m,m \\Op,m \\On,m \\Op,Del(j),',
    ',j \\Pn m,m \\Op,m \\On,Del(j),',
    B,
  ],
];

for (const [pi, path] of paths.entries()) {
  console.log('\n=== path', pi);
  for (let i = 0; i < path.length - 1; i++) {
    const j = just(7, path[i]!, path[i + 1]!);
    console.log(` ${i}->${i + 1}`, j ?? 'FAIL', fingerprint(path[i + 1]!));
  }
}
