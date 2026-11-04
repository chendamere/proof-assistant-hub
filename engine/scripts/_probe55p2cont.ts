import { just, hypFor, fingerprint, ensure } from './ch27-lab.ts';

const THM = 55;
const hyp = hypFor(THM, 2);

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

const L =
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Cpo(r),r \\On,i \\nPc r,IsCpo(j;r),Rcpo(j;r),i \\On,Rcpo(i;r),';

console.log('adj from fail38:');
const a = atoms(L);
for (let i = 0; i < a.length - 1; i++) {
  const b = a.slice();
  [b[i], b[i + 1]] = [b[i + 1]!, b[i]!];
  const c = join(b);
  const j = just(THM, L, c, hyp);
  if (j) console.log(j, fingerprint(c));
}

// Can we fold without rearranging nPc?
const tests = [
  [
    'fold now?',
    L,
    ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\nPc r,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    'iOn past Rcpo(i) already done; move iOn left past Rcpo(j) reverse?',
    L,
    ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Cpo(r),r \\On,i \\nPc r,IsCpo(j;r),i \\On,Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    'nPc past IsCpo(j) via parking nPu',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\nPc r,IsCpo(j;r),Rcpo(j;r),i \\On,Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),i \\nPc r,Rcpo(j;r),i \\On,Rcpo(i;r),',
  ],
  [
    'nPu right of IsCpo(j)',
    ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPc r,IsCpo(j;r),i \\nPu,Rcpo(j;r),i \\On,Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,IsCpo(j;r),i \\nPc r,i \\nPu,Rcpo(j;r),i \\On,Rcpo(i;r),',
  ],
];
for (const [n, a, b] of tests) console.log(n, just(THM, a, b, hyp) ?? 'FAIL');
