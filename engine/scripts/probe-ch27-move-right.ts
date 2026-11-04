import { just, hypFor } from './ch27-lab';

const thm = 81;
const h = hypFor(81, 0);
const cur =
  ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPu,Cpo(r),r \\On,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\Pu,r_1 \\On,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';

function split(expr: string): string[] {
  const items: string[] = [];
  let depth = 0,
    start = 0;
  const s = expr.endsWith(',') ? expr : expr + ',';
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
const kk = (x: string) => x.replace(/\s+/g, '');

const A = split(cur);
console.log('toks', A.map(kk).join(' | '));
for (let i = 0; i + 1 < A.length; i++) {
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  const r = just(thm, cur, join(n), h);
  if (r) console.log(i, kk(A[i]!), '<->', kk(A[i + 1]!), r);
}

// unfold IsCpo then try
const iIs = A.findIndex((x) => /^IsCpo/.test(x));
const m = A[iIs]!.match(/^IsCpo\(([^;]+);([^)]+)\)$/)!;
const U = A.slice();
U.splice(iIs, 1, `${m[1]} \\nPc ${m[2]}`, `${m[2]} \\Pu`);
console.log('\nunfold', just(thm, cur, join(U), h));
const u = join(U);
const B = split(u);
for (let i = 0; i + 1 < B.length; i++) {
  const n = B.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  const r = just(thm, u, join(n), h);
  if (r) console.log('u', i, kk(B[i]!), '<->', kk(B[i + 1]!), r);
}
