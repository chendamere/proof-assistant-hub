import { stepsFor, just, hypFor, ensure, checkPath } from './ch19-lab';

const hyp = hypFor(148);
const s = stepsFor(148, 'then');
const step = (l: string, a: string, b: string) => {
  const j = just(148, ensure(a), ensure(b), hyp);
  console.log(`${l}: ${j ?? 'FAIL'}`);
  return !!j;
};

console.log('n', s.length);
// find the fail51-shaped hop
let idx = -1;
for (let i = 0; i < s.length - 1; i++) {
  const A = ensure(s[i]!);
  const B = ensure(s[i + 1]!);
  if (
    A.includes('i_1 \\nPu,j_1 \\nPu,i_1 \\On,j_1 \\On,Rc(i_1; j_1),i_2 \\nPu') &&
    B.includes('i_1 \\nPu,i_2 \\nPu,i_1 \\On,i_2 \\On,j_1 \\nPu')
  ) {
    idx = i;
    break;
  }
}
console.log('fail51 idx', idx);
if (idx < 0) {
  // rescan fails
  const fails: number[] = [];
  for (let i = 0; i < s.length - 1; i++) {
    if (!just(148, s[i]!, s[i + 1]!, hyp)) fails.push(i);
  }
  console.log('fails', fails.join(',') || 'NONE');
  for (const i of fails.slice(0, 3)) {
    console.log('FAIL', i);
    console.log('A', ensure(s[i]!));
    console.log('B', ensure(s[i + 1]!));
  }
  process.exit(0);
}

const A = ensure(s[idx]!);
const B = ensure(s[idx + 1]!);
console.log('A', A);
console.log('B', B);

// Normalize j_2\On → j_2 \On
const p = (tail: string) =>
  ensure(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, ${tail}`);

// A: i1 nPu, j1 nPu, i1 On, j1 On, Rc1, i2 nPu, j2 nPu, i2 On, j2 On, Rc2
// First move Rc1 right past i2 block? Or bubble i2 left through j1 block.

const path = [
  A,
  // bubble i2 nPu left past Rc1
  p('i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, Rc(i_1; j_1), j_2 \\nPu, i_2 \\On, j_2 \\On, Rc(i_2; j_2),'),
  p('i_1 \\nPu, j_1 \\nPu, i_1 \\On, i_2 \\nPu, j_1 \\On, Rc(i_1; j_1), j_2 \\nPu, i_2 \\On, j_2 \\On, Rc(i_2; j_2),'),
  p('i_1 \\nPu, j_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), j_2 \\nPu, i_2 \\On, j_2 \\On, Rc(i_2; j_2),'),
  p('i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), j_2 \\nPu, i_2 \\On, j_2 \\On, Rc(i_2; j_2),'),
  // bubble j2 nPu similarly
  p('i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, j_2 \\nPu, Rc(i_1; j_1), i_2 \\On, j_2 \\On, Rc(i_2; j_2),'),
  p('i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, i_1 \\On, j_2 \\nPu, j_1 \\On, Rc(i_1; j_1), i_2 \\On, j_2 \\On, Rc(i_2; j_2),'),
  p('i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, j_2 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), i_2 \\On, j_2 \\On, Rc(i_2; j_2),'),
  // bubble i2 On left past Rc1 and j1 On
  p('i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, j_2 \\nPu, i_1 \\On, j_1 \\On, i_2 \\On, Rc(i_1; j_1), j_2 \\On, Rc(i_2; j_2),'),
  p('i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, j_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\On, Rc(i_1; j_1), j_2 \\On, Rc(i_2; j_2),'),
  // bubble j2 On
  p('i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, j_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\On, j_2 \\On, Rc(i_1; j_1), Rc(i_2; j_2),'),
  // now: i1 nPu, i2 nPu, j1 nPu, j2 nPu, i1 On, i2 On, j1 On, j2 On, Rc1, Rc2
  // want: i1 nPu, i2 nPu, i1 On, i2 On, j1 nPu, j2 nPu, j1 On, j2 On, Rc1, Rc2
  // swap (j1 nPu, j2 nPu) with (i1 On, i2 On) via adjacent
  p('i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, i_1 \\On, j_2 \\nPu, i_2 \\On, j_1 \\On, j_2 \\On, Rc(i_1; j_1), Rc(i_2; j_2),'),
  p('i_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\nPu, j_2 \\nPu, i_2 \\On, j_1 \\On, j_2 \\On, Rc(i_1; j_1), Rc(i_2; j_2),'),
  p('i_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\nPu, i_2 \\On, j_2 \\nPu, j_1 \\On, j_2 \\On, Rc(i_1; j_1), Rc(i_2; j_2),'),
  p('i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, Rc(i_1; j_1), Rc(i_2; j_2),'),
  B,
];

for (let i = 0; i < path.length - 1; i++) {
  const ok = step(`p${i}→${i + 1}`, path[i]!, path[i + 1]!);
  if (!ok) {
    console.log('broke at', i);
    console.log('from', ensure(path[i]!));
    console.log('to  ', ensure(path[i + 1]!));
    break;
  }
}
const f = checkPath(148, path.map(ensure), hyp, false);
console.log('full path', f < 0 ? 'OK' : 'broke ' + f);
