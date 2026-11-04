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

// After rev nsiin from successful p3d hyp path
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),'
);

// Move IsCj past all of P to sit before Rcpoj
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1),',
  'IsCj past P'
);

// Reverse to fold prep like p2: get In, i nPu, IsCi, Cpo, r1 On, IsCj, Rcpoj, i On, Rcpoi, P
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), i \\On, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1),',
  'IsCi past iOn'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, i \\On, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1),'
);
step(
  ',i \\nPu, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1),',
  'rcpo-8'
);
step(
  ',i \\nPu, IsCpo(i;r_1), Cpo(r_1), \\In \\Ps i, r_1 \\On, i \\On, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1),'
);
step(
  ',IsCpo(i;r_1), i \\nPu, Cpo(r_1), \\In \\Ps i, r_1 \\On, i \\On, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1),'
);
step(
  ',IsCpo(i;r_1), i \\nPu, \\In \\Ps i, Cpo(r_1), r_1 \\On, i \\On, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1),'
);
step(
  ',IsCpo(i;r_1), \\In \\Ps i, i \\nPu, Cpo(r_1), r_1 \\On, i \\On, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1),'
);
step(
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, Cpo(r_1), r_1 \\On, i \\On, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1),'
);

// Move P right past IsCj,Rcpoj? Or move IsCj,Rcpoj left past P and i On to after r1 On
// Current: In, IsCi, i nPu, Cpo, r1 On, i On, P, IsCj, Rcpoj, Rcpoi
// Move IsCj,Rcpoj left past P:
step(
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, Cpo(r_1), r_1 \\On, i \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
  'IsCj left past P — wait that undoes'
);
