/**
 * Pattern 6: IsCpo next to r Pu before Rcpo, then rcpo-3.
 * Interpret: IsCpo, r Pu contiguous; apply rcpo-3 reverse after introducing ∼
 * OR: IsCpo + Rcpo with r Pu between via rcpo-39 etc.
 */
import { just, hypFor, fingerprint as fp, ensure } from './ch27-lab';
import fs from 'fs';
import { theorems } from '../../src/data/theorems';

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

// Find rules with r Pu on left and not on right (dropping Pu)
console.log('--- rules that drop Pu ---');
for (const t of theorems) {
  const lPu = (t.leftSide.match(/\\Pu/g) || []).length;
  const rPu = (t.rightSide.match(/\\Pu/g) || []).length;
  if (lPu > rPu && /rcpo|cpo|null/.test(t.id)) {
    console.log(t.id, t.leftSide, '=>', t.rightSide);
  }
}

const hyp = hypFor(82, 0);
const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
const key = Object.keys(ind.proofs).find((k: string) => k.startsWith('Recursive_Function_Rcpo::82::'))!;
const s = ind.proofs[key][0].then.map(fp);
const L = s[124];
const R = s[125];

let cur = L;
function go(next: string, label: string) {
  const h = just(82, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  return true;
}

// Get IsCpo(i_1) adjacent before r_10 Pu, and Rcpo right after Pu
// Want: IsCpo, r_10 Pu, Rcpo(i_1) or IsCpo, r_10 Pu, r_20 Pu, Rcpo...
console.log('\nreorder to IsCpo, r10Pu, Rcpo');
{
  // Move blockers between IsCpo and r_10 Pu out; move Rcpo left next to Pu
  let guard = 0;
  while (guard++ < 60) {
    const A = split(cur);
    const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
    const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i_1;r_10)'));
    if (iIs >= 0 && iPu === iIs + 1 && iRc === iPu + 1) {
      console.log('got IsCpo, Pu, Rcpo');
      break;
    }
    // First get IsCpo next to Pu
    if (iIs >= 0 && iPu > iIs + 1) {
      // swap IsCpo right
      const n = A.slice();
      [n[iIs], n[iIs + 1]] = [n[iIs + 1]!, n[iIs]!];
      if (go(join(n), `Is-> ${kk(A[iIs + 1]!)}`)) continue;
      // blocked - try move obstacle left past IsCpo
      break;
    }
    if (iIs > iPu + 1) {
      const n = A.slice();
      [n[iIs - 1], n[iIs]] = [n[iIs]!, n[iIs - 1]!];
      if (go(join(n), 'Is<-')) continue;
    }
    // Get Rcpo next to Pu
    if (iPu >= 0 && iRc > iPu + 1) {
      const n = A.slice();
      [n[iRc - 1], n[iRc]] = [n[iRc]!, n[iRc - 1]!];
      if (go(join(n), `Rc<- ${kk(A[iRc - 1]!)}`)) continue;
    }
    console.log('stuck', iIs, iPu, iRc, A.slice(Math.max(0, iIs), iIs + 8).map(kk));
    break;
  }
}

// Try rcpo-26: IsCpo, Rcpo -> ~, i Pu, r Pu — if they're adjacent with Pu between, need Pu out first
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i_1;r_10)'));
  console.log('Is-Rc gap', iRc - iIs, A.slice(iIs, iRc + 1).map(kk));
}

// ADD Pu via reverse of drop rules - for fail 115
console.log('\n--- add Pu attempts from 115 ---');
cur = s[115];
// Try: unfold both, keep Pus by folding with DUPLICATE from rcpo-5?
// rcpo-5: IsCpo(i;r), j nPc r -> IsCpo(i;r), IsCpo(j;r)
// After unfold IsCpo(i_1): have i_1 nPc r_10, r_10 Pu. No IsCpo.
// Can't apply rcpo-5.

// Try creating r Pu from Cpo via reverse function-cpo something
for (const t of theorems) {
  const lPu = (t.leftSide.match(/\\Pu/g) || []).length;
  const rPu = (t.rightSide.match(/\\Pu/g) || []).length;
  if (rPu > lPu && /Cpo/.test(t.leftSide + t.rightSide)) {
    console.log('adds Pu with Cpo', t.id, t.leftSide, '=>', t.rightSide);
  }
}
