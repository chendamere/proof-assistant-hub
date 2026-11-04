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
  ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\nPc r,Cpo(r),r \\On,r_1 \\On,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';

function go(next: string, label: string) {
  const h = just(thm, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  return true;
}

// IsCpo left past r1On
{
  const A = split(cur);
  const i = A.findIndex((x) => /^IsCpo/.test(x));
  const n = A.slice();
  [n[i - 1], n[i]] = [n[i]!, n[i - 1]!];
  go(join(n), 'IsCpo past r1On');
}
console.log(split(cur).map(kk).join(' | '));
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
// Try rOn past IsCpo
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('r \\On'));
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  go(join(n), `rOn past ${kk(A[i + 1]!)}`);
}
// unfold then move Cpo/rOn past
{
  const A = split(cur);
  const i = A.findIndex((x) => /^IsCpo/.test(x));
  if (i >= 0) {
    const n = A.slice();
    n.splice(i, 1, 'r_1 \\nPc r', 'r \\Pu');
    go(join(n), 'unfold');
  }
}
console.log('after unfold', split(cur).map(kk).join(' | '));
{
  const A = split(cur);
  for (let i = 0; i + 1 < A.length; i++) {
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const h = just(thm, cur, join(n), hyp);
    if (h) console.log('u', i, kk(A[i]!), '<->', kk(A[i + 1]!), h);
  }
}
