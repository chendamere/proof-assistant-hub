import { just, hypFor, fingerprint, ensure } from './ch27-lab.ts';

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

// Start from fail38 L
step(
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Cpo(r),r \\On,i \\nPc r,IsCpo(j;r),Rcpo(j;r),i \\On,Rcpo(i;r),'
);

// Park nPu to the right past IsCpo(j) — bubble nPu right
step(
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\nPc r,IsCpo(j;r),Rcpo(j;r),i \\On,Rcpo(i;r),',
  'nPu past IsCi'
);
step(
  ',\\In \\Ps i,IsCpo(i;r),Cpo(r),i \\nPu,r \\On,i \\nPc r,IsCpo(j;r),Rcpo(j;r),i \\On,Rcpo(i;r),',
  'nPu past Cpo'
);
step(
  ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,i \\nPc r,IsCpo(j;r),Rcpo(j;r),i \\On,Rcpo(i;r),',
  'nPu past rOn'
);
step(
  ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPc r,i \\nPu,IsCpo(j;r),Rcpo(j;r),i \\On,Rcpo(i;r),',
  'nPu past nPc'
);
step(
  ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPc r,IsCpo(j;r),i \\nPu,Rcpo(j;r),i \\On,Rcpo(i;r),',
  'nPu past IsCj'
);

// Now try IsCj past nPc (nPu is on other side of IsCj)
step(
  ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,IsCpo(j;r),i \\nPc r,i \\nPu,Rcpo(j;r),i \\On,Rcpo(i;r),',
  'IsCj past nPc'
);
