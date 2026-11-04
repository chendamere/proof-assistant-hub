import { just, hypFor, fingerprint, ensure } from './ch27-lab.ts';
import fs from 'fs';

const THM = 55;
const hyp = hypFor(THM, 2);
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

// Replay verified prefix through hyp+reverse to pre-nPc (from _probe55then2 steps 0..33)
const prefix = [
  ',i \\nPu, \\In \\Ps i, IsCpo(i;r), IsCpo(j;r), Rcpo(i;r), Rcpo(j;r),',
  ',i \\nPu, IsCpo(i;r), \\In \\Ps i, IsCpo(j;r), Rcpo(i;r), Rcpo(j;r),',
  ',IsCpo(i;r), i \\nPu, \\In \\Ps i, IsCpo(j;r), Rcpo(i;r), Rcpo(j;r),',
  ',IsCpo(i;r), \\In \\Ps i, i \\nPu, IsCpo(j;r), Rcpo(i;r), Rcpo(j;r),',
  ',\\In \\Ps i, IsCpo(i;r), i \\nPu, IsCpo(j;r), Rcpo(i;r), Rcpo(j;r),',
  ',\\In \\Ps i, IsCpo(i;r), IsCpo(j;r), i \\nPu, Rcpo(i;r), Rcpo(j;r),',
  ',\\In \\Ps i, IsCpo(i;r), IsCpo(j;r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r), Rcpo(j;r),',
  ',\\In \\Ps i, IsCpo(i;r), i \\nPu, IsCpo(j;r), Cpo(r), r \\On, i \\On, Rcpo(i;r), Rcpo(j;r),',
  ',i \\nPu, IsCpo(i;r), \\In \\Ps i, IsCpo(j;r), Cpo(r), r \\On, i \\On, Rcpo(i;r), Rcpo(j;r),',
  ',i \\nPu, IsCpo(i;r), IsCpo(j;r), \\In \\Ps i, Cpo(r), r \\On, i \\On, Rcpo(i;r), Rcpo(j;r),',
  ',i \\nPu, IsCpo(i;r), IsCpo(j;r), Cpo(r), \\In \\Ps i, r \\On, i \\On, Rcpo(i;r), Rcpo(j;r),',
  ',i \\nPu, IsCpo(i;r), IsCpo(j;r), Cpo(r), r \\On, \\In \\Ps i, i \\On, Rcpo(i;r), Rcpo(j;r),',
  ',i \\nPu, IsCpo(i;r), Cpo(r), r \\On, IsCpo(j;r), \\In \\Ps i, i \\On, Rcpo(i;r), Rcpo(j;r),',
  ',i \\nPu, IsCpo(i;r), Cpo(r), r \\On, \\In \\Ps i, IsCpo(j;r), i \\On, Rcpo(i;r), Rcpo(j;r),',
  ',i \\nPu, IsCpo(i;r), Cpo(r), r \\On, \\In \\Ps i, i \\On, IsCpo(j;r), Rcpo(i;r), Rcpo(j;r),',
  ',i \\nPu, Cpo(r), r \\On, IsCpo(i;r), \\In \\Ps i, i \\On, IsCpo(j;r), Rcpo(i;r), Rcpo(j;r),',
  ',i \\nPu, Cpo(r), r \\On, \\In \\Ps i, IsCpo(i;r), i \\On, IsCpo(j;r), Rcpo(i;r), Rcpo(j;r),',
  ',i \\nPu, Cpo(r), r \\On, \\In \\Ps i, i \\On, IsCpo(i;r), IsCpo(j;r), Rcpo(i;r), Rcpo(j;r),',
  ',i \\nPu, Cpo(r), r \\On, i \\On, \\In \\Pn i, IsCpo(i;r), IsCpo(j;r), Rcpo(i;r), Rcpo(j;r),',
  ',i \\nPu, Cpo(r), r \\On, i \\On, \\In \\Pn i, IsCpo(i;r), IsCpo(j;r), Rcpo(j;r), Rcpo(i;r),',
  ',i \\nPu, Cpo(r), r \\On, \\In \\Ps i, i \\On, IsCpo(i;r), IsCpo(j;r), Rcpo(j;r), Rcpo(i;r),',
  ',i \\nPu, Cpo(r), r \\On, \\In \\Ps i, IsCpo(i;r), i \\On, IsCpo(j;r), Rcpo(j;r), Rcpo(i;r),',
  ',i \\nPu, Cpo(r), r \\On, IsCpo(i;r), \\In \\Ps i, i \\On, IsCpo(j;r), Rcpo(j;r), Rcpo(i;r),',
  ',i \\nPu, IsCpo(i;r), Cpo(r), r \\On, \\In \\Ps i, i \\On, IsCpo(j;r), Rcpo(j;r), Rcpo(i;r),',
  ',i \\nPu, IsCpo(i;r), Cpo(r), \\In \\Ps i, r \\On, i \\On, IsCpo(j;r), Rcpo(j;r), Rcpo(i;r),',
  ',IsCpo(i;r), i \\nPu, Cpo(r), \\In \\Ps i, r \\On, i \\On, IsCpo(j;r), Rcpo(j;r), Rcpo(i;r),',
  ',IsCpo(i;r), i \\nPu, \\In \\Ps i, Cpo(r), r \\On, i \\On, IsCpo(j;r), Rcpo(j;r), Rcpo(i;r),',
  ',IsCpo(i;r), \\In \\Ps i, i \\nPu, Cpo(r), r \\On, i \\On, IsCpo(j;r), Rcpo(j;r), Rcpo(i;r),',
  ',\\In \\Ps i, IsCpo(i;r), i \\nPu, Cpo(r), r \\On, i \\On, IsCpo(j;r), Rcpo(j;r), Rcpo(i;r),',
  ',\\In \\Ps i, IsCpo(i;r), i \\nPu, Cpo(r), r \\On, IsCpo(j;r), i \\On, Rcpo(j;r), Rcpo(i;r),',
  ',IsCpo(i;r), \\In \\Ps i, i \\nPu, Cpo(r), r \\On, IsCpo(j;r), i \\On, Rcpo(j;r), Rcpo(i;r),',
  ',IsCpo(i;r), i \\nPu, \\In \\Ps i, Cpo(r), r \\On, IsCpo(j;r), i \\On, Rcpo(j;r), Rcpo(i;r),',
  ',i \\nPu, IsCpo(i;r), \\In \\Ps i, Cpo(r), r \\On, IsCpo(j;r), i \\On, Rcpo(j;r), Rcpo(i;r),',
  ',i \\nPu, \\In \\Ps i, IsCpo(i;r), Cpo(r), r \\On, IsCpo(j;r), i \\On, Rcpo(j;r), Rcpo(i;r),',
  ',\\In \\Ps i, i \\nPu, IsCpo(i;r), Cpo(r), r \\On, IsCpo(j;r), i \\On, Rcpo(j;r), Rcpo(i;r),',
];
for (const s of prefix) step(s);

