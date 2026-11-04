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

const thm = 82;
const hyp = hypFor(thm, 0);
const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
const key = Object.keys(ind.proofs).find((k: string) => k.startsWith('Recursive_Function_Rcpo::82::'))!;
const steps = ind.proofs[key][0].then.map(fp);
const L = steps[13],
  R = steps[14];

let cur = L;
const path: string[] = [];
function go(next: string, label: string) {
  const h = just(thm, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  path.push(cur);
  return true;
}

// Full path from f13
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const n = A.slice();
  n.splice(i, 1, 'i_1 \\nPc r_10', 'r_10 \\Pu');
  go(join(n), 'unfold');
}
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_20)'));
  const n = A.slice();
  [n[i - 1], n[i]] = [n[i]!, n[i - 1]!];
  go(join(n), 'Is2/Pu');
}
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_20)'));
  const n = A.slice();
  [n[i - 1], n[i]] = [n[i]!, n[i - 1]!];
  go(join(n), 'Is2/nPc');
}
// bubble Pu right until before Cpo (can't past Cpo)
while (true) {
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  if (kk(A[iPu + 1]!) === kk('Cpo( r_10)') || kk(A[iPu + 1]!) === kk('Cpo(r_10)')) break;
  const n = A.slice();
  [n[iPu], n[iPu + 1]] = [n[iPu + 1]!, n[iPu]!];
  if (!go(join(n), `Pu/${kk(A[iPu + 1]!)}`)) break;
}
// bubble nPc to Pu
while (true) {
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_10'));
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  if (Math.abs(iNpc - iPu) === 1) break;
  if (iNpc < iPu) {
    const n = A.slice();
    [n[iNpc], n[iNpc + 1]] = [n[iNpc + 1]!, n[iNpc]!];
    if (!go(join(n), `nPc/${kk(A[iNpc + 1]!)}`)) break;
  } else break;
}
{
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_10'));
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const lo = Math.min(iNpc, iPu);
  const n = A.slice();
  n.splice(lo, 2, 'IsCpo(i_1;r_10)');
  go(join(n), 'fold');
}
// Now: ... IsCpo(i_1), Cpo, rOn, iOn, Rcpo
// Target: ... Cpo, rOn, iOn, IsCpo(i_1), Rcpo
// Try IsCpo past Cpo
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  console.log('next to IsCpo', kk(A[i + 1]!));
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  go(join(n), 'IsCpo/Cpo');
}
// Pattern 4: swap IsCpo past Rcpo first? Currently IsCpo, Cpo, rOn, iOn, Rcpo
// Or: null Rcpo(i_1), move IsCpo past Cpo/Ons, restore
{
  // list swaps
  const A = split(cur);
  for (let i = 0; i + 1 < A.length; i++) {
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const h = just(thm, cur, join(n), hyp);
    if (h) console.log('s', i, kk(A[i]!), '<->', kk(A[i + 1]!), h);
  }
}

// Try: move IsCpo right by first swapping past via null Rcpo
{
  const A = split(cur);
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i_1;r_10)'));
  const n = A.slice();
  n[iRc] = '\\sim';
  go(join(n), 'null Rcpo(i_1)');
}
{
  const A = split(cur);
  for (let i = 0; i + 1 < A.length; i++) {
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const h = just(thm, cur, join(n), hyp);
    if (h) console.log('s2', i, kk(A[i]!), '<->', kk(A[i + 1]!), h);
  }
}
// With ~ in place of Rcpo(i_1), can IsCpo pass Cpo?
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  go(join(n), 'Is/Cpo with null');
}

// Pattern: swap IsCpo to be adjacent to Rcpo then null? 
// Or use rcpo rules that swap IsCpo past Cpo when Rcpo present

// Check function-cpo / rcpo for IsCpo, Cpo swap
import { theorems } from '../../src/data/theorems';
for (const t of theorems) {
  if (/IsCpo/.test(t.leftSide) && /Cpo\(/.test(t.leftSide + t.rightSide) && /rcpo|function-cpo/.test(t.id)) {
    if (t.leftSide.includes('IsCpo') && (t.leftSide.includes('Cpo(') || t.rightSide.includes('Cpo('))) {
      console.log(t.id, t.leftSide, '=>', t.rightSide);
    }
  }
}
