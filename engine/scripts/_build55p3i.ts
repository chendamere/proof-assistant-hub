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

// Start from fold-prep-ish after rev path with iOn past Rcpoj
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,i \\On,Rcpo(j;r_2),Rcpo(i;r_1),'
);

// FIRST: move Rcpoi left past Rcpoj so Rcpoi is not after Rcpoj when we move P
// Actually we need NO Rcpoi after Rcpoj. Move Rcpoi left past Rcpoj:
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,i \\On,Rcpo(i;r_1),Rcpo(j;r_2),',
  'Rcpoi past Rcpoj'
);

// Now Rcpoj is last. Move P past Rcpoi (not Rcpoj) to get closer? 
// Want IsCj,Rcpoj adjacent. Move P right past Rcpoi then... still Rcpoi between IsCj and Rcpoj.
// Move Rcpoi further left past iOn, P, IsCj to after IsCi
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),i \\On,Rcpo(j;r_2),',
  'Rcpoi past iOn?'
);
