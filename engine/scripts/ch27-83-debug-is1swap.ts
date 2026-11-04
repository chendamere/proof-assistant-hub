import { just, fingerprint as fp, ensure } from './ch27-lab';

function split(expr: string): string[] {
  const s = ensure(expr);
  const items: string[] = [];
  let depth = 0,
    start = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '{') depth++;
    else if (s[i] === '}') depth--;
    else if (s[i] === ',' && depth === 0) {
      const p = s.slice(start, i).trim();
      if (p) items.push(p);
      start = i + 1;
    }
  }
  const t = s.slice(start).trim();
  if (t) items.push(t);
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}

const cur = fp(
  ',i_1 \\nPc r_10,r_10 \\Pu,i_2 \\nPc r_10,r_10 \\Pu,IsCpo(j_1;r_10),IsCpo(j_2;r_10),i_1 \\Ps i_2,IsCpo(i_1;r_20),i_1 \\nPc r_20,IsCpo(j_1;r_20),r_10 \\nPc r_20,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),'
);
const A = split(cur);
console.log(A.map((x, i) => i + ':' + x).join('\n'));
// swap idx 7 <-> 8
const B = A.slice();
[B[7], B[8]] = [B[8]!, B[7]!];
console.log('is1<->npc', just(83, cur, join(B)));
// nPc left past is1 = same swap
console.log('npc left', just(83, cur, join(B)));
// Ps <-> is1
const C = A.slice();
[C[6], C[7]] = [C[7]!, C[6]!];
console.log('Ps<->is1', just(83, cur, join(C)));
