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

console.log(
  'drop adj IsCpo|nPc',
  just(
    81,
    ',\\In \\Ps r_1,r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,r_1 \\Pc r_10,Rcpo(r_1;r),r_10 \\Pu,Cpo(r_10),r_10 \\On,IsCpo(r_1;r),r_1 \\nPc r,',
    ',\\In \\Ps r_1,r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,r_1 \\Pc r_10,Rcpo(r_1;r),r_10 \\Pu,Cpo(r_10),r_10 \\On,IsCpo(r_1;r),',
    hyp
  ) ?? 'null'
);

// Full path from Phase A to target, dropping nPc when IsCpo|nPc adjacent on the right
let cur =
  ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\nPc r,Cpo(r),IsCpo(r_1;r),r \\On,r_1 \\On,r_1 \\Pc r_10,r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';

function go(next: string, label: string) {
  const h = just(81, cur, next, hyp);
  if (!h) {
    console.log(label, 'FAIL');
    return false;
  }
  console.log(label, h);
  cur = fp(next);
  return true;
}
function show(t: string) {
  console.log('>>', t, split(cur).map(kk).join(' | '));
}
function swapAt(i: number, label: string) {
  const A = split(cur);
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  return go(join(n), label);
}

// === Replay successful path carefully ===
show('A');
// Park Ons past Pc
for (let g = 0; g < 5; g++) {
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  const iIs = A.findIndex((x) => /^IsCpo/.test(x));
  if (iPc === iIs + 1) break;
  if (!swapAt(iPc - 1, `prePc`)) break;
}
// Unfold
{
  const A = split(cur);
  const i = A.findIndex((x) => /^IsCpo/.test(x));
  const n = A.slice();
  n.splice(i, 1, 'r_1 \\nPc r', 'r \\Pu');
  go(join(n), 'unfold');
}
// rPu past Pc
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  swapAt(iPu, 'rPu/Pc');
}
// Cpo past nPc then Pc
for (let g = 0; g < 4; g++) {
  const A = split(cur);
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r)'));
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (iC > iPc) break;
  if (!swapAt(iC, `CpoR`)) break;
}
show('Cpo past Pc');
// Keep both nPcs: move 2nd nPc to rPu, fold
{
  const A = split(cur);
  // In|nPu|nPc|nPc|Pc|Cpo|rPu|...
  const idxs = A.map((x, i) => (kk(x) === kk('r_1 \\nPc r') ? i : -1)).filter((i) => i >= 0);
  console.log('nPcs', idxs);
}
// move rightmost nPc right to rPu
for (let g = 0; g < 6; g++) {
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  const idxs = A.map((x, i) => (kk(x) === kk('r_1 \\nPc r') ? i : -1)).filter((i) => i >= 0);
  const iNpc = idxs[idxs.length - 1]!;
  if (Math.abs(iNpc - iPu) === 1) break;
  if (iNpc < iPu && !swapAt(iNpc, 'nPcR')) break;
}
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  const idxs = A.map((x, i) => (kk(x) === kk('r_1 \\nPc r') ? i : -1)).filter((i) => i >= 0);
  const ni = idxs.find((i) => Math.abs(i - iPu) === 1)!;
  if (ni === iPu + 1) swapAt(iPu, 'order');
  const A2 = split(cur);
  const pu = A2.findIndex((x) => kk(x) === kk('r \\Pu'));
  const np = A2.findIndex((x, i) => kk(x) === kk('r_1 \\nPc r') && i === pu - 1);
  const n = A2.slice();
  n.splice(np, 2, 'IsCpo(r_1;r)');
  go(join(n), 'fold keep');
}
show('fold keep');

// Park Ons past r10, Rcpo left to r1On, clear blockers past Rcpo until IsCpo|nPc at right of Rcpo area
for (let g = 0; g < 4; g++) {
  const A = split(cur);
  const iR10 = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const iRo = A.findIndex((x) => kk(x) === kk('r \\On'));
  if (iRo < 0 || iRo > iR10) break;
  if (!swapAt(iR10 - 1, 'preR10')) break;
}
// Move rPu-free path: get to nPu|Cpo|Ons contiguous with Pc between Ons and Rcpo, IsCpo on right
// Follow path4/5 approach: unfold IsCpo, park pair right, fold as IsCpo on right, DROP nPc, then rcpo25

