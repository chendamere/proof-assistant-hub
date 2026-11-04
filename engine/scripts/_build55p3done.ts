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
    if (note) console.log(`${path.length - 1}->${path.length}: ${j} // ${note}`);
  }
  path.push(fingerprint(ee));
}

// ===== Opening through hyp (verified p3c+p3d) =====
const opening = [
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
for (const s of opening) step(s);

step(',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, i \\nPu, r_1 \\nPc r_2, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),');
step(',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, i \\nPu, j \\nPc r_1, r_1 \\nPc r_2, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),');
step(',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPu, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),');
step(',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),');
step(',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),');

step(',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, Cpo(r_1), r_1 \\nPc r_2, r_1 \\On, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),');
step(',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, IsCpo(j;r_2), i \\nPc r_2, Cpo(r_1), j \\nPc r_1, r_1 \\nPc r_2, r_1 \\On, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),');
step(',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, IsCpo(j;r_2), Cpo(r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, r_1 \\On, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),');
step(',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, Cpo(r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, r_1 \\On, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),');

step(',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, Cpo(r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\On, r_1 \\nPc r_2, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),');
step(',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, Cpo(r_1), IsCpo(j;r_2), i \\nPc r_2, r_1 \\On, j \\nPc r_1, r_1 \\nPc r_2, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),');
step(',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, Cpo(r_1), IsCpo(j;r_2), r_1 \\On, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),');
step(',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, Cpo(r_1), r_1 \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),');
step(',i \\nPu, IsCpo(i;r_1), Cpo(r_1), \\In \\Ps i, r_1 \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),');
step(',i \\nPu, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),');
step(',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),', 'rcpo-8');

step(',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, i \\On, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),');
step(',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, IsCpo(j;r_2), i \\nPc r_2, i \\On, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),');
step(',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, IsCpo(j;r_2), i \\On, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),');
step(',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, i \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),');
step(',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), i \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),');
step(',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),');
step(',i \\nPu, Cpo(r_1), r_1 \\On, i \\On, \\In \\Pn i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),', 'nsiin');
step(',i \\nPu, Cpo(r_1), r_1 \\On, i \\On, \\In \\Pn i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),', 'hyp');
step(',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),', 'rev nsiin');

// ===== Park passengers before unfold, then rcpo-25 fold =====
// In left past r1 On, Cpo, nPu
step(',i \\nPu, Cpo(r_1), \\In \\Ps i, r_1 \\On, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),');
step(',i \\nPu, \\In \\Ps i, Cpo(r_1), r_1 \\On, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),');
step(',\\In \\Ps i, i \\nPu, Cpo(r_1), r_1 \\On, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),', 'In before nPu');

// IsCi past i On, rcpo-8, then before nPu
step(',\\In \\Ps i, i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), i \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),');
step(',\\In \\Ps i, i \\nPu, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, i \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),', 'rcpo-8');
step(',i \\nPu, \\In \\Ps i, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, i \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),');
step(',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, Cpo(r_1), r_1 \\On, i \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),');
step(',IsCpo(i;r_1), i \\nPu, \\In \\Ps i, Cpo(r_1), r_1 \\On, i \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),');
step(',IsCpo(i;r_1), \\In \\Ps i, i \\nPu, Cpo(r_1), r_1 \\On, i \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),');
step(',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, Cpo(r_1), r_1 \\On, i \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),', 'IsCi parked');

// IsCj past i On, r1 On, Cpo, nPu
step(',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(j;r_2), i \\On, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),');
step(',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, Cpo(r_1), IsCpo(j;r_2), r_1 \\On, i \\On, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),');
step(',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, IsCpo(j;r_2), Cpo(r_1), r_1 \\On, i \\On, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),');
step(',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPu, Cpo(r_1), r_1 \\On, i \\On, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),', 'IsCj parked');

// inPc past i On, r1 On, Cpo, nPu
step(',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPu, Cpo(r_1), r_1 \\On, i \\nPc r_2, i \\On, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),');
step(',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPu, Cpo(r_1), i \\nPc r_2, r_1 \\On, i \\On, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),');
step(',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPu, i \\nPc r_2, Cpo(r_1), r_1 \\On, i \\On, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),');
step(',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, i \\nPu, Cpo(r_1), r_1 \\On, i \\On, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),', 'inPc parked');

// jnPc past i On, r1 On, Cpo, nPu
step(',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, i \\nPu, Cpo(r_1), r_1 \\On, j \\nPc r_1, i \\On, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),');
step(',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, i \\nPu, Cpo(r_1), j \\nPc r_1, r_1 \\On, i \\On, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),');
step(',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, i \\nPu, j \\nPc r_1, Cpo(r_1), r_1 \\On, i \\On, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),');
step(',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, i \\nPu, Cpo(r_1), r_1 \\On, i \\On, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),', 'jnPc parked');

// r1nPc past i On, r1 On, Cpo, nPu
step(',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, i \\nPu, Cpo(r_1), r_1 \\On, r_1 \\nPc r_2, i \\On, Rcpo(j;r_2), Rcpo(i;r_1),');
step(',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, i \\nPu, Cpo(r_1), r_1 \\nPc r_2, r_1 \\On, i \\On, Rcpo(j;r_2), Rcpo(i;r_1),');
step(',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, i \\nPu, r_1 \\nPc r_2, Cpo(r_1), r_1 \\On, i \\On, Rcpo(j;r_2), Rcpo(i;r_1),');
step(',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(j;r_2), Rcpo(i;r_1),', 'r1nPc parked');

// Rcpoj past i On, r1 On, Cpo, nPu
step(',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, i \\nPu, Cpo(r_1), r_1 \\On, Rcpo(j;r_2), i \\On, Rcpo(i;r_1),');
step(',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, i \\nPu, Cpo(r_1), Rcpo(j;r_2), r_1 \\On, i \\On, Rcpo(i;r_1),');
step(',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, i \\nPu, Rcpo(j;r_2), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),');
step(',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),', 'Rcpoj parked — fold ready');

// Fold
step(
  ',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\nPu, Rcpo(i;r_1),',
  'fold rcpo-25'
);

// Final: i nPu, In, IsCi, IsCj, P, Rcpoj, Rcpoi
step(',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, i \\nPu, Rcpo(j;r_2), Rcpo(i;r_1),');
step(',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, i \\nPu, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),');
step(',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, i \\nPu, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),');
step(',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPu, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),');
step(',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),');
step(',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),');
step(',i \\nPu, \\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),', 'final');

console.log('PATH OK n=', path.length);
fs.writeFileSync('engine/scripts/_path55p3.json', JSON.stringify(path, null, 2));

const tex = path
  .map((s, i) => {
    const nice = ensure(s).replace(/\s+/g, ' ').trim();
    return i === 0 ? nice + '\\\\' : '\\Rq' + nice + ' \\\\';
  })
  .join('\n');
fs.writeFileSync('engine/scripts/_path55p3.texsnippet', tex + '\n');
console.log('wrote path + texsnippet');
