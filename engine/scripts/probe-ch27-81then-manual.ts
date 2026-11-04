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
// state after In left + IsCpo past r1On + park nPu past rOn:
let cur =
  ',\\In \\Ps r_1,r_1 \\nPc r,Cpo(r),r \\On,r_1 \\nPu,IsCpo(r_1;r),r_1 \\On,r_1 \\Pc r_10,r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';

function go(next: string, label: string) {
  const h = just(thm, cur, next, hyp);
  console.log(label, h ?? 'FAIL', '=>', split(next).map(kk).slice(0, 8).join(' | '));
  if (!h) return false;
  cur = fp(next);
  return true;
}

// unfold
{
  const A = split(cur);
  const i = A.findIndex((x) => /^IsCpo/.test(x));
  const n = A.slice();
  n.splice(i, 1, 'r_1 \\nPc r', 'r \\Pu');
  go(join(n), 'unfold');
}
console.log('full', split(cur).map(kk).join(' | '));

// list all swaps
{
  const A = split(cur);
  for (let i = 0; i + 1 < A.length; i++) {
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const h = just(thm, cur, join(n), hyp);
    if (h) console.log('swap', i, kk(A[i]!), '<->', kk(A[i + 1]!), h);
  }
}

// Try move r Pu left past nPu
{
  const A = split(cur);
  // In | nPc | Cpo | rOn | nPu | nPc | rPu | On | Pc | ...
  // indices: want to swap nPu <-> nPc (unfolded)
  const iNpu = A.findIndex((x) => kk(x) === kk('r_1 \\nPu'));
  console.log('iNpu', iNpu, 'next', kk(A[iNpu + 1]!));
  const n = A.slice();
  [n[iNpu], n[iNpu + 1]] = [n[iNpu + 1]!, n[iNpu]!];
  go(join(n), 'nPu<->unfolded nPc');
}
{
  const A = split(cur);
  const iNpu = A.findIndex((x) => kk(x) === kk('r_1 \\nPu'));
  console.log('after', split(cur).map(kk).join(' | '));
  // now In | nPc | Cpo | rOn | nPc | nPu | rPu | ...
  // swap nPu <-> rPu
  const n = A.slice();
  [n[iNpu], n[iNpu + 1]] = [n[iNpu + 1]!, n[iNpu]!];
  go(join(n), 'nPu<->rPu');
}
console.log('now', split(cur).map(kk).join(' | '));
// list swaps again
{
  const A = split(cur);
  for (let i = 0; i + 1 < A.length; i++) {
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const h = just(thm, cur, join(n), hyp);
    if (h) console.log('swap', i, kk(A[i]!), '<->', kk(A[i + 1]!), h);
  }
}
