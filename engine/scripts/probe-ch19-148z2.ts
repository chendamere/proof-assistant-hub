import { just, hypFor, stepsFor, ensure, checkPath } from './ch19-lab';

const hyp = hypFor(148);
const s = stepsFor(148, 'then');
const step = (l: string, a: string, b: string) => {
  const j = just(148, ensure(a), ensure(b), hyp);
  console.log(`${l}: ${j ?? 'FAIL'}`);
  return !!j;
};

// FAIL 60 finer: bubble Rc1 right / shuffle like reverse of 1505 path but with Ons present
{
  console.log('=== FAIL 60 fine ===');
  const A = ensure(s[60]!);
  const B = ensure(s[61]!);
  const path = [
    A,
    // Rc1 past i2 nPu
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, Rc(i_1; j_1), j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2),',
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, j_2 \\nPu, Rc(i_1; j_1), i_2 \\On, j_2\\On, Rc(i_2; j_2),',
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, j_2 \\nPu, i_2 \\On, Rc(i_1; j_1), j_2\\On, Rc(i_2; j_2),',
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    // now bubble i2 left through j1 On / i1 On / j1 nPu
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\On, i_2 \\nPu, j_1 \\On, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\On, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    // bubble j2 similarly
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, i_1 \\On, j_2 \\nPu, j_1 \\On, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, j_2 \\nPu, i_1 \\On, j_1 \\On, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    // bubble i2 On left past j1 On
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, j_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    B,
  ];
  const f = checkPath(148, path.map(ensure), hyp, true);
  console.log('path', f < 0 ? 'OK' : 'broke ' + f);
  for (let i = 0; i < path.length - 1; i++) {
    step(`${i}→${i + 1}`, path[i]!, path[i + 1]!);
  }
}

// FAIL 61: move each Pne right one-by-one with only adjacent swaps
{
  console.log('\n=== FAIL 61 fine ===');
  const A = ensure(s[61]!);
  const B = ensure(s[62]!);
  // A: In Ps, i1 Pne i2, j1 Pne j2, i1 nPu, i2 nPu, i1 On, i2 On, j1 nPu, j2 nPu, j1 On, j2 On, Rc1, Rc2
  // B: In Ps, i1 nPu, i2 nPu, i1 On, i2 On, j1 nPu, j2 nPu, j1 On, j2 On, i1 Pne i2, j1 Pne j2, Rc1, Rc2
  let cur = A;
  const mids = [
    ',\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    ',\\In \\Ps i_1, i_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    ',\\In \\Ps i_1, i_1 \\nPu, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    ',\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    ',\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    ',\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    ',\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    ',\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    ',\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, i_1 \\Pne i_2, j_1 \\Pne j_2, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    ',\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),',
    B,
  ];
  const path = [A, ...mids];
  // dedupe identity at end
  const f = checkPath(148, path.map(ensure), hyp, true);
  console.log('path', f < 0 ? 'OK' : 'broke ' + f);
  for (let i = 0; i < path.length - 1; i++) {
    step(`${i}→${i + 1}`, path[i]!, path[i + 1]!);
  }
}

// Ps ↔ Pn: try known library ids
{
  console.log('\n=== Ps/Pn library ===');
  const a = ensure(
    ',\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),'
  );
  const b = ensure(
    ',\\In \\Pn i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),'
  );
  step('Ps→Pn', a, b);
  // via \\Ps i_1 ↔ i_1 \\Ps then In?
  const c1 = ensure(
    ',\\Ps i_1 \\In, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),'
  );
  const c2 = ensure(
    ',\\Pn i_1 \\In, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),'
  );
  step('In Ps → Ps In', a, c1);
  step('Ps In → Pn In', c1, c2);
  step('Pn In → In Pn', c2, b);
}
