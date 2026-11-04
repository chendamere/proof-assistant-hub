/**
 * How to add r_10 Pu / r_20 Pu while keeping IsCpo.
 */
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
const L = steps[115];
const R = steps[116];

let cur = L;
function go(next: string, label: string) {
  const h = just(thm, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  return true;
}

// Try: unfold IsCpo(i_1), then recreate IsCpo via... 
// After unfold: have nPc, Pu. Fold would remove them.
// Try unfold BOTH IsCpos, then fold only one back? 

{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const n = A.slice();
  n.splice(i, 1, 'i_1 \\nPc r_10', 'r_10 \\Pu');
  go(join(n), 'unfold i1');
}
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_20)'));
  const n = A.slice();
  n.splice(i, 1, 'i_2 \\nPc r_20', 'r_20 \\Pu');
  go(join(n), 'unfold i2');
}
console.log('now', split(cur).map(kk).join(' | '));
// Fold IsCpo(i_1) back from i_1 nPc r_10 + r_10 Pu — but keep... we need BOTH Pu AND IsCpo.
// So fold using DIFFERENT atoms? Can't.

// Reset: try rcpo-26 on IsCpo+Rcpo then restore differently
cur = L;
{
  // Move IsCpo(i_1) next to Rcpo(i_1)
  const A = split(cur);
  console.log('IsCpo at', A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)')), 'Rcpo at', A.findIndex((x) => kk(x) === kk('Rcpo(i_1;r_10)')));
  // Already: IsCpo ... Cpo Cpo On On On On Rcpo — need IsCpo next to Rcpo
  // Use rcpo-8 to jump IsCpo past Cpo,rOn for r_10
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  // Currently IsCpo, r_10 nPc, i_1 nPc, r_10 nPc, Cpo(r_10), Cpo(r_20), ...
  console.log('after IsCpo', A.slice(i, i + 8).map(kk));
}

// Try insert r_10 Pu next to Cpo via reverse of some drop
// Check: r_10 Pu adjacent to Cpo(r_10) — function-cpo-4 needs Pu already

// Try: IsCpo(i_1) -> ~, r_10 Pu via rcpo-3, then restore IsCpo via other means
cur = L;
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const n = A.slice();
  n.splice(i, 1, '\\sim', 'r_10 \\Pu');
  go(join(n), 'rcpo-3');
}
console.log('after rcpo-3', split(cur).map(kk).join(' | '));
// Now need IsCpo(i_1) back. Have i_1 nPc r_20. Need i_1 nPc r_10 + r_10 Pu for fold — we have r_10 Pu and ~
// Can we get i_1 nPc r_10?

// Try hyp?
console.log('hyp', hyp);

// Duplicate Pne: r_1 Pne r_2 -> r_1 Pne r_2, r_1 Pne r_2?
cur = L;
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('r_1 \\Pne r_2'));
  const n = A.slice();
  n.splice(i + 1, 0, 'r_1 \\Pne r_2');
  go(join(n), 'dup Pne');
}

// Skip sandwich: go L115 -> R124 without Pus but WITH extra Pne
const R124 = steps[125];
cur = L;
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('r_1 \\Pne r_2'));
  const n = A.slice();
  n.splice(i + 1, 0, 'r_1 \\Pne r_2');
  console.log('dup from L115', just(thm, L, join(n), hyp));
}

// What rule adds duplicate equal relationships?
import { theorems } from '../../src/data/theorems';
for (const t of theorems) {
  const lc = (t.leftSide.match(/\\Pne/g) || []).length;
  const rc = (t.rightSide.match(/\\Pne/g) || []).length;
  if (rc > lc && /equal|pne|identical/i.test(t.id)) {
    console.log(t.id, t.leftSide.slice(0, 80), '=>', t.rightSide.slice(0, 80));
  }
}
