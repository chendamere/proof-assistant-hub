import { just, hypFor, ensure, fingerprint as fp } from './ch27-lab';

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
const cur =
  ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPu,Cpo(r),IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\Pu,r \\On,r_1 \\On,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';

const A = split(cur);
console.log(A.map(kk).join(' | '));
for (let i = 0; i + 1 < A.length; i++) {
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  const h = just(thm, cur, join(n), hyp);
  if (h) console.log(i, kk(A[i]!), '<->', kk(A[i + 1]!), h);
}

// specifically test after moving nPu next to IsCpo
let c = cur;
function go(next: string, label: string) {
  const h = just(thm, c, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  c = fp(next);
  return true;
}
// nPc <-> nPu already can; move nPu right to IsCpo
{
  const B = split(c);
  // swap nPu with Cpo
  const i = B.findIndex((x) => kk(x) === kk('r_1 \\nPu'));
  const n = B.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  go(join(n), 'nPu past Cpo');
}
console.log(split(c).map(kk).join(' | '));
{
  const B = split(c);
  const i = B.findIndex((x) => kk(x) === kk('r_1 \\nPu'));
  const n = B.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  go(join(n), `nPu past ${kk(B[i + 1]!)}`);
}
console.log(split(c).map(kk).join(' | '));
{
  const B = split(c);
  for (let i = 0; i + 1 < B.length; i++) {
    const n = B.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const h = just(thm, c, join(n), hyp);
    if (h) console.log('s', i, kk(B[i]!), '<->', kk(B[i + 1]!), h);
  }
}
