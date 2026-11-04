/**
 * Full verified then-path for thm55 proof1.
 */
import fs from 'fs';
import { just, hypFor, fingerprint, ensure } from './ch27-lab.ts';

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
      // also try rcpo-8 style: IsCpo with following Cpo,rOn
      throw new Error('bad@' + (path.length - 1));
    }
    console.log(`${path.length - 1}->${path.length}: ${j}${note ? ' // ' + note : ''}`);
  }
  path.push(fingerprint(ee));
}

// ===== Opening (TeX 0..7) =====
step(',i \\nPu, \\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),');
step(',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),');
step(',IsCpo(i;r_1), i \\nPu, \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),');
step(',IsCpo(i;r_1), \\In \\Ps i, i \\nPu, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),');
step(',IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, i \\nPu, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),');
step(',IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, i \\nPu, Cpo(r_2), Rcpo(i;r_1),');
step(',IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), i \\nPu, Rcpo(i;r_1),');
step(',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), i \\nPu, Rcpo(i;r_1),');

// unfold + bring nPu left (TeX 8..16)
step(
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),'
);
step(
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, i \\nPu, Cpo(r_2), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),'
);
step(
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, i \\nPu, r_1 \\nPc r_2, Cpo(r_2), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),'
);
step(
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),'
);
step(
  ',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),'
);
step(
  ',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, \\In \\Ps i, r_1 \\nPc r_2, Cpo(r_2), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),'
);
step(
  ',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, \\In \\Ps i, Cpo(r_2), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),'
);
step(
  ',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), \\In \\Ps i, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),'
);
step(
  ',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Cpo(r_1), \\In \\Ps i, r_1 \\On, i \\On, Rcpo(i;r_1),'
);
step(
  ',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, Rcpo(i;r_1),'
);

// ===== Jump 17 mid: park Cpo(r1),r1 On left of P; IsCpo right of P =====
step(
  ',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_1), Cpo(r_2), r_1 \\On, \\In \\Ps i, i \\On, Rcpo(i;r_1),',
  'Cpo swap'
);
step(
  ',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_1), r_1 \\On, Cpo(r_2), \\In \\Ps i, i \\On, Rcpo(i;r_1),',
  'r1On past Cpo(r2)'
);
step(
  ',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, Cpo(r_1), r_1 \\nPc r_2, r_1 \\On, Cpo(r_2), \\In \\Ps i, i \\On, Rcpo(i;r_1),',
  'Cpo(r1) past r1nPc'
);
step(
  ',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, Cpo(r_1), r_1 \\On, r_1 \\nPc r_2, Cpo(r_2), \\In \\Ps i, i \\On, Rcpo(i;r_1),',
  'r1On past r1nPc'
);
step(
  ',i \\nPu, IsCpo(i;r_1), Cpo(r_1), i \\nPc r_2, r_1 \\On, r_1 \\nPc r_2, Cpo(r_2), \\In \\Ps i, i \\On, Rcpo(i;r_1),',
  'Cpo(r1) past inPc'
);
step(
  ',i \\nPu, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), \\In \\Ps i, i \\On, Rcpo(i;r_1),',
  'r1On past inPc'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), \\In \\Ps i, i \\On, Rcpo(i;r_1),',
  'rcpo-8'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, i \\nPc r_2, IsCpo(i;r_1), r_1 \\nPc r_2, Cpo(r_2), \\In \\Ps i, i \\On, Rcpo(i;r_1),',
  'IsCpo past inPc'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, i \\nPc r_2, r_1 \\nPc r_2, IsCpo(i;r_1), Cpo(r_2), \\In \\Ps i, i \\On, Rcpo(i;r_1),',
  'IsCpo past r1nPc'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), IsCpo(i;r_1), \\In \\Ps i, i \\On, Rcpo(i;r_1),',
  'IsCpo past Cpo(r2) = TeX18'
);

// TeX 18..21: bubble IsCpo/Cpo(r2) toward In for nsiin prep
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, i \\nPc r_2, r_1 \\nPc r_2, IsCpo(i;r_1), Cpo(r_2), \\In \\Ps i, i \\On, Rcpo(i;r_1),'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, i \\nPc r_2, r_1 \\nPc r_2, IsCpo(i;r_1), \\In \\Ps i, Cpo(r_2), i \\On, Rcpo(i;r_1),'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, i \\nPc r_2, r_1 \\nPc r_2, IsCpo(i;r_1), \\In \\Ps i, i \\On, Cpo(r_2), Rcpo(i;r_1),'
);

// Jump 21→22 mid: get to i nPu, Cpo(r1), r1 On, In Ps, i On, IsCpo, P, Rcpo
// Current: i nPu, Cpo(r1), r1 On, i nPc, r1 nPc, IsCpo, In Ps, i On, Cpo(r2), Rcpo
// Want:    i nPu, Cpo(r1), r1 On, In Ps, i On, IsCpo, i nPc, r1 nPc, Cpo(r2), Rcpo
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, i \\nPc r_2, IsCpo(i;r_1), r_1 \\nPc r_2, \\In \\Ps i, i \\On, Cpo(r_2), Rcpo(i;r_1),',
  'IsCpo left past r1nPc'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, \\In \\Ps i, i \\On, Cpo(r_2), Rcpo(i;r_1),',
  'IsCpo left past inPc'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), i \\nPc r_2, \\In \\Ps i, r_1 \\nPc r_2, i \\On, Cpo(r_2), Rcpo(i;r_1),',
  'In past r1nPc?'
);
