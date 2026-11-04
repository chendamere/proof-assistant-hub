import { just, hypFor, fingerprint as fp, ensure } from './ch27-lab.ts';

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
const hyp = hypFor(81, 0);

function t(name: string, L: string, R: string) {
  console.log(name, just(81, L, R, hyp) ?? 'null');
}

// rcpo-25 fold: nPu, Cpo, rOn, r1On, Rcpo -> nPu, Rcpo
t(
  'rcpo25 fold exact',
  ',r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),',
  ',r_1 \\nPu,Rcpo(r_1;r),'
);
t(
  'rcpo25 expand exact',
  ',r_1 \\nPu,Rcpo(r_1;r),',
  ',r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),'
);
t(
  'rcpo25 fold with extras left',
  ',\\In \\Ps r_1,r_1 \\Pc r_10,r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),',
  ',\\In \\Ps r_1,r_1 \\Pc r_10,r_1 \\nPu,Rcpo(r_1;r),'
);
t(
  'rcpo25 fold IsCpo in middle?',
  ',\\In \\Ps r_1,IsCpo(r_1;r),r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),',
  ',\\In \\Ps r_1,IsCpo(r_1;r),r_1 \\nPu,Rcpo(r_1;r),'
);

// From folded mid-state, arrange nPu|Cpo|Ons|Rcpo by parking r10 cluster
// Current: In|nPu|Pc|Cpo|IsCpo|rOn|r1On|r10Pu|Cpo10|r10On|Rcpo
// Need to get Cpo|rOn|r1On next to nPu and Rcpo - hard with IsCpo and Pc and r10 in between

// Try: move r10Pu+Cpo10+r10On past Rcpo or left?
t(
  'r10On past Rcpo',
  ',r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),',
  ',r_10 \\Pu,Cpo(r_10),Rcpo(r_1;r),r_10 \\On,'
);
t(
  'Rcpo left past r10On',
  ',r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),',
  ',r_10 \\Pu,Cpo(r_10),Rcpo(r_1;r),r_10 \\On,'
);

// Walk from folded state toward rcpo25 adjacency
let cur =
  ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\Pc r_10,Cpo(r),IsCpo(r_1;r),r \\On,r_1 \\On,r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';

