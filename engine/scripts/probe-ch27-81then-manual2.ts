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
  ',\\In \\Ps r_1,r_1 \\nPc r,Cpo(r),r \\On,r_1 \\nPc r,r \\Pu,r_1 \\nPu,r_1 \\On,r_1 \\Pc r_10,r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';

function go(next: string, label: string) {
  const h = just(thm, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  console.log('  ', split(cur).map(kk).join(' | '));
  return true;
}

// Move second nPc (idx 4) left past rOn
{
  const A = split(cur);
  const n = A.slice();
  [n[3], n[4]] = [n[4]!, n[3]!]; // rOn <-> nPc
  go(join(n), 'rOn<->nPc');
}
// nPc past Cpo?
{
  const A = split(cur);
  // In | nPc | Cpo | nPc | rOn | rPu | ...
  const n = A.slice();
  [n[2], n[3]] = [n[3]!, n[2]!]; // Cpo <-> nPc
  go(join(n), 'Cpo<->nPc');
}
// nPc past first nPc? undup or swap
{
  const A = split(cur);
  console.log('swaps:');
  for (let i = 0; i + 1 < A.length; i++) {
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const h = just(thm, cur, join(n), hyp);
    if (h) console.log(i, kk(A[i]!), '<->', kk(A[i + 1]!), h);
  }
}
// Move rPu left to meet nPc for fold next to In
// Current after Cpo<->nPc if worked: In | nPc | nPc | Cpo | rOn | rPu | ...
// Want: In | nPc | rPu | ... then fold
{
  // bubble rPu left
  for (let g = 0; g < 6; g++) {
    const A = split(cur);
    const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
    const iIn = A.findIndex((x) => /^\\In/.test(x));
    if (iPu < 0 || iPu <= iIn + 2) break;
    const n = A.slice();
    [n[iPu - 1], n[iPu]] = [n[iPu]!, n[iPu - 1]!];
    if (!go(join(n), `rPu left past ${kk(A[iPu - 1]!)}`)) break;
  }
}
// Try fold adjacent nPc + rPu (prefer the one next to In)
{
  const A = split(cur);
  const a = A.map(kk);
  const iPu = a.indexOf(kk('r \\Pu'));
  const idxs = A.map((x, i) => (kk(x) === kk('r_1 \\nPc r') ? i : -1)).filter((i) => i >= 0);
  console.log('nPc idxs', idxs, 'rPu', iPu);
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
