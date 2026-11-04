import { just, ensure, hypFor, stepsFor } from './ch19-lab';

const hyp = hypFor(148);
const s = stepsFor(148, 'then');
const step = (l: string, a: string, b: string) => {
  const j = just(148, ensure(a), ensure(b), hyp);
  console.log(`${l}: ${j ?? 'FAIL'}`);
  if (!j) throw new Error(l);
  return ensure(b);
};

// Full path 137→end, collect mids (excluding A=s[137] and final B targets that already exist)
const lines: string[] = [];
const emit = (e: string) => {
  const x = ensure(e);
  if (lines.length && lines[lines.length - 1] === x) return;
  lines.push(x);
};

let cur = ensure(s[137]!);
emit(cur);

const pfx = ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,';
const sfx = ', i_1 \\Pne i_2, j_1 \\Pne j_2,';

// 137 On shuffle reverse (exact as.ts path)
{
  const bodies = [
    'i_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\nPu, i_2 \\On, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2)',
    'i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, i_1 \\On, i_2 \\On, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2)',
    'i_1 \\nPu, j_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2)',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, i_2 \\nPu, i_2 \\On, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2)',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2)',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, i_2 \\nPu, j_2 \\nPu, j_1 \\On, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2)',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, i_2 \\nPu, j_1 \\On, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2)',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2)',
  ];
  for (let i = 0; i < bodies.length; i++) {
    cur = step(`137.${i}`, cur, pfx + bodies[i] + sfx);
    emit(cur);
  }
}

// 138 Rc split
{
  const bodies = [
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, j_2 \\nPu, i_2 \\On, Rc(i_1; j_1), j_2\\On, Rc(i_2; j_2)',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, j_2 \\nPu, Rc(i_1; j_1), i_2 \\On, j_2\\On, Rc(i_2; j_2)',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, i_2 \\nPu, Rc(i_1; j_1), j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2)',
    'i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2)',
  ];
  for (const b of bodies) {
    cur = step('138', cur, pfx + b + sfx);
    emit(cur);
  }
}

// 139 drop On
{
  cur = step(
    '139a',
    cur,
    pfx + 'i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2)' + sfx
  );
  emit(cur);
  cur = step(
    '139b',
    cur,
    pfx + 'i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, Rc(i_2; j_2)' + sfx
  );
  emit(cur);
}

// 140 reorder
{
  for (const b of [
    'i_1 \\nPu, j_1 \\nPu, i_2 \\nPu, Rc(i_1; j_1), j_2 \\nPu, Rc(i_2; j_2)',
    'i_1 \\nPu, j_1 \\nPu, i_2 \\nPu, j_2 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)',
    'i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, j_2 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)',
    'i_2 \\nPu, i_1 \\nPu, j_1 \\nPu, j_2 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)',
    'i_2 \\nPu, i_1 \\nPu, j_2 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)',
    'i_2 \\nPu, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)',
  ]) {
    cur = step('140', cur, pfx + b + sfx);
    emit(cur);
  }
}

// 141 transfer reverse
{
  for (const b of [
    // need Pne adjacent for 138 transfer — from as.ts:
    // A→adj via 106: move i2 next to i1 Pne
  ]) {
    void b;
  }
  const seq = [
    `,\\In \\Ps i_1, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
    `,\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
    `,\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_1 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
  ];
  for (const n of seq) {
    cur = step('141', cur, n);
    emit(cur);
  }
}

// 142 undup
{
  for (const b of [
    'i_1 \\nPu, i_1 \\nPu, j_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)',
    'i_1 \\nPu, j_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)',
    'i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)',
  ]) {
    cur = step('142', cur, pfx + b + sfx);
    emit(cur);
  }
}

// 143 Bb intro + unfactor
{
  const m1b = pfx + 'i_1 \\nPu, \\Bb{j_1 \\Pu}{,}{, j_1 \\nPu,}, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx;
  cur = step('143a', cur, m1b);
  emit(cur);
  const u1 =
    pfx + '\\Bb{j_1 \\Pu}{, i_1 \\nPu,}{, i_1 \\nPu, j_1 \\nPu,}, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx;
  cur = step('143b', cur, u1);
  emit(cur);
  const u2 =
    pfx +
    '\\Bb{j_1 \\Pu}{, i_1 \\nPu, Rc(i_1; j_1),}{, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1),}, Rc(i_2; j_2)' +
    sfx;
  cur = step('143c', cur, u2);
  emit(cur);
  const u3 =
    pfx +
    '\\Bb{j_1 \\Pu}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2),}{, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2),}' +
    sfx;
  cur = step('143d', cur, u3);
  emit(cur);
  const u4 =
    pfx +
    '\\Bb{j_1 \\Pu}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},';
  cur = step('143e', cur, u4);
  emit(cur);
}

// 144 factor + bubble
{
  const m1 =
    pfx +
    'i_1 \\nPu, \\Bb{j_1 \\Pu}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},';
  cur = step('144a', cur, m1);
  emit(cur);
  const f4 =
    pfx +
    'i_1 \\nPu, \\Bb{j_1 \\Pu}{,}{, j_1 \\nPu,}, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,';
  // factor suffix one-by-one for safety
  const f1 =
    pfx +
    'i_1 \\nPu, \\Bb{j_1 \\Pu}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2,}{, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2,}, j_1 \\Pne j_2,';
  const f2 =
    pfx +
    'i_1 \\nPu, \\Bb{j_1 \\Pu}{, Rc(i_1; j_1), Rc(i_2; j_2),}{, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2),}, i_1 \\Pne i_2, j_1 \\Pne j_2,';
  const f3 =
    pfx +
    'i_1 \\nPu, \\Bb{j_1 \\Pu}{, Rc(i_1; j_1),}{, j_1 \\nPu, Rc(i_1; j_1),}, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,';
  for (const n of [f1, f2, f3, f4]) {
    cur = step('144f', cur, n);
    emit(cur);
  }
  // bubble i1 nPu left: currently In Ps, Pne, Pne, i1 nPu, Bb...
  // Want: i1 nPu, In Ps, Pne, Pne, Bb...
  const b1 = ensure(
    ',\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, \\Bb{j_1 \\Pu}{,}{, j_1 \\nPu,}, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
  );
  const b2 = ensure(
    ',\\In \\Ps i_1, i_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{j_1 \\Pu}{,}{, j_1 \\nPu,}, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
  );
  const b3 = ensure(
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{j_1 \\Pu}{,}{, j_1 \\nPu,}, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
  );
  cur = step('144b1', cur, b1);
  emit(cur);
  cur = step('144b2', cur, b2);
  emit(cur);
  cur = step('144b3', cur, b3);
  emit(cur);
}

// 145 drop Bb
{
  const mEmpty = ensure(
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{j_1 \\Pu}{,}{,}, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
  );
  cur = step('145a', cur, mEmpty);
  emit(cur);
  const B = ensure(s[146]!);
  cur = step('145b', cur, B);
  emit(cur);
}

console.log('final equals s[146]', cur === ensure(s[146]!));
console.log('steps collected', lines.length);

// Write mids as tex Rq lines (body after leading comma), single \\ line endings like out-148-mids
import fs from 'fs';
const tex = lines
  .map((e) => {
    const body = e.startsWith(',') ? e.slice(1) : e;
    return `\\Rq ,${body}\\\\`;
  })
  .join('\n');
fs.writeFileSync('engine/scripts/out-148-mids2.tex', tex);
console.log('wrote out-148-mids2.tex');
