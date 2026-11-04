import { just, hypFor, fingerprint, ensure } from './ch27-lab.ts';
import fs from 'fs';

const THM = 55;
const hyp = hypFor(THM, 1);

const L =
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,i \\On,i \\nPc r_2,r_1 \\nPc r_2,Rcpo(i;r_1),Cpo(r_2),';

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

const tests = [
  [
    'nPc past Rcpo one',
    L,
    ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,i \\On,i \\nPc r_2,Rcpo(i;r_1),r_1 \\nPc r_2,Cpo(r_2),',
  ],
  [
    'both nPc past Rcpo',
    L,
    ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,i \\On,Rcpo(i;r_1),i \\nPc r_2,r_1 \\nPc r_2,Cpo(r_2),',
  ],
  [
    'direct fold with nPc between',
    L,
    ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Rcpo(i;r_1),i \\nPc r_2,r_1 \\nPc r_2,Cpo(r_2),',
  ],
  [
    'fold contiguous',
    ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,i \\On,Rcpo(i;r_1),i \\nPc r_2,r_1 \\nPc r_2,Cpo(r_2),',
    ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Rcpo(i;r_1),i \\nPc r_2,r_1 \\nPc r_2,Cpo(r_2),',
  ],
  [
    'Cpo(r2) past Rcpo first',
    L,
    ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,i \\On,i \\nPc r_2,r_1 \\nPc r_2,Cpo(r_2),Rcpo(i;r_1),',
  ],
];

for (const [n, a, b] of tests) {
  console.log(n, just(THM, a, b, hyp) ?? 'FAIL');
}

// adj from L
console.log('\nadj:');
const a = atoms(L);
for (let i = 0; i < a.length - 1; i++) {
  const b = a.slice();
  [b[i], b[i + 1]] = [b[i + 1]!, b[i]!];
  const c = join(b);
  const j = just(THM, L, c, hyp);
  if (j) console.log(j, fingerprint(c));
}
