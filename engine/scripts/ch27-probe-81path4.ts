import { just, hypFor, fingerprint as fp, ensure, stepsFor } from './ch27-lab.ts';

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
let cur =
  ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\nPc r,r_1 \\Pc r_10,Cpo(r),IsCpo(r_1;r),r \\On,r_1 \\On,r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';
const path: string[] = [];

function go(next: string, label: string) {
  const h = just(81, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  path.push(cur);
  return true;
}
function show(tag: string) {
  console.log('>>', tag, split(cur).map(kk).join(' | '));
}
function swapAt(i: number, label: string) {
  const A = split(cur);
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  return go(join(n), `${label}`);
}

show('start (folded keep nPc)');

// Unfold IsCpo to park it right
{
  const A = split(cur);
  const i = A.findIndex((x) => /^IsCpo/.test(x));
  const n = A.slice();
  n.splice(i, 1, 'r_1 \\nPc r', 'r \\Pu');
  go(join(n), 'unfold');
}
show('unfold');

// Move rPu right past everything until before end; move partner nPc with it
for (let g = 0; g < 20; g++) {
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  const npcIdxs = A.map((x, i) => (kk(x) === kk('r_1 \\nPc r') ? i : -1)).filter((i) => i >= 0);
  // use the nPc adjacent or nearest left of rPu (the unfolded one)
  let iNpc = npcIdxs.filter((i) => i <= iPu).pop()!;
  if (iPu < 0) break;
  // done when both past Rcpo or at far right
  const iRc = A.findIndex((x) => /^Rcpo/.test(x));
  if (iPu > iRc && iNpc > iRc) {
    console.log('past Rcpo');
    break;
  }
  if (iPu + 1 < A.length && kk(A[iPu + 1]!) !== kk('r_1 \\nPc r')) {
    if (swapAt(iPu, `rPuR ${kk(A[iPu + 1]!)}`)) continue;
  }
  // move nPc right toward rPu or past next
  if (iNpc >= 0 && iNpc + 1 < A.length && iNpc < iPu) {
    if (swapAt(iNpc, `nPcR ${kk(A[iNpc + 1]!)}`)) continue;
  }
  // if nPc right of rPu, move it left onto rPu
  iNpc = npcIdxs.find((i) => i > iPu) ?? -1;
  if (iNpc === iPu + 1) {
    // adjacent fold-ready on the right — keep moving both right as a pair: move rPu first already tried
    // swap to nPc|rPu order if needed then move right edge
    if (iPu + 2 < A.length) {
      // move the right edge of the pair
      if (swapAt(iPu + 1, `pairR ${kk(A[iPu + 2]!)}`)) continue;
    }
  }
  show('stuck park right');
  break;
}
show('after park attempt');

// If nPc|rPu or rPu|nPc adjacent and far right, fold
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  const idxs = A.map((x, i) => (kk(x) === kk('r_1 \\nPc r') ? i : -1)).filter((i) => i >= 0);
  const ni = idxs.find((i) => Math.abs(i - iPu) === 1);
  console.log('fold?', ni, iPu, idxs);
  if (ni != null) {
    const lo = Math.min(ni, iPu);
    const n = A.slice();
    n.splice(lo, 2, 'IsCpo(r_1;r)');
    go(join(n), 'fold right');
  }
}
show('folded right');

// Arrange nPu|Cpo|rOn|r1On|Rcpo
console.log('\n=== arrange rcpo25 ===');
for (let g = 0; g < 30; g++) {
  const A = split(cur);
  const a = A.map(kk);
  const iN = a.indexOf(kk('r_1 \\nPu'));
  const iC = a.indexOf(kk('Cpo(r)'));
  const iRo = a.indexOf(kk('r \\On'));
  const iR1 = a.indexOf(kk('r_1 \\On'));
  const iRc = A.findIndex((x) => /^Rcpo/.test(x));
  console.log(`  pos nPu=${iN} Cpo=${iC} rOn=${iRo} r1On=${iR1} Rcpo=${iRc}`);
  if (iN >= 0 && iC === iN + 1 && iRo === iC + 1 && iR1 === iRo + 1 && iRc === iR1 + 1) {
    console.log('CONTIGUOUS');
    break;
  }
  // Priority: get Rcpo next to r1On
  if (iRc !== iR1 + 1 && iRc > iR1 + 1) {
    if (swapAt(iRc - 1, 'RcpoL')) continue;
  }
  // get r1On next to rOn (swap if something between)
  if (iR1 !== iRo + 1 && iR1 > iRo + 1) {
    if (swapAt(iR1 - 1, 'r1OnL')) continue;
  }
  // get rOn next to Cpo
  if (iRo !== iC + 1 && iRo > iC + 1) {
    if (swapAt(iRo - 1, 'rOnL')) continue;
  }
  // get Cpo next to nPu
  if (iC !== iN + 1 && iC > iN + 1) {
    if (swapAt(iC - 1, 'CpoL')) continue;
  }
  // things between nPu and Cpo should move left of nPu or right of block
  if (iC > iN + 1) {
    // move blocker at iN+1 left past nPu (to between In and nPu) or right
    const blocker = A[iN + 1]!;
    // try move blocker left past nPu
    if (swapAt(iN, `blkL ${kk(blocker)}`)) continue;
    // try move blocker right
    if (swapAt(iN + 1, `blkR ${kk(blocker)}`)) continue;
  }
  show('rcpo25 arrange stuck');
  break;
}
show('rcpo25 ready?');

// Fold rcpo25
{
  const A = split(cur);
  const a = A.map(kk);
  const iN = a.indexOf(kk('r_1 \\nPu'));
  const iC = a.indexOf(kk('Cpo(r)'));
  const iRo = a.indexOf(kk('r \\On'));
  const iR1 = a.indexOf(kk('r_1 \\On'));
  const iRc = A.findIndex((x) => /^Rcpo/.test(x));
  if (iC === iN + 1 && iRo === iC + 1 && iR1 === iRo + 1 && iRc === iR1 + 1) {
    const n = A.slice();
    n.splice(iN + 1, 4); // remove Cpo,rOn,r1On,Rcpo — wait fold keeps nPu and Rcpo
    // correct: replace Cpo,rOn,r1On,Rcpo with Rcpo (nPu stays)
    const n2 = A.slice();
    n2.splice(iC, 4, 'Rcpo(r_1;r)');
    go(join(n2), 'rcpo25 fold');
  }
}
show('after rcpo25');

const steps = stepsFor(81, 'then', 0).map(fp);
const fi = steps.findIndex((_, i) => i + 1 < steps.length && !just(81, steps[i]!, steps[i + 1]!, hyp));
console.log('R', split(steps[fi + 1]!).map(kk).join(' | '));
