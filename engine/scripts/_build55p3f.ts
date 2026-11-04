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
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),i \\On,Rcpo(i;r_1),'
);

// Drop Rcpoj (worked in probe even with P between)
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,\\sim,IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,i \\On,Rcpo(i;r_1),',
  'drop Rcpoj'
);

// Move i On left past P and IsCj/~ to reunite with Cpo,r1 On
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,\\sim,IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,i \\On,r_1 \\nPc r_2,Rcpo(i;r_1),'
);
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,\\sim,IsCpo(j;r_2),i \\nPc r_2,i \\On,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),'
);
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,\\sim,IsCpo(j;r_2),i \\On,i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),'
);
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,\\sim,i \\On,IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),'
);
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,i \\On,\\sim,IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),',
  'iOn past ~'
);

// Fold
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,\\sim,IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),',
  'fold'
);

// Restore Rcpoj: ~, IsCj → IsCj, Rcpoj
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,IsCpo(j;r_2),Rcpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),',
  'restore'
);

// Reorder P between IsCj and Rcpoj? Final needs: IsCi, IsCj, P, Rcpoj, Rcpoi
// Current: IsCi, i nPu, IsCj, Rcpoj, P, Rcpoi — need P between IsCj/Rcpoj or after IsCj before Rcpoj per conclusion
// Conclusion then end: i nPu, In, IsCi, IsCj, P, Rcpoj, Rcpoi
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,IsCpo(j;r_2),i \\nPc r_2,Rcpo(j;r_2),j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),',
  '?'
);
