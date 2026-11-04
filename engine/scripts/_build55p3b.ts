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

// Opening through unfold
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

// Mirror proof2: IsCj left toward nPu — first past P rightward for nPu, or nPu left past P
// Current: In, IsCi, IsCj, P, i nPu, Cpo(r1), r1 On, i On, Rcpoi, Rcpoj
// Like p2: In, IsCi, i nPu, IsCj, Cpo..., — so move IsCj right past P next to nPu, then swap
step(
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, IsCpo(j;r_2), j \\nPc r_1, r_1 \\nPc r_2, i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),',
  'IsCj past inPc'
);
step(
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, j \\nPc r_1, IsCpo(j;r_2), r_1 \\nPc r_2, i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),',
  'IsCj past jnPc'
);
step(
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, IsCpo(j;r_2), i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),',
  'IsCj past r1nPc'
);
step(
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, i \\nPu, IsCpo(j;r_2), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),',
  'IsCj past nPu'
);

// nPu left past P to IsCi
step(
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, j \\nPc r_1, i \\nPu, r_1 \\nPc r_2, IsCpo(j;r_2), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),',
  'nPu left'
);
step(
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, i \\nPu, j \\nPc r_1, r_1 \\nPc r_2, IsCpo(j;r_2), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),'
);
step(
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, IsCpo(j;r_2), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),'
);
step(
  ',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, IsCpo(j;r_2), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),',
  'nPu past In via IsCi?'
);
