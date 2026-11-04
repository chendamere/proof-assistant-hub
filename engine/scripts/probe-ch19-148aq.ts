import fs from 'fs';
import { just, ensure, hypFor, stepsFor } from './ch19-lab';

const hyp = hypFor(148);
const s = stepsFor(148, 'then');
console.log('n', s.length);

function ok(a: string, b: string) {
  const j = just(148, ensure(a), ensure(b), hyp);
  if (!j) throw new Error(`FAIL\nA ${ensure(a)}\nB ${ensure(b)}`);
  return ensure(b);
}

const lines: string[] = [];
const emit = (e: string) => lines.push(ensure(e));

// Start from fail137 A (= after our mids, current s[137])
let cur = ensure(s[137]!);
emit(cur);
console.log('start', cur.slice(0, 120));

// 137: reverse of fail51 shuffle — A has interleaved i/j, B has i-block then j-block with Rc split later
// A: i1 nPu, i2 nPu, i1 On, i2 On, j1 nPu, j2 nPu, j1 On, j2 On, Rc1, Rc2, hyp
// B: i1 nPu, j1 nPu, i1 On, j1 On, i2 nPu, j2 nPu, i2 On, j2 On, Rc1, Rc2, hyp
{
  const p = (t: string) =>
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, ${t} i_1 \\Pne i_2, j_1 \\Pne j_2,`;
  // reverse the fail51 reshuffle from goal back — use adjacent swaps
  const seq = [
    // from A toward B
    'i_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\nPu, i_2 \\On, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    'i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, i_1 \\On, i_2 \\On, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    'i_1 \\nPu, j_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, i_2 \\nPu, i_2 \\On, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, i_2 \\nPu, j_2 \\nPu, j_1 \\On, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, i_2 \\nPu, j_1 \\On, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
  ];
  for (const t of seq) {
    cur = ok(cur, p(t));
    emit(cur);
  }
  console.log('137 done', cur === ensure(s[138]!));
}

// 138: split Rc — reverse of gather
{
  const p = (t: string) =>
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, ${t} i_1 \\Pne i_2, j_1 \\Pne j_2,`;
  const seq = [
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, j_2 \\nPu, i_2 \\On, Rc(i_1; j_1), j_2\\On, Rc(i_2; j_2),',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, j_2 \\nPu, Rc(i_1; j_1), i_2 \\On, j_2\\On, Rc(i_2; j_2),',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, Rc(i_1; j_1), j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2),',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2),',
  ];
  for (const t of seq) {
    cur = ok(cur, p(t));
    emit(cur);
  }
  console.log('138 done', cur === ensure(s[139]!));
}

// 139: drop On — use null-52 style bifiu? or On elimination with nPu
{
  console.log('139 A', ensure(s[139]!).slice(0, 140));
  console.log('139 B', ensure(s[140]!).slice(0, 140));
  // Try dropping one On at a time
  const A = ensure(s[139]!);
  const m1 = ensure(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\On, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  const m2 = ensure(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  const m3 = ensure(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, i_2 \\On, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  const B = ensure(s[140]!);
  console.log('A→m1', just(148, A, m1, hyp));
  console.log('A→B', just(148, A, B, hyp));
  // Known: null-52 bifiu adds On; reverse drops. Or Os one-at-a-time with On next to matching
}

console.log('emitted', lines.length);
