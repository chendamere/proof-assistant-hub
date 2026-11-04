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

// Resume from after hyp+rev nsiin by replaying — use saved JSON if we write incrementally
// For speed, hardcode the verified chain up to rev nsiin (from full2, 0..35)
const prefix = JSON.parse(
  fs.existsSync('engine/scripts/_path55p1 partial.json')
    ? fs.readFileSync('engine/scripts/_path55p1 partial.json', 'utf8')
    : 'null'
);

// Rebuild quickly: import from a compact list
const steps: string[] = [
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
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, \\In \\Ps i, Cpo(r_2), i \\On, Rcpo(i;r_1),',
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), i \\nPc r_2, \\In \\Ps i, r_1 \\nPc r_2, Cpo(r_2), i \\On, Rcpo(i;r_1),',
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), i \\On, Rcpo(i;r_1),',
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, i \\On, Cpo(r_2), Rcpo(i;r_1),',
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, i \\On, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),',
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, i \\On, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),',
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), i \\On, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),',
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),',
  ',i \\nPu, Cpo(r_1), r_1 \\On, i \\On, \\In \\Pn i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),',
  ',i \\nPu, Cpo(r_1), r_1 \\On, i \\On, \\In \\Pn i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
];
for (const s of steps) step(s);

// reverse IsCpo past i On then past In
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), i \\On, i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  'rcpo-12 rev'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, i \\On, i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  'rcpo-13'
);

// TeX-like: move Cpo(r1),r1 On right toward fold position with i On, then fold
// Want eventually: In Ps, IsCpo, i nPu, Rcpo, i nPc, r1 nPc, Cpo(r2)
// Mirror p0 reverse: bring unfold atoms contiguous as i nPu, Cpo(r1), r1 On, i On, Rcpo then fold
// Current: i nPu, Cpo(r1), r1 On, IsCpo, In Ps, i On, i nPc, r1 nPc, Rcpo, Cpo(r2)

// Move i On left next to r1 On (past In, IsCpo) — or move IsCpo/In right past i On first
// Follow TeX 355-361 style:
// Rq, i nPu, IsCpo, Cpo(r1), r1 On, In, i On, i nPc, r1 nPc, Rcpo, Cpo(r2)
step(
  ',i \\nPu, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  'rcpo-8 reverse? IsCpo left past Cpo pair'
);
step(
  ',i \\nPu, IsCpo(i;r_1), Cpo(r_1), \\In \\Ps i, r_1 \\On, i \\On, i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  'In past r1On'
);
step(
  ',IsCpo(i;r_1), i \\nPu, Cpo(r_1), \\In \\Ps i, r_1 \\On, i \\On, i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  'IsCpo past nPu'
);
step(
  ',IsCpo(i;r_1), i \\nPu, \\In \\Ps i, Cpo(r_1), r_1 \\On, i \\On, i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  'In past Cpo'
);
step(
  ',IsCpo(i;r_1), \\In \\Ps i, i \\nPu, Cpo(r_1), r_1 \\On, i \\On, i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  'In past nPu'
);
step(
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, Cpo(r_1), r_1 \\On, i \\On, i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  'rcpo-13'
);

// Fold: i nPu, Cpo(r1), r1 On, i On, ... Rcpo → i nPu, Rcpo
// Need Cpo(r1),r1 On,i On contiguous immediately before something foldable.
// Contiguous already: i nPu, Cpo(r1), r1 On, i On, i nPc, ...
// Fold rule typically needs them next to Rcpo. Move P and Cpo(r2) or move trio next to Rcpo.
step(
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2),',
  'bubble Rcpo left past P? or P right past Rcpo'
);