{
  const A = split(cur);
  const i = A.findIndex((x) => /^IsCpo/.test(x));
  const n = A.slice();
  n.splice(i, 1, 'r_1 \\nPc r', 'r \\Pu');
  go(join(n), 'unfold2');
}
show('unfold2');
// Move rPu right to before Rcpo; move nPc (near rPu) right too
for (let g = 0; g < 25; g++) {
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  const iRc = A.findIndex((x) => /^Rcpo/.test(x));
  if (iPu === iRc - 1) break;
  if (iPu < iRc - 1 && swapAt(iPu, `rPuR`)) continue;
  break;
}
// Move nearest-left nPc to just left of rPu
for (let g = 0; g < 25; g++) {
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  const idxs = A.map((x, i) => (kk(x) === kk('r_1 \\nPc r') ? i : -1)).filter((i) => i >= 0);
  const iNpc = idxs.filter((i) => i < iPu).pop();
  if (iNpc == null) break;
  if (iNpc === iPu - 1) break;
  if (!swapAt(iNpc, 'nPcR')) break;
}
show('pair at Rcpo');
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  const np = A.findIndex((x, i) => kk(x) === kk('r_1 \\nPc r') && i === iPu - 1);
  if (np >= 0) {
    const n = A.slice();
    n.splice(np, 2, 'IsCpo(r_1;r)');
    go(join(n), 'fold right');
  }
}
show('IsCpo right');
// DROP leftover nPc if adjacent to IsCpo; else undup left nPcs first
{
  const A = split(cur);
  const iIs = A.findIndex((x) => /^IsCpo/.test(x));
  if (iIs >= 0 && kk(A[iIs + 1]!) === kk('r_1 \\nPc r')) {
    const n = A.slice();
    n.splice(iIs + 1, 1);
    go(join(n), 'DROP nPc');
  } else {
    // undup left duplicate nPcs
    const idxs = A.map((x, i) => (kk(x) === kk('r_1 \\nPc r') ? i : -1)).filter((i) => i >= 0);
    console.log('nPcs now', idxs, 'Is at', iIs);
    if (idxs.length >= 2 && idxs[1] === idxs[0]! + 1) {
      const n = A.slice();
      n.splice(idxs[1]!, 1);
      go(join(n), 'undup left');
    }
  }
}
show('after drop');

// Arrange rcpo25: move Pc left of nPu, ensure nPu|Cpo|rOn|r1On|Rcpo
for (let g = 0; g < 10; g++) {
  const A = split(cur);
  const a = A.map(kk);
  const iN = a.indexOf(kk('r_1 \\nPu'));
  const iC = a.indexOf(kk('Cpo(r)'));
  const iRo = a.indexOf(kk('r \\On'));
  const iR1 = a.indexOf(kk('r_1 \\On'));
  const iRc = A.findIndex((x) => /^Rcpo/.test(x));
  const iPc = a.indexOf(kk('r_1 \\Pc r_10'));
  console.log(`nPu=${iN} Cpo=${iC} rOn=${iRo} r1=${iR1} Rc=${iRc} Pc=${iPc}`);
  if (iC === iN + 1 && iRo === iC + 1 && iR1 === iRo + 1 && iRc === iR1 + 1) break;
  // park Pc left of nPu
  if (iPc > iN) {
    if (swapAt(iPc - 1, `PcL`)) continue;
  }
  if (iRc > iR1 + 1 && swapAt(iRc - 1, 'preRc')) continue;
  if (iR1 > iRo + 1 && swapAt(iR1 - 1, 'r1L')) continue;
  if (iRo > iC + 1 && swapAt(iRo - 1, 'rOnL')) continue;
  if (iC > iN + 1 && swapAt(iC - 1, 'CpoL')) continue;
  show('arrange stuck');
  break;
}
show('rcpo25 ready');
{
  const A = split(cur);
  const a = A.map(kk);
  const iN = a.indexOf(kk('r_1 \\nPu'));
  if (
    a[iN + 1] === kk('Cpo(r)') &&
    a[iN + 2] === kk('r \\On') &&
    a[iN + 3] === kk('r_1 \\On') &&
    /^Rcpo/.test(A[iN + 4]!)
  ) {
    const n = A.slice();
    n.splice(iN + 1, 4, 'Rcpo(r_1;r)');
    go(join(n), 'rcpo25 fold');
  }
}
show('folded25');

