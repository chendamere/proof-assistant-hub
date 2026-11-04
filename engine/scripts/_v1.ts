import { just, hypFor, fingerprint, ensure } from './ch27-lab.ts';
import fs from 'fs';

const tex = fs.readFileSync('src/data/theorems/Recursive_Function_Rcpo.tex', 'utf8');
// Extract then steps for proof1 between the Cpo(r2) induction then start and conclusion
const m = tex.match(
  /, i \\nPu, \\In \\Ps i, IsCpo\(i;r_1\), i \\nPc r_2, r_1 \\nPc r_2, Cpo\(r_2\), Rcpo\(i;r_1\),[\s\S]*?conclusion:/
);
if (!m) throw new Error('block not found');
const block = m[0];
const steps = [...block.matchAll(/^[\\\s,]*Rq,?\s*(.+?),?\s*\\\\/gm)].map((x) => ensure(x[1]!));
// also first line
const first = ensure(', i \\nPu, \\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),');
const path = [first, ...steps];
const hyp = hypFor(55, 1);
console.log('n=', path.length);
let fails = 0;
for (let i = 0; i < path.length - 1; i++) {
  const j = just(55, path[i]!, path[i + 1]!, hyp);
  if (!j) {
    fails++;
    console.log('FAIL', i);
    console.log(' L', fingerprint(path[i]!));
    console.log(' R', fingerprint(path[i + 1]!));
    if (fails >= 5) break;
  } else if (i < 25) {
    console.log(i + '->' + (i + 1), j);
  }
}
console.log('fails=', fails);