// Make IsCj,Rcpoj adjacent by moving iOn right past Rcpoj
step(
  ',\\In \\Ps i, i \\nPu, IsCpo(i;r), Cpo(r), r \\On, IsCpo(j;r), Rcpo(j;r), i \\On, Rcpo(i;r),',
  'iOn past Rcpoj'
);

// Drop Rcpo(j) via rcpo-52
step(
  ',\\In \\Ps i, i \\nPu, IsCpo(i;r), Cpo(r), r \\On, \\sim, IsCpo(j;r), i \\On, Rcpo(i;r),',
  'rcpo-52 drop Rcpoj'
);

// Move IsCj and ~ right past iOn, or move iOn left past them to reunite trio
step(
  ',\\In \\Ps i, i \\nPu, IsCpo(i;r), Cpo(r), r \\On, i \\On, \\sim, IsCpo(j;r), Rcpo(i;r),',
  'iOn past ~ IsCj'
);

// Fold
step(
  ',\\In \\Ps i, i \\nPu, IsCpo(i;r), \\sim, IsCpo(j;r), Rcpo(i;r),',
  'fold'
);

// Restore Rcpo(j): ~, IsCpo(j) → IsCpo(j), Rcpo(j)
step(
  ',\\In \\Ps i, i \\nPu, IsCpo(i;r), IsCpo(j;r), Rcpo(j;r), Rcpo(i;r),',
  'restore Rcpoj'
);

// Final
step(',i \\nPu, \\In \\Ps i, IsCpo(i;r), IsCpo(j;r), Rcpo(j;r), Rcpo(i;r),', 'nPu front');

console.log('PATH OK n=', path.length);
fs.writeFileSync('engine/scripts/_path55p2.json', JSON.stringify(path, null, 2));
const tex = path
  .map((s, i) => {
    const body = s.replace(/^,/, ', ').replace(/,/g, ', ').replace(/\s+/g, ' ').replace(/^, /, ',').replace(/, $/, ',');
    // better from ensure of original-ish
    const nice = ensure(s).replace(/\s+/g, ' ').trim();
    return i === 0 ? nice + '\\\\' : '\\Rq' + nice + ' \\\\';
  })
  .join('\n');
fs.writeFileSync('engine/scripts/_path55p2.texsnippet', tex + '\n');
