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

// continue from p3c end state
step(
  ',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, Cpo(r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, r_1 \\On, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),'
);

// reunite r1 On with Cpo(r1)
step(
  ',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, Cpo(r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\On, r_1 \\nPc r_2, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),',
  'r1On left'
);
step(
  ',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, Cpo(r_1), IsCpo(j;r_2), i \\nPc r_2, r_1 \\On, j \\nPc r_1, r_1 \\nPc r_2, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),'
);
step(
  ',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, Cpo(r_1), IsCpo(j;r_2), r_1 \\On, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),'
);
step(
  ',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, Cpo(r_1), r_1 \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),',
  'r1On past IsCj'
);

// Cpo,r1 On past In
step(
  ',i \\nPu, IsCpo(i;r_1), Cpo(r_1), \\In \\Ps i, r_1 \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),',
  'Cpo past In'
);
step(
  ',i \\nPu, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),',
  'r1On past In'
);

// rcpo-8 IsCi past Cpo,r1 On
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),',
  'rcpo-8'
);

// Bring i On left past P and IsCj to after In
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, i \\On, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, IsCpo(j;r_2), i \\nPc r_2, i \\On, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, IsCpo(j;r_2), i \\On, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, i \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),',
  'iOn past IsCj'
);

// rcpo-13 + rcpo-12 for IsCi past In and i On — but IsCj is after i On!
// Need IsCi, IsCj both after In Pn for hyp. So: In, i On, IsCi, IsCj, P...
// Currently: IsCi, In, i On, IsCj, P...
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), i \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),',
  'rcpo-13'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),',
  'IsCi past iOn'
);

// nsiin
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, i \\On, \\In \\Pn i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),',
  'nsiin'
);

// hyp
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, i \\On, \\In \\Pn i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
  'hyp'
);

// reverse nsiin
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
  'rev nsiin'
);

console.log('at', path.length, fingerprint(path[path.length - 1]!));
