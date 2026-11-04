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

step(',\\In \\Ps i,i \\nPu,IsCpo(i;r),Cpo(r),r \\On,IsCpo(j;r),i \\On,Rcpo(j;r),Rcpo(i;r),');
step(
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),IsCpo(j;r),Cpo(r),r \\On,i \\On,Rcpo(j;r),Rcpo(i;r),',
  'IsCj past Cpo'
);

// Swap Rcpos first?
step(
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),IsCpo(j;r),Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(j;r),',
  'swap Rcpos'
);

// Fold into Rcpo(i)
step(
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  'fold'
);

// Swap Rcpos to conclusion order
step(
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  'swap Rcpos final'
);
step(',i \\nPu,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),', 'nPu front');
