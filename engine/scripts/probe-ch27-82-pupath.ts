import { just, hypFor, fingerprint as fp, ensure } from './ch27-lab';
import fs from 'fs';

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
  const t = s.slice(start).trim();
  if (t) items.push(t);
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');
const hasRPu = (s: string) => split(s).some((x) => /\\Pu/.test(x) && !/nPu/.test(x));

const hyp = hypFor(82, 0);
const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
const key = Object.keys(ind.proofs).find((k: string) => k.startsWith('Recursive_Function_Rcpo::82::'))!;
const s = ind.proofs[key][0].then.map(fp);

for (let i = 115; i < 180; i++) {
  const pu = hasRPu(s[i]);
  const j = i + 1 < s.length ? just(82, s[i], s[i + 1], hyp) : 'END';
  if (pu || !j || i < 130 || i > 170) {
    if (pu || !j) console.log(i, pu ? 'PU' : '  ', j ?? 'FAIL', 'nPne', split(s[i]).filter((x) => /Pne/.test(x)).length);
  }
}

// Try pattern 6 drop on fail 124
console.log('\n=== pattern6 drop ===');
let cur = s[124];
function go(next: string, label: string) {
  const h = just(82, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  return true;
}
// Bubble IsCpo(i_1) next to r_10 Pu before Rcpo
{
  let guard = 0;
  while (guard++ < 30) {
    const A = split(cur);
    const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
    const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i_1;r_10)'));
    console.log('pos Is', iIs, 'Pu', iPu, 'Rc', iRc);
    if (iIs < 0 || iPu < 0) break;
    // want IsCpo, r_10 Pu contiguous, and near Rcpo
    if (Math.abs(iIs - iPu) === 1) break;
    if (iIs < iPu - 1) {
      const n = A.slice();
      [n[iIs], n[iIs + 1]] = [n[iIs + 1]!, n[iIs]!];
      if (!go(join(n), `IsR ${kk(A[iIs + 1]!)}`)) break;
    } else {
      const n = A.slice();
      [n[iIs - 1], n[iIs]] = [n[iIs]!, n[iIs - 1]!];
      if (!go(join(n), `IsL`)) break;
    }
  }
}
console.log('at', split(cur).map(kk).join(' | '));
// Try: IsCpo, r Pu, ... -> apply rcpo-3? that replaces IsCpo
// Try reverse: if we do rcpo-4 first IsCpo -> ~, IsCpo, move ~ next to Pu, reverse rcpo-3: ~,Pu -> IsCpo (net: remove Pu, keep one IsCpo)
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const n = A.slice();
  n.splice(iIs, 1, '\\sim', 'IsCpo(i_1;r_10)');
  go(join(n), 'rcpo-4');
}
{
  // move ~ next to r_10 Pu
  let guard = 0;
  while (guard++ < 20) {
    const A = split(cur);
    const iSim = A.findIndex((x) => kk(x) === kk('\\sim'));
    const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
    if (iSim + 1 === iPu) break;
    if (iSim < iPu) {
      const n = A.slice();
      [n[iSim], n[iSim + 1]] = [n[iSim + 1]!, n[iSim]!];
      if (!go(join(n), `simR ${kk(A[iSim + 1]!)}`)) break;
    } else {
      const n = A.slice();
      [n[iSim - 1], n[iSim]] = [n[iSim]!, n[iSim - 1]!];
      if (!go(join(n), 'simL')) break;
    }
  }
}
console.log('sim+Pu', split(cur).map(kk).slice(0, 20).join(' | '));
// reverse rcpo-3: ~, r Pu -> IsCpo — but we still have IsCpo(i_1)! Would duplicate
{
  const A = split(cur);
  const iSim = A.findIndex((x) => kk(x) === kk('\\sim'));
  console.log('next to sim', A.slice(iSim, iSim + 3).map(kk));
  // First DROP the existing IsCpo(i_1)? then reverse rcpo-3
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  console.log('drop IsCpo try', just(82, cur, join(A.filter((_, i) => i !== iIs)), hyp));
}

// Direct drops of Pu
cur = s[124];
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const n = A.slice();
  n.splice(i, 1);
  console.log('direct drop r10 Pu', just(82, cur, join(n), hyp));
}
{
  // drop both
  const A = split(cur).filter((x) => kk(x) !== kk('r_10 \\Pu') && kk(x) !== kk('r_20 \\Pu'));
  console.log('drop both Pus', just(82, cur, join(A), hyp));
  console.log('drop both then greedy to R?', (() => {
    const mid = join(A);
    // check multiset vs R
    return mid;
  })());
}
