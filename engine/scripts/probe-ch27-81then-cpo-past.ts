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
  ',\\In \\Ps r_1,r_1 \\nPc r,Cpo(r),IsCpo(r_1;r),r \\On,r_1 \\nPu,r_1 \\On,r_1 \\Pc r_10,r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';

function go(next: string, label: string) {
  const h = just(thm, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  console.log('  ', split(cur).map(kk).join(' | '));
  return true;
}

// unfold IsCpo
{
  const A = split(cur);
  const i = A.findIndex((x) => /^IsCpo/.test(x));
  const n = A.slice();
  n.splice(i, 1, 'r_1 \\nPc r', 'r \\Pu');
  go(join(n), 'unfold');
}
// In | nPc | Cpo | nPc | rPu | rOn | nPu | r1On | Pc | ...
// Move Cpo right past nPc, rPu
{
  const A = split(cur);
  const iCpo = A.findIndex((x) => kk(x) === kk('Cpo(r)'));
  const n = A.slice();
  [n[iCpo], n[iCpo + 1]] = [n[iCpo + 1]!, n[iCpo]!];
  go(join(n), 'Cpo right past nPc');
}
{
  const A = split(cur);
  const iCpo = A.findIndex((x) => kk(x) === kk('Cpo(r)'));
  const n = A.slice();
  [n[iCpo], n[iCpo + 1]] = [n[iCpo + 1]!, n[iCpo]!];
  go(join(n), `Cpo right past ${kk(A[iCpo + 1]!)}`);
}
console.log('swaps:');
{
  const A = split(cur);
  for (let i = 0; i + 1 < A.length; i++) {
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const h = just(thm, cur, join(n), hyp);
    if (h) console.log(i, kk(A[i]!), '<->', kk(A[i + 1]!), h);
  }
}
// Fold the nPc next to rPu that is near In (idx 1-2 hopefully)
{
  const A = split(cur);
  // expect In | nPc | rPu | Cpo | ... or In | nPc | nPc | rPu | Cpo
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  const idxs = A.map((x, i) => (kk(x) === kk('r_1 \\nPc r') ? i : -1)).filter((i) => i >= 0);
  console.log('fold candidates', idxs, iPu);
  for (const i1 of idxs) {
    if (Math.abs(i1 - iPu) === 1) {
      const lo = Math.min(i1, iPu);
      const n = A.slice();
      n.splice(lo, 2, 'IsCpo(r_1;r)');
      go(join(n), 'fold');
      break;
    }
  }
}
console.log('FINAL', split(cur).map(kk).join(' | '));
