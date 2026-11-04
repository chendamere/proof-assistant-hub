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

step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),'
);

// r1nPc is already next to Rcpoi — move past Rcpoi then Rcpoj
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, Rcpo(i;r_1), r_1 \\nPc r_2, Rcpo(j;r_2),',
  'r1nPc past Rcpoi'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, Rcpo(i;r_1), Rcpo(j;r_2), r_1 \\nPc r_2,',
  'r1nPc past Rcpoj'
);

// jnPc past Rcpoi, Rcpoj
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, Rcpo(i;r_1), j \\nPc r_1, Rcpo(j;r_2), r_1 \\nPc r_2,',
  'jnPc past Rcpoi'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2), j \\nPc r_1, r_1 \\nPc r_2,',
  'jnPc past Rcpoj'
);

// inPc past Rcpoi, Rcpoj
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2, Rcpo(j;r_2), j \\nPc r_1, r_1 \\nPc r_2,',
  'inPc past Rcpoi'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), Rcpo(i;r_1), Rcpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
  'inPc past Rcpoj'
);

// nsiin + hyp — IsCj adjacent to Rcpoi; after hyp adjacent to Rcpoj
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, i \\On, \\In \\Pn i, IsCpo(i;r_1), IsCpo(j;r_2), Rcpo(i;r_1), Rcpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
  'nsiin'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, i \\On, \\In \\Pn i, IsCpo(i;r_1), IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
  'hyp'
);

// Reverse nsiin
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
  'rev nsiin'
);

// Now IsCj,Rcpoj adjacent! Get to fold form:
// Want: ..., IsCj, Rcpoj, i nPu, Cpo, r1 On, i On, Rcpoi, P
// Or: In, IsCi, IsCj, Rcpoj, i nPu, Cpo, r1 On, i On, Rcpoi, P
// Current: i nPu, Cpo, r1 On, In, i On, IsCi, IsCj, Rcpoj, Rcpoi, P

// Move IsCj,Rcpoj left past IsCi, i On, In? Or move trio right past IsCi to after Rcpoj
// Fold works: IsCj, Rcpoj, i nPu, Cpo, r1 On, i On, Rcpoi
// So move i nPu,Cpo,r1 On past In,i On,IsCi to after Rcpoj, with i On following...

// Simpler: move Rcpoi right past P already done. Move i On left... 
// Reverse like p2 to In, i nPu, IsCi, Cpo, r1 On, IsCj, Rcpoj, i On, Rcpoi, P then iOn past Rcpoj... 

// Direct fold attempt from a rearranged state:
// Bubble: get i On next to r1 On (past IsCi, IsCj, Rcpoj, Rcpoi? no - past IsCi IsCj Rcpoj to before Rcpoi)
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), i \\On, IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
  'IsCi past iOn'
);
step(
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, i \\On, IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,'
);
step(
  ',i \\nPu, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
  'rcpo-8'
);

// Continue to In, i nPu, IsCi, Cpo..., IsCj, Rcpoj, i On, Rcpoi, P
step(
  ',i \\nPu, IsCpo(i;r_1), Cpo(r_1), \\In \\Ps i, r_1 \\On, i \\On, IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,'
);
step(
  ',IsCpo(i;r_1), i \\nPu, Cpo(r_1), \\In \\Ps i, r_1 \\On, i \\On, IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,'
);
step(
  ',IsCpo(i;r_1), i \\nPu, \\In \\Ps i, Cpo(r_1), r_1 \\On, i \\On, IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,'
);
step(
  ',IsCpo(i;r_1), \\In \\Ps i, i \\nPu, Cpo(r_1), r_1 \\On, i \\On, IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,'
);
step(
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, Cpo(r_1), r_1 \\On, i \\On, IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,'
);
step(
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(j;r_2), i \\On, Rcpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
  'IsCj past iOn'
);
step(
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(j;r_2), Rcpo(j;r_2), i \\On, Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
  'Rcpoj past iOn'
);

// Fold! IsCj,Rcpoj before trio... wait trio is before IsCj. Need IsCj,Rcpoj before i nPu,Cpo...
// Current: In, IsCi, i nPu, Cpo, r1 On, IsCj, Rcpoj, i On, Rcpoi, P
// Move IsCj,Rcpoj left past Cpo,r1 On,nPu? Or move nPu,Cpo,r1 On right past IsCj,Rcpoj to before i On

step(
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, Cpo(r_1), IsCpo(j;r_2), r_1 \\On, Rcpo(j;r_2), i \\On, Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
  'IsCj past r1On'
);
