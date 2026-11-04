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
  ',r_1 \\nPu,Cpo(r),r \\On,r_1 \\nPc r,r_1 \\On,\\In \\Ps r_1,Rcpo(r_1;r),IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\Pu,Cpo(r_10),r_10 \\On,';

function go(next: string, label: string) {
  const h = just(thm, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  console.log('  ', split(cur).map(kk).join(' | '));
  return true;
}

// nPc right past r1On
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  go(join(n), `nPc right past ${kk(A[i + 1]!)}`);
}
// nPc right past In
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  go(join(n), `nPc right past ${kk(A[i + 1]!)}`);
}
// In right past Rcpo?
{
  const A = split(cur);
  console.log('swaps:');
  for (let i = 0; i + 1 < A.length; i++) {
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const h = just(thm, cur, join(n), hyp);
    if (h) console.log(i, kk(A[i]!), '<->', kk(A[i + 1]!), h);
  }
  const iIn = A.findIndex((x) => /^\\In/.test(x));
  const n = A.slice();
  [n[iIn], n[iIn + 1]] = [n[iIn + 1]!, n[iIn]!];
  go(join(n), `In right past ${kk(A[iIn + 1]!)}`);
}
// Check rcpo-25
{
  const A = split(cur);
  console.log('state', split(cur).map(kk).join(' | '));
  const ok =
    kk(A[0]!) === kk('r_1 \\nPu') &&
    kk(A[1]!) === kk('Cpo(r)') &&
    kk(A[2]!) === kk('r \\On') &&
    kk(A[3]!) === kk('r_1 \\On') &&
    /^Rcpo\(/.test(A[4]!);
  console.log('rcpo25 ready', ok);
  if (ok) {
    const n = A.slice();
    n.splice(1, 3);
    go(join(n), 'rcpo-25 fold');
  }
}
