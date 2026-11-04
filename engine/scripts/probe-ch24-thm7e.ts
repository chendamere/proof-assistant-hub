import { just, fingerprint } from './ch24-lab';

// Try Pn expansion involving On on j or m
const start = ',j \\Pn m,m \\Op,Del(j),';
const A = ',m \\Op,j \\Ps m,Del(j),';
const B = ',m \\Op,j \\Ps m,m \\On,Del(j),';
const C = ',j \\Pn m,m \\Op,m \\On,Del(j),';
const D = ',j \\Pn m,m \\On,m \\Op,Del(j),';
const goal = ',j \\Pn m,Del(j),';

const cands = [
  ',j \\On,j \\Ps m,m \\Op,Del(j),',
  ',m \\Op,j \\On,j \\Ps m,Del(j),',
  ',j \\Pn m,j \\On,m \\Op,Del(j),',
  ',m \\On,m \\Op,j \\Ps m,Del(j),',
  ',m \\Op,m \\On,j \\Ps m,Del(j),',
  // via create then fold Op into Pn somehow
  ',j \\Pn m,m \\Op,m \\On,m \\Op,Del(j),',
  ',j \\Pn m,m \\On,m \\Op,m \\Op,Del(j),',
  ',j \\Pn m,m \\On,Del(j),m \\Op,m \\Op,',
  // Blb Pn
  ',m \\Op,\\Blb{j \\Pn m}{,}{,},Del(j),',
  ',m \\Op,j \\On,\\Blb{j \\Ps m}{,}{,},Del(j),',
];

for (const M of cands) {
  const results = {
    'S->M': just(7, start, M),
    'A->M': just(7, A, M),
    'M->B': just(7, M, B),
    'M->C': just(7, M, C),
    'M->D': just(7, M, D),
    'M->G': just(7, M, goal),
    'M->A': just(7, M, A),
  };
  const ok = Object.entries(results).filter(([, v]) => v);
  if (ok.length) console.log(fingerprint(M), ok);
}

// Full rewrite of proof using create + cancel correctly:
// Can we prove start => goal at all with a different path?
console.log('\n--- direct start->goal', just(7, start, goal));
console.log('A->goal', just(7, A, goal));
console.log('B->goal', just(7, B, goal));
console.log('C->goal', just(7, C, goal));
console.log('D->goal', just(7, D, goal));

// Path: start -create-> withOnOp -swap-> ... -cancel one pair leaves Op - stuck
// Unless Del absorbs Op: search
const delAbsorb = [
  ',j \\Pn m,Del(j),m \\Op,',
  ',j \\Pn m,Del(j),m \\On,m \\Op,',
  ',Del(j),j \\Pn m,',
];
for (const M of delAbsorb) {
  console.log('absorb', fingerprint(M), 'S->', just(7, start, M), '->G', just(7, M, goal), 'D->', just(7, D, M));
}