function go(next: string, label: string) {
  const h = just(81, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  return true;
}
function show(tag: string) {
  console.log('>>', tag, split(cur).map(kk).join(' | '));
}
function swapAt(i: number, label: string) {
  const A = split(cur);
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  return go(join(n), label + ` ${kk(A[i]!)}↔${kk(A[i + 1]!)}`);
}

show('start');

// Move IsCpo right past Ons to sit before r10Pu - IsCpo↔rOn blocked.
// Move Ons left past IsCpo? IsCpo↔r1On works, IsCpo↔rOn no.
// So: IsCpo past r1On first (rightward): Cpo|IsCpo|rOn|r1On -> Cpo|r1On|IsCpo|rOn? 
// From Cpo|IsCpo|rOn|r1On: swap IsCpo with... can't past rOn.
// Swap r1On left past rOn: Cpo|IsCpo|r1On|rOn then IsCpo past r1On: Cpo|r1On|IsCpo|rOn - still stuck on rOn.

// Move Cpo right past IsCpo? blocked.
// Move Pc past Cpo then IsCpo? 

// Park r10 block left of Rcpo by moving Rcpo left through r10?
console.log('\nRcpo leftward');
for (let g = 0; g < 8; g++) {
  const A = split(cur);
  const iR = A.findIndex((x) => /^Rcpo/.test(x));
  if (iR <= 0) break;
  // stop when Rcpo is just after r1On (for rcpo25) or after Cpo cluster
  const iR1On = A.findIndex((x) => kk(x) === kk('r_1 \\On'));
  if (iR === iR1On + 1) break;
  if (!swapAt(iR - 1, 'RcpoL')) break;
}
show('Rcpo moved');

// Try fold rcpo25 if contiguous subsequence exists
{
  const A = split(cur);
  const a = A.map(kk);
  const iN = a.indexOf(kk('r_1 \\nPu'));
  const iC = a.indexOf(kk('Cpo(r)'));
  const iRo = a.indexOf(kk('r \\On'));
  const iR1 = a.indexOf(kk('r_1 \\On'));
  const iRc = A.findIndex((x) => /^Rcpo/.test(x));
  console.log('positions nPu,Cpo,rOn,r1On,Rcpo', iN, iC, iRo, iR1, iRc);
}

// Alternate approach: add nPc via rcpo-1 reverse / connectivity, get target pieces differently
// Check: from In|nPu|Pc|Cpo|IsCpo can we add nPc after Pc?
t(
  'add nPc after Pc',
  ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\Pc r_10,Cpo(r),IsCpo(r_1;r),',
  ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\Pc r_10,r_1 \\nPc r,Cpo(r),IsCpo(r_1;r),'
);
t(
  'add nPc after IsCpo',
  ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\Pc r_10,Cpo(r),IsCpo(r_1;r),',
  ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\Pc r_10,Cpo(r),IsCpo(r_1;r),r_1 \\nPc r,'
);

// Keep BOTH nPcs: don't undup; fold unfolded pair at right; keep left nPc
// Path to: In|nPc|IsCpo|... or In|IsCpo|Pc|nPc|...
console.log('\n=== keep both nPcs path ===');
cur =
  ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\nPc r,r_1 \\nPc r,r_1 \\Pc r_10,Cpo(r),r \\Pu,r \\On,r_1 \\On,r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';
show('two nPc');
// Move second nPc right past Pc and Cpo to rPu, fold, leave first nPc
swapAt(3, 'nPc2 past Pc'); // nPc|Pc -> Pc|nPc at idx of second nPc
// state: In|nPu|nPc|Pc|nPc|Cpo|rPu|...
show('a');
swapAt(4, 'nPc2 past Cpo');
show('b');
// fold
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  const idxs = A.map((x, i) => (kk(x) === kk('r_1 \\nPc r') ? i : -1)).filter((i) => i >= 0);
  const ni = idxs.find((i) => Math.abs(i - iPu) === 1)!;
  const lo = Math.min(ni, iPu);
  const n = A.slice();
  n.splice(lo, 2, 'IsCpo(r_1;r)');
  go(join(n), 'fold keep nPc');
}
show('folded keep');
// Now: In|nPu|nPc|Pc|Cpo|IsCpo|Ons|...  OR In|nPu|Pc|nPc|Cpo|IsCpo?
// Want: In|IsCpo|Pc|nPc|nPu|Cpo|...

// Move nPc past Pc if needed
{
  const A = split(cur);
  console.log('items', A.map(kk).join(' | '));
}

// Get IsCpo to In via unfold of THIS IsCpo, with Cpo parked using rcpo25
// Arrange: move nPu right past nPc and Pc to before Cpo: In|nPc|Pc|nPu|Cpo|IsCpo|Ons|r10|Rcpo
// Then need Ons and Rcpo next to Cpo with nPu - park IsCpo and r10 out.

console.log('\nTry arrange rcpo25 with IsCpo parked right');
// IsCpo past Ons? blocked by rOn. Move Ons past r10 first from current.
for (let g = 0; g < 4; g++) {
  const A = split(cur);
  const iR10 = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const iRo = A.findIndex((x) => kk(x) === kk('r \\On'));
  if (iRo > iR10 || iRo < 0) break;
  if (!swapAt(iR10 - 1, 'preR10')) break;
}
show('Ons past r10?');

// Move Rcpo left to after r1On
for (let g = 0; g < 6; g++) {
  const A = split(cur);
  const iR = A.findIndex((x) => /^Rcpo/.test(x));
  const iR1 = A.findIndex((x) => kk(x) === kk('r_1 \\On'));
  if (iR === iR1 + 1) break;
  if (!swapAt(iR - 1, 'RcpoL')) break;
}
show('Rcpo at r1On');

// Now try to get nPu|Cpo|rOn|r1On|Rcpo - need to move IsCpo and r10 and Pc and nPc out of the gap between Cpo and Ons
{
  const A = split(cur);
  show('before gap clear');
  listLegal();
}
function listLegal() {
  const A = split(cur);
  for (let i = 0; i + 1 < A.length; i++) {
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const h = just(81, cur, join(n), hyp);
    if (h) console.log(`  ${i}: ${kk(A[i]!)} ↔ ${kk(A[i + 1]!)}  ${h}`);
  }
}