// Move IsCpo left to after Pc/nPu area then unfold to In
for (let g = 0; g < 15; g++) {
  const A = split(cur);
  const iIs = A.findIndex((x) => /^IsCpo/.test(x));
  const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPu'));
  if (iIs < 0) break;
  if (iIs === iN + 1 || iIs < iN) break;
  if (!swapAt(iIs - 1, `IsL`)) break;
}
show('IsCpo leftward');
// Unfold and fold at In
{
  const A = split(cur);
  const i = A.findIndex((x) => /^IsCpo/.test(x));
  if (i >= 0) {
    const n = A.slice();
    n.splice(i, 1, 'r_1 \\nPc r', 'r \\Pu');
    go(join(n), 'unfold3');
  }
}
for (let g = 0; g < 12; g++) {
  const A = split(cur);
  const iIn = A.findIndex((x) => /^\\In/.test(x));
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  const idxs = A.map((x, i) => (kk(x) === kk('r_1 \\nPc r') ? i : -1)).filter((i) => i >= 0);
  const iNpc = idxs.sort((a, b) => Math.abs(a - iPu) - Math.abs(b - iPu))[0]!;
  if (Math.min(iNpc, iPu) === iIn + 1 && Math.abs(iNpc - iPu) === 1) break;
  const lo = Math.min(iNpc, iPu);
  if (lo > iIn + 1) {
    if (swapAt(lo - 1, 'pairL')) continue;
  }
  const hi = Math.max(iNpc, iPu);
  if (hi > lo + 1 && swapAt(hi - 1, 'pairH')) continue;
  if (iPu + 1 === iNpc && swapAt(iPu, 'ord')) continue;
  break;
}
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  if (A.findIndex((x, i) => kk(x) === kk('r_1 \\nPc r') && i === iPu + 1) === iPu + 1) swapAt(iPu, 'ord2');
  const A2 = split(cur);
  const pu = A2.findIndex((x) => kk(x) === kk('r \\Pu'));
  const np = A2.findIndex((x, i) => kk(x) === kk('r_1 \\nPc r') && i === pu - 1);
  if (np >= 0) {
    const n = A2.slice();
    n.splice(np, 2, 'IsCpo(r_1;r)');
    go(join(n), 'fold at In');
  }
}
show('at In');
// Expand rcpo25
{
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPu'));
  const iRc = A.findIndex((x) => /^Rcpo/.test(x));
  if (iRc === iN + 1) {
    const n = A.slice();
    n.splice(iRc, 1, 'Cpo(r)', 'r \\On', 'r_1 \\On', 'Rcpo(r_1;r)');
    go(join(n), 'expand');
  }
}
show('expanded');
// Add nPc after IsCpo, past Pc; greedy Ons/r10
{
  const A = split(cur);
  const iIs = A.findIndex((x) => /^IsCpo/.test(x));
  const n = A.slice();
  n.splice(iIs + 1, 0, 'r_1 \\nPc r');
  go(join(n), 'add nPc');
}
{
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
  if (kk(A[iNpc + 1]!) === kk('r_1 \\Pc r_10')) swapAt(iNpc, 'nPc/Pc');
}
show('pre-greedy');
const steps = stepsFor(81, 'then', 0).map(fp);
const fi = steps.findIndex((_, i) => i + 1 < steps.length && !just(81, steps[i]!, steps[i + 1]!, hyp));
const target = steps[fi + 1]!;
console.log('target', split(target).map(kk).join(' | '));
for (let guard = 0; guard < 60 && fp(cur) !== fp(target); guard++) {
  const A = split(cur);
  const B = split(target);
  const pos = new Map<string, number[]>();
  B.forEach((g, i) => {
    const k = kk(g);
    if (!pos.has(k)) pos.set(k, []);
    pos.get(k)!.push(i);
  });
  const used = new Map<string, number>();
  let swapped = false;
  for (let i = 0; i + 1 < A.length; i++) {
    const k0 = kk(A[i]!),
      k1 = kk(A[i + 1]!);
    const u0 = used.get(k0) ?? 0;
    const p0 = pos.get(k0)?.[u0];
    const p1 = pos.get(k1)?.[used.get(k1) ?? 0];
    used.set(k0, u0 + 1);
    if (p0 == null || p1 == null || p0 <= p1) continue;
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    if (!just(81, cur, join(n), hyp)) continue;
    go(join(n), 'g');
    swapped = true;
    break;
  }
  if (!swapped) {
    console.log('STUCK', split(cur).map(kk).join(' | '));
    break;
  }
}
console.log('MATCH', fp(cur) === fp(target));
show('END');
