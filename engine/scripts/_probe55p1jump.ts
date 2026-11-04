import { just, hypFor, fingerprint, ensure } from './ch27-lab.ts';

const THM = 55;
const hyp = hypFor(THM, 1);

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

const L = ',i \\nPu,IsCpo(i;r_1),i \\nPc r_2,r_1 \\nPc r_2,Cpo(r_2),Cpo(r_1),r_1 \\On,\\In \\Ps i,i \\On,Rcpo(i;r_1),';
const R = ',i \\nPu,Cpo(r_1),r_1 \\On,i \\nPc r_2,r_1 \\nPc r_2,Cpo(r_2),IsCpo(i;r_1),\\In \\Ps i,i \\On,Rcpo(i;r_1),';

console.log('direct', just(THM, L, R, hyp));

// Try moving Cpo(r1) left one step at a time past Cpo(r2), etc.
const path = [fingerprint(L)];
function step(e: string) {
  const j = just(THM, path[path.length - 1]!, e, hyp);
  console.log(j ?? 'FAIL', '=>', fingerprint(e));
  if (!j) {
    // adj from current
    const a = atoms(path[path.length - 1]!);
    for (let i = 0; i < a.length - 1; i++) {
      const b = a.slice();
      [b[i], b[i + 1]] = [b[i + 1]!, b[i]!];
      const c = join(b);
      const jj = just(THM, path[path.length - 1]!, c, hyp);
      if (jj) console.log('  adj', jj, fingerprint(c));
    }
    throw new Error('stop');
  }
  path.push(fingerprint(e));
}

// Goal rotation: move Cpo(r1), r1 On left; IsCpo right through P
// Step1: swap Cpo(r2) with Cpo(r1)
step(',i \\nPu,IsCpo(i;r_1),i \\nPc r_2,r_1 \\nPc r_2,Cpo(r_1),Cpo(r_2),r_1 \\On,\\In \\Ps i,i \\On,Rcpo(i;r_1),');
