import { just, hypFor, fingerprint as fp, ensure } from './ch27-lab';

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
const kk = (x: string) => x.replace(/\s+/g, '');

const thm = 81;
const hyp = hypFor(thm, 0);
let cur =
  ',r_1 \\nPu,r_1 \\nPc r,Cpo(r),r \\On,r_1 \\On,\\In \\Pn r_1,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';

function go(next: string, label: string) {
  const h = just(thm, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  return true;
}

// reverse nsiin
{
  const A = split(cur);
  const n = A.slice();
  // r_1 On at 4, In Pn at 5
  n.splice(4, 2, '\\In \\Ps r_1', 'r_1 \\On');
  go(join(n), 'rev-nsiin');
}
console.log('now', split(cur).map(kk).join(' | '));

// bubble In left to front
for (let g = 0; g < 10; g++) {
  const A = split(cur);
  const iIn = A.findIndex((x) => /^\\In\s+\\Ps/.test(x));
  if (iIn <= 0) break;
  const n = A.slice();
  [n[iIn - 1], n[iIn]] = [n[iIn]!, n[iIn - 1]!];
  if (!go(join(n), `InLeft past ${kk(A[iIn - 1]!)}`)) break;
}
console.log('after In left', split(cur).map(kk).join(' | '));

// list swaps
{
  const A = split(cur);
  for (let i = 0; i + 1 < A.length; i++) {
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const h = just(thm, cur, join(n), hyp);
    if (h) console.log('swap', i, kk(A[i]!), '<->', kk(A[i + 1]!), h);
  }
}
