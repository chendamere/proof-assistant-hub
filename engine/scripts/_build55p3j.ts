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

// From p3e state after iOn past Rcpoj attempt - use the state with Rcpoj before iOn
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),i \\On,Rcpo(i;r_1),'
);

// Park iOn left past Rcpoj
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,i \\On,Rcpo(j;r_2),Rcpo(i;r_1),',
  'iOn left'
);

// Swap Rcpoi left past Rcpoj
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,i \\On,Rcpo(i;r_1),Rcpo(j;r_2),',
  'Rcpoi past Rcpoj'
);

// Park iOn left past P toward r1 On
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,i \\On,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),'
);
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,IsCpo(j;r_2),i \\nPc r_2,i \\On,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),'
);
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,IsCpo(j;r_2),i \\On,i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),'
);
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,i \\On,IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),',
  'iOn reunited'
);

// Park Rcpoi left past P and IsCj to after r1 On / i On
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,i \\On,IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,Rcpo(i;r_1),r_1 \\nPc r_2,Rcpo(j;r_2),',
  'Rcpoi past r1nPc'
);
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,i \\On,IsCpo(j;r_2),i \\nPc r_2,Rcpo(i;r_1),j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),',
  'Rcpoi past jnPc'
);
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,i \\On,IsCpo(j;r_2),Rcpo(i;r_1),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),',
  'Rcpoi past inPc'
);
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,i \\On,Rcpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),',
  'Rcpoi past IsCj'
);

// Now: ..., i On, Rcpoi, IsCj, P, Rcpoj  — P can clear past Rcpoj!
// Move inPc right to Rcpoj then past
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,i \\On,Rcpo(i;r_1),IsCpo(j;r_2),j \\nPc r_1,i \\nPc r_2,r_1 \\nPc r_2,Rcpo(j;r_2),'
);
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,i \\On,Rcpo(i;r_1),IsCpo(j;r_2),j \\nPc r_1,r_1 \\nPc r_2,i \\nPc r_2,Rcpo(j;r_2),'
);
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,i \\On,Rcpo(i;r_1),IsCpo(j;r_2),j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),i \\nPc r_2,',
  'inPc past Rcpoj'
);

// Clear jnPc then r1nPc
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,i \\On,Rcpo(i;r_1),IsCpo(j;r_2),r_1 \\nPc r_2,j \\nPc r_1,Rcpo(j;r_2),i \\nPc r_2,'
);
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,i \\On,Rcpo(i;r_1),IsCpo(j;r_2),r_1 \\nPc r_2,Rcpo(j;r_2),j \\nPc r_1,i \\nPc r_2,',
  'jnPc past Rcpoj'
);
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,i \\On,Rcpo(i;r_1),IsCpo(j;r_2),Rcpo(j;r_2),r_1 \\nPc r_2,j \\nPc r_1,i \\nPc r_2,',
  'r1nPc past Rcpoj'
);

// Fold: need contiguous i nPu, Cpo, r1 On, i On, Rcpoi — but Rcpoi is between i On and IsCj!
// Current: i nPu, Cpo, r1 On, i On, Rcpoi, IsCj, Rcpoj, P
// Move Rcpoi right past IsCj,Rcpoj to after? Or fold with Rcpoi where it is - trio is contiguous before Rcpoi!
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Rcpo(i;r_1),IsCpo(j;r_2),Rcpo(j;r_2),r_1 \\nPc r_2,j \\nPc r_1,i \\nPc r_2,',
  'fold'
);

// Reorder to final: i nPu, In, IsCi, IsCj, P, Rcpoj, Rcpoi
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,IsCpo(j;r_2),Rcpo(i;r_1),Rcpo(j;r_2),r_1 \\nPc r_2,j \\nPc r_1,i \\nPc r_2,',
  '?'
);
