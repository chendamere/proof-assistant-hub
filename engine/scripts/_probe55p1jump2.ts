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
    console.log(`${path.length - 1}->${path.length}: ${j} ${note}`);
  }
  path.push(fingerprint(ee));
}

const goal = fingerprint(
  ',i \\nPu,Cpo(r_1),r_1 \\On,i \\nPc r_2,r_1 \\nPc r_2,Cpo(r_2),IsCpo(i;r_1),\\In \\Ps i,i \\On,Rcpo(i;r_1),'
);

step(',i \\nPu,IsCpo(i;r_1),i \\nPc r_2,r_1 \\nPc r_2,Cpo(r_2),Cpo(r_1),r_1 \\On,\\In \\Ps i,i \\On,Rcpo(i;r_1),');
// bubble Cpo(r1) left: past Cpo(r2), past r1 nPc, past i nPc, past IsCpo
step(',i \\nPu,IsCpo(i;r_1),i \\nPc r_2,r_1 \\nPc r_2,Cpo(r_1),Cpo(r_2),r_1 \\On,\\In \\Ps i,i \\On,Rcpo(i;r_1),', 'Cpo swap');
// r1 On is stuck after Cpo(r2) — need to bring r1 On next to Cpo(r1)
step(',i \\nPu,IsCpo(i;r_1),i \\nPc r_2,r_1 \\nPc r_2,Cpo(r_1),r_1 \\On,Cpo(r_2),\\In \\Ps i,i \\On,Rcpo(i;r_1),', 'r1On past Cpo(r2)');

// Now bubble Cpo(r1),r1 On left together or separately past r1 nPc, i nPc, IsCpo
step(',i \\nPu,IsCpo(i;r_1),i \\nPc r_2,Cpo(r_1),r_1 \\nPc r_2,r_1 \\On,Cpo(r_2),\\In \\Ps i,i \\On,Rcpo(i;r_1),', 'Cpo(r1) past r1nPc?');
