import { just, hypFor, fingerprint, ensure } from './ch27-lab.ts';
import fs from 'fs';

const THM = 55;
const hyp = hypFor(THM, 3);
const path: string[] = [];

function atoms(s: string): string[] {
  const t = fingerprint(s).replace(/^,/, '').replace(/,$/, '');
  const out: string[] = [];
  let depth = 0;
  let cur = '';
  for (const ch of t) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ',' && depth === 0) {
      out.push(cur.trim());
      cur = '';
    } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
function join(a: string[]) {
  return ensure(a.join(', '));
}
function step(e: string, note = '') {
  const ee = ensure(e);
  if (path.length) {
    const j = just(THM, path[path.length - 1]!, ee, hyp);
    if (!j) {
      console.log('FAIL', path.length - 1, note);
      console.log(' L', fingerprint(path[path.length - 1]!));
      console.log(' R', fingerprint(ee));
      const a = atoms(path[path.length - 1]!);
      for (let i = 0; i < a.length - 1; i++) {
        const b = a.slice();
        [b[i], b[i + 1]] = [b[i + 1]!, b[i]!];
        const c = join(b);
        const jj = just(THM, path[path.length - 1]!, c, hyp);
        if (jj) console.log('  adj', jj, fingerprint(c));
      }
      throw new Error('bad@' + (path.length - 1));
    }
    console.log(`${path.length - 1}->${path.length}: ${j}${note ? ' // ' + note : ''}`);
  }
  path.push(fingerprint(ee));
}

const prefix = [
  ',i \\nPu, \\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),',
  ',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),',
  ',IsCpo(i;r_1), i \\nPu, \\In \\Ps i, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),',
  ',IsCpo(i;r_1), \\In \\Ps i, i \\nPu, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),',
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),',
  ',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPu, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),',
  ',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, i \\nPu, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),',
  ',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, i \\nPu, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),',
  ',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, i \\nPu, Rcpo(i;r_1), Rcpo(j;r_2),',
  ',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),',
];
for (const s of prefix) step(s);

// Bubble nPu left through P toward IsCj/IsCi
step(
  ',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, i \\nPu, r_1 \\nPc r_2, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),'
);
step(
  ',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, i \\nPu, j \\nPc r_1, r_1 \\nPc r_2, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),'
);
step(
  ',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPu, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),'
);
step(
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),',
  'nPu past IsCj'
);
step(
  ',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),',
  'nPu past In/IsCi'
);

// Now like p2: move IsCj left past... wait we want Cpo left. Move Cpo(r1),r1 On left past P and IsCj?
// Target before nsiin: i nPu, Cpo(r1), r1 On, In Ps, i On, IsCi, IsCj, P, Rcpoi, Rcpoj
// Current: i nPu, IsCi, In, IsCj, P, Cpo(r1), r1 On, i On, Rcpoi, Rcpoj

// Move Cpo(r1), r1 On left — past P, IsCj, In — using adjacent swaps
step(
  ',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, Cpo(r_1), r_1 \\nPc r_2, r_1 \\On, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),',
  'Cpo past r1nPc'
);
step(
  ',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, IsCpo(j;r_2), i \\nPc r_2, Cpo(r_1), j \\nPc r_1, r_1 \\nPc r_2, r_1 \\On, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),',
  'Cpo past jnPc'
);
step(
  ',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, IsCpo(j;r_2), Cpo(r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, r_1 \\On, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),',
  'Cpo past inPc'
);
step(
  ',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, Cpo(r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, r_1 \\On, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),',
  'Cpo past IsCj'
);
