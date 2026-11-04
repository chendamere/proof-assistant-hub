import { just, fingerprint as fp, ensure } from './ch27-lab';

const thm = 81;
const L =
  ',\\In \\Ps r_1,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\Pu,r_1 \\nPu,Cpo(r_10),r_1 \\nPu,r_10 \\On,Rcpo(r_1;r),';
const adj =
  ',\\In \\Ps r_1,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\Pu,Cpo(r_10),r_1 \\nPu,r_1 \\nPu,r_10 \\On,Rcpo(r_1;r),';
const one =
  ',\\In \\Ps r_1,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\Pu,Cpo(r_10),r_1 \\nPu,r_10 \\On,Rcpo(r_1;r),';
console.log('L->adj', just(thm, L, adj, null));
// try swaps to make adjacent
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
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const A = split(L);
for (let i = 0; i + 1 < A.length; i++) {
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  const h = just(thm, L, join(n), null);
  if (h) console.log('swap', i, h);
}
console.log('adj->one', just(thm, adj, one, null));
console.log('L->one', just(thm, L, one, null));
