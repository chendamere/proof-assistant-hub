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

// Before nsiin from p3d
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),'
);

// Bubble inPc right past jnPc, r1nPc
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), j \\nPc r_1, i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), j \\nPc r_1, r_1 \\nPc r_2, i \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), i \\nPc r_2, Rcpo(j;r_2),',
  'inPc past Rcpoi'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2), i \\nPc r_2,',
  'inPc past Rcpoj'
);

// Clear jnPc similarly
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), r_1 \\nPc r_2, j \\nPc r_1, Rcpo(i;r_1), Rcpo(j;r_2), i \\nPc r_2,'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), r_1 \\nPc r_2, Rcpo(i;r_1), j \\nPc r_1, Rcpo(j;r_2), i \\nPc r_2,',
  'jnPc past Rcpoi'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2), j \\nPc r_1, i \\nPc r_2,',
  'jnPc past Rcpoj'
);

// Clear r1nPc
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), Rcpo(i;r_1), r_1 \\nPc r_2, Rcpo(j;r_2), j \\nPc r_1, i \\nPc r_2,',
  'r1nPc past Rcpoi'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), Rcpo(i;r_1), Rcpo(j;r_2), r_1 \\nPc r_2, j \\nPc r_1, i \\nPc r_2,',
  'r1nPc past Rcpoj'
);

// Now IsCj adjacent to Rcpoi not Rcpoj. Hyp swaps Rcpos:
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, i \\On, \\In \\Pn i, IsCpo(i;r_1), IsCpo(j;r_2), Rcpo(i;r_1), Rcpo(j;r_2), r_1 \\nPc r_2, j \\nPc r_1, i \\nPc r_2,',
  'nsiin'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, i \\On, \\In \\Pn i, IsCpo(i;r_1), IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1), r_1 \\nPc r_2, j \\nPc r_1, i \\nPc r_2,',
  'hyp — IsCj now adjacent to Rcpoj!'
);
