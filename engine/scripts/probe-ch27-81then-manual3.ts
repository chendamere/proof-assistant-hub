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
  ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPc r,Cpo(r),r \\Pu,r \\On,r_1 \\nPu,r_1 \\On,r_1 \\Pc r_10,r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';

function go(next: string, label: string) {
  const h = just(thm, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  console.log('  ', split(cur).map(kk).join(' | '));
  return true;
}

// Path A: nPc (idx2) past Cpo to meet rPu, fold
{
  const A = split(cur);
  const n = A.slice();
  [n[2], n[3]] = [n[3]!, n[2]!]; // nPc <-> Cpo
  go(join(n), 'nPc<->Cpo');
}
// now In | nPc | Cpo | nPc | rPu | ...
{
  const A = split(cur);
  // fold idx 3-4
  const n = A.slice();
  n.splice(3, 2, 'IsCpo(r_1;r)');
  go(join(n), 'fold');
}
console.log('after fold', split(cur).map(kk).join(' | '));
// Want: In | IsCpo | Pc | nPc | nPu | Cpo | r10Pu | rOn | r1On | ...
// Have: In | nPc | Cpo | IsCpo | rOn | nPu | r1On | Pc | r10Pu | ...

// IsCpo left past Cpo?
{
  const A = split(cur);
  for (let i = 0; i + 1 < A.length; i++) {
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const h = just(thm, cur, join(n), hyp);
    if (h) console.log('swap', i, kk(A[i]!), '<->', kk(A[i + 1]!), h);
  }
}
// IsCpo left past Cpo
{
  const A = split(cur);
  const iIs = A.findIndex((x) => /^IsCpo/.test(x));
  const n = A.slice();
  [n[iIs - 1], n[iIs]] = [n[iIs]!, n[iIs - 1]!];
  go(join(n), `IsCpo left past ${kk(A[iIs - 1]!)}`);
}
// IsCpo left past nPc
{
  const A = split(cur);
  const iIs = A.findIndex((x) => /^IsCpo/.test(x));
  const n = A.slice();
  [n[iIs - 1], n[iIs]] = [n[iIs]!, n[iIs - 1]!];
  go(join(n), `IsCpo left past ${kk(A[iIs - 1]!)}`);
}
console.log('FINAL', split(cur).map(kk).join(' | '));
