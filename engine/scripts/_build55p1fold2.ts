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
      console.log('FAIL', note);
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
      throw new Error('bad');
    }
    console.log(`${path.length - 1}->${path.length}: ${j} // ${note}`);
  }
  path.push(fingerprint(ee));
}

step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,i \\On,i \\nPc r_2,r_1 \\nPc r_2,Rcpo(i;r_1),Cpo(r_2),'
);

// Bubble i nPc left past i On, r1 On, Cpo(r1), nPu
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,i \\nPc r_2,i \\On,r_1 \\nPc r_2,Rcpo(i;r_1),Cpo(r_2),',
  'inPc past iOn'
);
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),i \\nPc r_2,r_1 \\On,i \\On,r_1 \\nPc r_2,Rcpo(i;r_1),Cpo(r_2),',
  'inPc past r1On'
);
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,i \\nPc r_2,Cpo(r_1),r_1 \\On,i \\On,r_1 \\nPc r_2,Rcpo(i;r_1),Cpo(r_2),',
  'inPc past Cpo(r1)'
);
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPc r_2,i \\nPu,Cpo(r_1),r_1 \\On,i \\On,r_1 \\nPc r_2,Rcpo(i;r_1),Cpo(r_2),',
  'inPc past nPu'
);

// Bubble r1 nPc left similarly past i On, r1 On, Cpo, nPu, and past i nPc? or keep after i nPc
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPc r_2,i \\nPu,Cpo(r_1),r_1 \\On,r_1 \\nPc r_2,i \\On,Rcpo(i;r_1),Cpo(r_2),',
  'r1nPc past iOn'
);
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPc r_2,i \\nPu,Cpo(r_1),r_1 \\nPc r_2,r_1 \\On,i \\On,Rcpo(i;r_1),Cpo(r_2),',
  'r1nPc past r1On'
);
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPc r_2,i \\nPu,r_1 \\nPc r_2,Cpo(r_1),r_1 \\On,i \\On,Rcpo(i;r_1),Cpo(r_2),',
  'r1nPc past Cpo'
);
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPc r_2,r_1 \\nPc r_2,i \\nPu,Cpo(r_1),r_1 \\On,i \\On,Rcpo(i;r_1),Cpo(r_2),',
  'r1nPc past nPu'
);

// Now contiguous fold
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPc r_2,r_1 \\nPc r_2,i \\nPu,Rcpo(i;r_1),Cpo(r_2),',
  'fold'
);

// Final reorder to: i nPu, In Ps, IsCpo, i nPc, r1 nPc, Rcpo, Cpo(r2)
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPc r_2,i \\nPu,r_1 \\nPc r_2,Rcpo(i;r_1),Cpo(r_2),',
  'nPu past r1nPc'
);
step(
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,i \\nPc r_2,r_1 \\nPc r_2,Rcpo(i;r_1),Cpo(r_2),',
  'nPu past inPc'
);
step(
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r_1),i \\nPc r_2,r_1 \\nPc r_2,Rcpo(i;r_1),Cpo(r_2),',
  'nPu past IsCpo'
);
step(
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r_1),i \\nPc r_2,r_1 \\nPc r_2,Rcpo(i;r_1),Cpo(r_2),',
  'nPu past In = final'
);

console.log('DONE n=', path.length);
fs.writeFileSync('engine/scripts/_path55p1_tail.json', JSON.stringify(path, null, 2));
