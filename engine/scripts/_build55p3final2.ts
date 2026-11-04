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

// Get to iOn just before Rcpoi first (verified prefix from final.ts intent)
const prefix = [
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), i \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\On, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, i \\On, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, i \\On, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, i \\On, Rcpo(j;r_2), Rcpo(i;r_1),',
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1),',
];
for (const s of prefix) step(s);

// Current: i nPu, Cpo, r1 On, In, IsCi, IsCj, P, Rcpoj, i On, Rcpoi
// Move In right past IsCi, IsCj, P, Rcpoj, i On, Rcpoi
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1),',
  'In past IsCi'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), IsCpo(j;r_2), \\In \\Ps i, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1),',
  'In past IsCj'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, \\In \\Ps i, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1),'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, \\In \\Ps i, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1),'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, \\In \\Ps i, Rcpo(j;r_2), i \\On, Rcpo(i;r_1),'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), \\In \\Ps i, i \\On, Rcpo(i;r_1),'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, \\In \\Ps i, Rcpo(i;r_1),'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1), \\In \\Ps i,',
  'In after Rcpoi'
);

// Similarly move IsCi, IsCj, P, Rcpoj right past i On, Rcpoi
// Current: i nPu, Cpo, r1 On, IsCi, IsCj, P, Rcpoj, i On, Rcpoi, In
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(j;r_2), IsCpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1), \\In \\Ps i,',
  'swap IsCs?'
);
