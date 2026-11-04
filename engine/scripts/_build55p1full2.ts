import { just, hypFor, fingerprint, ensure } from './ch27-lab.ts';
import fs from 'fs';

const THM = 55;
const hyp = hypFor(THM, 1);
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

// Load prefix through rcpo-8 by replaying known good steps
const prefix = [
  ',i \\nPu, \\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),',
  ',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),',
  ',IsCpo(i;r_1), i \\nPu, \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),',
  ',IsCpo(i;r_1), \\In \\Ps i, i \\nPu, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),',
  ',IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, i \\nPu, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),',
  ',IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, i \\nPu, Cpo(r_2), Rcpo(i;r_1),',
  ',IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), i \\nPu, Rcpo(i;r_1),',
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), i \\nPu, Rcpo(i;r_1),',
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),',
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, i \\nPu, Cpo(r_2), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),',
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, i \\nPu, r_1 \\nPc r_2, Cpo(r_2), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),',
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),',
  ',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),',
  ',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, \\In \\Ps i, r_1 \\nPc r_2, Cpo(r_2), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),',
  ',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, \\In \\Ps i, Cpo(r_2), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),',
  ',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), \\In \\Ps i, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),',
  ',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Cpo(r_1), \\In \\Ps i, r_1 \\On, i \\On, Rcpo(i;r_1),',
  ',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, Rcpo(i;r_1),',
  ',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_1), Cpo(r_2), r_1 \\On, \\In \\Ps i, i \\On, Rcpo(i;r_1),',
  ',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_1), r_1 \\On, Cpo(r_2), \\In \\Ps i, i \\On, Rcpo(i;r_1),',
  ',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, Cpo(r_1), r_1 \\nPc r_2, r_1 \\On, Cpo(r_2), \\In \\Ps i, i \\On, Rcpo(i;r_1),',
  ',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, Cpo(r_1), r_1 \\On, r_1 \\nPc r_2, Cpo(r_2), \\In \\Ps i, i \\On, Rcpo(i;r_1),',
  ',i \\nPu, IsCpo(i;r_1), Cpo(r_1), i \\nPc r_2, r_1 \\On, r_1 \\nPc r_2, Cpo(r_2), \\In \\Ps i, i \\On, Rcpo(i;r_1),',
  ',i \\nPu, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), \\In \\Ps i, i \\On, Rcpo(i;r_1),',
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), \\In \\Ps i, i \\On, Rcpo(i;r_1),',
];
for (const s of prefix) step(s);

// Current: i nPu, Cpo(r1), r1 On, IsCpo, i nPc, r1 nPc, Cpo(r2), In Ps, i On, Rcpo
// Bubble In left past Cpo(r2), r1 nPc, i nPc
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, \\In \\Ps i, Cpo(r_2), i \\On, Rcpo(i;r_1),',
  'In past Cpo(r2)'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), i \\nPc r_2, \\In \\Ps i, r_1 \\nPc r_2, Cpo(r_2), i \\On, Rcpo(i;r_1),',
  'In past r1nPc'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), i \\On, Rcpo(i;r_1),',
  'In past inPc'
);
// Bring i On left next to In (past P remnants)
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, i \\On, Cpo(r_2), Rcpo(i;r_1),',
  'iOn past Cpo(r2)'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, i \\On, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),',
  'iOn past r1nPc'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, i \\On, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),',
  'iOn past inPc'
);

// Now: i nPu, Cpo(r1), r1 On, IsCpo, In Ps, i On, P, Rcpo
// rcpo-13: IsCpo past In → In, IsCpo, i On  OR swap IsCpo with In first then IsCpo past i On
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), i \\On, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),',
  'rcpo-13'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),',
  'IsCpo past i On = nsiin ready'
);

// nsiin
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, i \\On, \\In \\Pn i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),',
  'nsiin'
);

// hyp
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, i \\On, \\In \\Pn i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  'hyp'
);

// reverse nsiin
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  'rev nsiin'
);

// Reverse toward fold: mirror TeX 354..362
// TeX: after rev nsiin goes to IsCpo past In reverse, etc.
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, i \\On, i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  'IsCpo left past iOn'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, i \\On, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  '?'
);
