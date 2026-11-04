import fs from 'fs';
import { just, ensure, hypFor, stepsFor } from './ch19-lab';

const hyp = hypFor(148);
const s = stepsFor(148, 'then');
const step = (l: string, a: string, b: string) => {
  const j = just(148, ensure(a), ensure(b), hyp);
  console.log(`${l}: ${j ?? 'FAIL'}`);
  if (!j) throw new Error(l);
  return ensure(b);
};

const lines: string[] = [];
const emit = (e: string) => lines.push(ensure(e));

// Rebuild from 137 through end
let cur = ensure(s[137]!);
emit(cur);

// 137
{
  const p = (t: string) =>
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, ${t} i_1 \\Pne i_2, j_1 \\Pne j_2,`;
  for (const t of [
    'i_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\nPu, i_2 \\On, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    'i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, i_1 \\On, i_2 \\On, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    'i_1 \\nPu, j_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, i_2 \\nPu, i_2 \\On, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, i_2 \\nPu, j_2 \\nPu, j_1 \\On, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, i_2 \\nPu, j_1 \\On, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),',
  ]) {
    cur = step('137', cur, p(t));
    emit(cur);
  }
}

// 138
{
  const p = (t: string) =>
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, ${t} i_1 \\Pne i_2, j_1 \\Pne j_2,`;
  for (const t of [
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, j_2 \\nPu, i_2 \\On, Rc(i_1; j_1), j_2\\On, Rc(i_2; j_2),',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, j_2 \\nPu, Rc(i_1; j_1), i_2 \\On, j_2\\On, Rc(i_2; j_2),',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, Rc(i_1; j_1), j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2),',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2),',
  ]) {
    cur = step('138', cur, p(t));
    emit(cur);
  }
}

// 139 drop On via rc-5
{
  const m1 = ensure(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  const m2 = ensure(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  cur = step('139a', cur, m1);
  emit(cur);
  cur = step('139b', cur, m2);
  emit(cur);
  console.log('139=s140', cur === ensure(s[140]!));
}

// 140-145: dump and probe
for (const i of [140, 141, 142, 143, 144, 145]) {
  console.log(`\n=== ${i} ===`);
  console.log('A', ensure(s[i]!).slice(0, 160));
  if (s[i + 1]) console.log('B', ensure(s[i + 1]!).slice(0, 160));
  console.log('direct', just(148, s[i]!, s[i + 1]!, hyp));
}

// 140 reorder
{
  console.log('\n=== 140 path ===');
  const A = ensure(s[140]!);
  const B = ensure(s[141]!);
  // A: i1 nPu j1 nPu Rc1, i2 nPu j2 nPu Rc2, hyp
  // B: i2 nPu j2 nPu, i1 nPu j1 nPu, Rc1 Rc2, hyp
  const m1 = ensure(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_2 \\nPu, Rc(i_1; j_1), j_2 \\nPu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  const m2 = ensure(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, j_2 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  // use fail49-style bubble reverse
  const seq = [
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_2 \\nPu, Rc(i_1; j_1), j_2 \\nPu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_2 \\nPu, j_2 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, j_2 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, i_1 \\nPu, j_1 \\nPu, j_2 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, i_1 \\nPu, j_2 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
  ];
  let c = A;
  for (let i = 0; i < seq.length; i++) {
    const n = ensure(seq[i]!);
    const j = just(148, c, n, hyp);
    console.log(`140.${i}`, j ?? 'FAIL');
    if (!j) break;
    c = n;
  }
  console.log('=B', c === B);
}

// 141 transfer reverse (i2→i1 via 138 reverse)
{
  console.log('\n=== 141 ===');
  const A = ensure(s[141]!);
  const B = ensure(s[142]!);
  // A: i2 nPu j2 nPu i1 nPu j1 nPu Rc hyp
  // B: i1 nPu j1 nPu i1 nPu j1 nPu Rc hyp  — transfer back
  const t1 = ensure(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_1 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  // need j2 next to j1 Pne for 138, and i2 next to i1 Pne
  const seq = [
    `,\\In \\Ps i_1, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
    `,\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
    `,\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_1 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
  ];
  let c = A;
  // first reorder to get adjacency
  const r1 = ensure(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\nPu, i_2 \\nPu, j_2 \\nPu, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  console.log('A→adj', just(148, A, seq[0]!, hyp));
  for (let i = 0; i < seq.length; i++) {
    const n = ensure(seq[i]!);
    const j = just(148, c, n, hyp);
    console.log(`141.${i}`, j ?? 'FAIL');
    if (!j) break;
    c = n;
  }
  console.log('=B', c === B);
}

fs.writeFileSync(
  'engine/scripts/out-148-mids2.tex',
  lines
    .map((e) => {
      const body = e.startsWith(',') ? e.slice(1) : e;
      return `\\Rq ,${body}\\\\\\\\`;
    })
    .join('\n')
);
console.log('wrote partial mids2', lines.length);
