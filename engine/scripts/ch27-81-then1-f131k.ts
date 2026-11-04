/**
 * From alt131: get r1 Ps r10 somehow, add r10 nPu via... (soft forbidden),
 * transfer to r1 nPu, fold rcpo-25.
 *
 * Alt: use spare nPc + rcpo-34 to assemble fold zone, then
 * create r1 nPu via transfer from i nPu if we can get i Ps r1.
 */
import { just, hypFor, stepsFor, fingerprint as fp, ensure } from './ch27-lab';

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
const hyp = hypFor(81, 1);
const steps = stepsFor(81, 'then', 1).map(fp);

console.log('131 check', just(81, steps[130]!, steps[131]!, hyp));
console.log('L131', split(steps[131]!).map(kk).join(' | '));
console.log('L132', split(steps[132]!).map(kk).join(' | '));

let cur = steps[131]!;
function go(nxt: string, label: string) {
  const j = just(81, cur, nxt, hyp);
  console.log(label, j ?? 'FAIL');
  if (!j) return false;
  cur = fp(nxt);
  return true;
}
function swapAt(i: number, label: string) {
  const A = split(cur);
  const n = [...A];
  [n[i], n[i + 1]] = [n[i + 1], n[i]];
  return go(join(n), label);
}

// Try: unfold Is(r1), keep spare nPc, park, rcpo-34, assemble Cpo|rOn|r1On|Rcpo,
// then search ANY legal add of r1 nPu before Cpo
function legalAdds(label: string) {
  const A = split(cur);
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r)'));
  if (iC < 0) return;
  for (const tok of ['r_1 \\nPu', 'r_1 \\Ps r_10', 'i \\Ps r_1']) {
    const n = [...A];
    n.splice(iC, 0, tok);
    const j = just(81, cur, join(n), hyp);
    if (j) console.log(label, 'insert', tok, j);
  }
}

legalAdds('at start');

// Bring r1On next to rOn by parking Cpo10|r10On left of Cpo(r) cluster (already had this)
{
  for (let k = 0; k < 6; k++) {
    const A = split(cur);
    const iR1 = A.findIndex((x) => kk(x) === kk('r_1 \\On'));
    const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
    if (iR1 === iRc + 1) break;
    if (iR1 > iRc + 1) {
      if (!swapAt(iR1 - 1, `r1OnL ${kk(A[iR1 - 1]!)}`)) break;
    } else break;
  }
}
console.log('>>', split(cur).map(kk).join(' | '));
legalAdds('after r1On park');

// Expand Is(r1) for nPc, try rcpo-34
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  const n = [...A];
  n.splice(i, 1, 'r_1 \\nPc r', 'r \\Pu');
  if (go(join(n), 'unfold Is(r1)')) {
    // dup nPc, reorder, fold spare
    const B = split(cur);
    const iN = B.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
    const d = [...B];
    d.splice(iN + 1, 0, 'r_1 \\nPc r');
    if (go(join(d), 'dup nPc')) {
      const C = split(cur);
      const iN2 = C.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
      const e = [...C];
      [e[iN2 + 1], e[iN2 + 2]] = [e[iN2 + 2]!, e[iN2 + 1]!];
      if (go(join(e), 'nPc|Pu|nPc')) {
        const D = split(cur);
        const iN3 = D.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
        const f = [...D];
        f.splice(iN3, 2, 'IsCpo(r_1;r)');
        go(join(f), 'fold spare nPc');
      }
    }
  }
}
console.log('>>', split(cur).map(kk).join(' | '));

// List all legal adjacent swaps
console.log('\nlegal swaps:');
{
  const A = split(cur);
  for (let i = 0; i < A.length - 1; i++) {
    const n = [...A];
    [n[i], n[i + 1]] = [n[i + 1], n[i]];
    const j = just(81, cur, join(n), hyp);
    if (j) console.log(kk(A[i]!), '↔', kk(A[i + 1]!), j);
  }
}
