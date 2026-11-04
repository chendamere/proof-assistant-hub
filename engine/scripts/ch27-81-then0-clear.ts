/**
 * Clear 81 thenp0 last fail end-to-end; sync TeX.
 * Path: rev-nsiin → In left → IsCpo/r1On → unfold/fold → park Ons past Pc →
 * unfold → rPu/Cpo past Pc → fold keep nPc → park Ons past r10 → unfold park IsCpo right →
 * fold → clear to rcpo25 → Pc left of nPu → rcpo25 fold → DROP nPc → IsCpo to nPu →
 * unfold/fold at In → rcpo25 expand → add nPc → greedy.
 */
import fs from 'fs';
import { just, stepsFor, hypFor, fingerprint as fp, ensure, dumpFails } from './ch27-lab';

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
let steps = stepsFor(thm, 'then', 0).map(fp);
const fi = steps.findIndex((_, i) => i + 1 < steps.length && !just(thm, steps[i]!, steps[i + 1]!, hyp));
const R = steps[fi + 1]!;
const path: string[] = [];
let cur = steps[fi]!;

function go(next: string, label: string) {
  const h = just(thm, cur, next, hyp);
  if (!h) {
    console.log(label, 'FAIL');
    return false;
  }
  console.log(label, h);
  cur = fp(next);
  path.push(cur);
  return true;
}
function show(s: string) {
  console.log(s, split(cur).map(kk).join(' | '));
}
function swapAt(i: number, label: string) {
  const A = split(cur);
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  return go(join(n), label);
}
function greedyTo(target: string, max = 180): boolean {
  let guard = 0;
  while (fp(cur) !== fp(target) && guard++ < max) {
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
      if (!just(thm, cur, join(n), hyp)) continue;
      go(join(n), 'g');
      swapped = true;
      break;
    }
    if (!swapped) {
      if (just(thm, cur, target, hyp)) return go(target, 'direct');
      return false;
    }
  }
  return fp(cur) === fp(target);
}

// ===== Phase A: rev-nsiin, In left, IsCpo/r1On, unfold, fold =====
{
  const A = split(cur);
  const n = A.slice();
  n.splice(4, 2, '\\In \\Ps r_1', 'r_1 \\On');
  if (!go(join(n), 'rev-nsiin')) throw new Error('rev');
}
for (let g = 0; g < 10; g++) {
  const A = split(cur);
  const iIn = A.findIndex((x) => /^\\In\s+\\Ps/.test(x));
  if (iIn <= 0) break;
  if (!swapAt(iIn - 1, 'InLeft')) break;
}
{
  const A = split(cur);
  const iIs = A.findIndex((x) => /^IsCpo/.test(x));
  const iOn = A.findIndex((x) => kk(x) === kk('r_1 \\On'));
  if (iIs === iOn + 1) {
    if (!swapAt(iOn, 'IsCpo/r1On')) throw new Error('on');
  }
}
{
  const A = split(cur);
  const i = A.findIndex((x) => /^IsCpo/.test(x));
  const n = A.slice();
  n.splice(i, 1, 'r_1 \\nPc r', 'r \\Pu');
  if (!go(join(n), 'unfold')) throw new Error('u');
}
for (let g = 0; g < 8; g++) {
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  if (iPu > 0 && kk(A[iPu - 1]!) === kk('Cpo(r)')) break;
  if (!swapAt(iPu - 1, 'rPuL')) break;
}
for (let g = 0; g < 15; g++) {
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  const iNpcR = A.findIndex((x, idx) => idx > iPu && kk(x) === kk('r_1 \\nPc r'));
  if (iNpcR < 0 || iNpcR === iPu + 1) break;
  if (!swapAt(iNpcR - 1, 'nPcRL')) break;
}
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  const iNpc = A.findIndex((x, idx) => idx > iPu && kk(x) === kk('r_1 \\nPc r'));
  if (iNpc === iPu + 1) swapAt(iPu, 'order');
}
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  const iNpc = A.findIndex((x, idx) => kk(x) === kk('r_1 \\nPc r') && Math.abs(idx - iPu) === 1);
  const lo = Math.min(iNpc, iPu);
  const n = A.slice();
  n.splice(lo, 2, 'IsCpo(r_1;r)');
  if (!go(join(n), 'fold')) throw new Error('fold');
}
show('A');

// ===== Phase B: park Ons past Pc; unfold; rPu+Cpo past Pc; fold keep nPc =====
for (let g = 0; g < 10; g++) {
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  const iIs = A.findIndex((x) => /^IsCpo/.test(x));
  if (iPc < 0 || iIs < 0 || iPc === iIs + 1) break;
  if (!swapAt(iPc - 1, `prePc ${kk(A[iPc - 1]!)}`)) break;
}
show('Ons parked');
{
  const A = split(cur);
  const i = A.findIndex((x) => /^IsCpo/.test(x));
  const n = A.slice();
  n.splice(i, 1, 'r_1 \\nPc r', 'r \\Pu');
  if (!go(join(n), 'unfold2')) throw new Error('u2');
}
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  if (!swapAt(iPu, 'rPu past Pc')) throw new Error('rPu/Pc');
}
for (let g = 0; g < 4; g++) {
  const A = split(cur);
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r)'));
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (iC < 0 || iC > iPc) break;
  if (!swapAt(iC, `CpoR ${kk(A[iC + 1]!)}`)) break;
}
show('Cpo past Pc');
// Move rightmost nPc to rPu and fold (keep left nPc)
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
  if (kk(A[iPu + 1]!) === kk('r_1 \\nPc r')) swapAt(iPu, 'order fold');
  const A2 = split(cur);
  const pu = A2.findIndex((x) => kk(x) === kk('r \\Pu'));
  const np = A2.findIndex((x, i) => kk(x) === kk('r_1 \\nPc r') && i === pu - 1);
  if (np < 0) throw new Error('no fold keep');
  const n = A2.slice();
  n.splice(np, 2, 'IsCpo(r_1;r)');
  if (!go(join(n), 'fold keep')) throw new Error('fold keep');
}
show('fold keep');

// ===== Phase B2: consume spare nPc via unfold → undup → fold =====
{
  const A = split(cur);
  const i = A.findIndex((x) => /^IsCpo/.test(x));
  const n = A.slice();
  n.splice(i, 1, 'r_1 \\nPc r', 'r \\Pu');
  if (!go(join(n), 'unfold-undup')) throw new Error('uu');
}
// Move original nPc (left) right to meet unfolded pair; undup; fold
for (let g = 0; g < 10; g++) {
  const A = split(cur);
  const idxs = A.map((x, i) => (kk(x) === kk('r_1 \\nPc r') ? i : -1)).filter((i) => i >= 0);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  if (idxs.length >= 2 && idxs[1] === idxs[0]! + 1) {
    const n = A.slice();
    n.splice(idxs[1]!, 1);
    if (!go(join(n), 'undup spare')) throw new Error('undup');
    break;
  }
  if (idxs.length >= 2 && idxs[0]! < iPu) {
    // move leftmost nPc right
    if (!swapAt(idxs[0]!, `nPc0R ${kk(A[idxs[0]! + 1]!)}`)) break;
    continue;
  }
  break;
}
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  if (kk(A[iPu + 1]!) === kk('r_1 \\nPc r')) swapAt(iPu, 'ord-uu');
  const A2 = split(cur);
  const pu = A2.findIndex((x) => kk(x) === kk('r \\Pu'));
  const np = A2.findIndex((x, i) => kk(x) === kk('r_1 \\nPc r') && i === pu - 1);
  if (np < 0) throw new Error('no fold after undup');
  const n = A2.slice();
  n.splice(np, 2, 'IsCpo(r_1;r)');
  if (!go(join(n), 'fold after undup')) throw new Error('fold uu');
}
show('spare nPc consumed');

// ===== Phase C: Ons past r10; unfold; park pair before Rcpo; fold IsCpo right =====
for (let g = 0; g < 4; g++) {
  const A = split(cur);
  const iR10 = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const iRo = A.findIndex((x) => kk(x) === kk('r \\On'));
  if (iRo < 0 || iR10 < 0 || iRo > iR10) break;
  if (!swapAt(iR10 - 1, `preR10 ${kk(A[iR10 - 1]!)}`)) break;
}
{
  const A = split(cur);
  const i = A.findIndex((x) => /^IsCpo/.test(x));
  const n = A.slice();
  n.splice(i, 1, 'r_1 \\nPc r', 'r \\Pu');
  if (!go(join(n), 'unfold3')) throw new Error('u3');
}
for (let g = 0; g < 25; g++) {
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  const iRc = A.findIndex((x) => /^Rcpo/.test(x));
  if (iPu < 0 || iRc < 0 || iPu === iRc - 1) break;
  if (iPu < iRc - 1 && swapAt(iPu, `rPuR ${kk(A[iPu + 1]!)}`)) continue;
  break;
}
for (let g = 0; g < 25; g++) {
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  const idxs = A.map((x, i) => (kk(x) === kk('r_1 \\nPc r') ? i : -1)).filter((i) => i >= 0);
  const iNpc = idxs.filter((i) => i < iPu).pop();
  if (iNpc == null || iNpc === iPu - 1) break;
  if (!swapAt(iNpc, `nPcR ${kk(A[iNpc + 1]!)}`)) break;
}
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  const np = A.findIndex((x, i) => kk(x) === kk('r_1 \\nPc r') && i === iPu - 1);
  if (np < 0) throw new Error('no fold right');
  const n = A.slice();
  n.splice(np, 2, 'IsCpo(r_1;r)');
  if (!go(join(n), 'fold right')) throw new Error('fold right');
}
show('IsCpo right');

// ===== Phase D: clear blockers past Rcpo; Pc left of nPu; rcpo25 fold =====
for (let g = 0; g < 20; g++) {
  const A = split(cur);
  const iR1 = A.findIndex((x) => kk(x) === kk('r_1 \\On'));
  const iRc = A.findIndex((x) => /^Rcpo/.test(x));
  if (iRc < 0 || iR1 < 0) break;
  if (iRc === iR1 + 1) break;
  // stop if only Pc between — park Pc left instead
  if (iRc === iR1 + 2 && kk(A[iR1 + 1]!) === kk('r_1 \\Pc r_10')) break;
  if (!swapAt(iRc - 1, `preRc ${kk(A[iRc - 1]!)}`)) break;
}
// Park Pc left of nPu
for (let g = 0; g < 8; g++) {
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPu'));
  if (iPc < 0 || iN < 0 || iPc < iN) break;
  if (!swapAt(iPc - 1, `PcL ${kk(A[iPc - 1]!)}`)) break;
}
// Park leftover nPc left of nPu (cannot cross Rcpo without IsCpo-before)
for (let g = 0; g < 12; g++) {
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPu'));
  const iNpc = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
  const iRc = A.findIndex((x) => /^Rcpo/.test(x));
  if (iNpc < 0 || iNpc < iN) break; // already left of nPu
  if (iNpc > iRc) break; // past Rcpo — leave for later
  if (!swapAt(iNpc - 1, `nPcL ${kk(A[iNpc - 1]!)}`)) break;
}
// Finish clearing between r1On and Rcpo
for (let g = 0; g < 15; g++) {
  const A = split(cur);
  const a = A.map(kk);
  const iN = a.indexOf(kk('r_1 \\nPu'));
  const iC = a.indexOf(kk('Cpo(r)'));
  const iRo = a.indexOf(kk('r \\On'));
  const iR1 = a.indexOf(kk('r_1 \\On'));
  const iRc = A.findIndex((x) => /^Rcpo/.test(x));
  if (iC === iN + 1 && iRo === iC + 1 && iR1 === iRo + 1 && iRc === iR1 + 1) break;
  if (iRc > iR1 + 1 && swapAt(iRc - 1, `preRc2 ${kk(A[iRc - 1]!)}`)) continue;
  if (iR1 > iRo + 1 && swapAt(iR1 - 1, 'r1OnL')) continue;
  if (iRo > iC + 1 && swapAt(iRo - 1, 'rOnL')) continue;
  if (iC > iN + 1 && swapAt(iC - 1, 'CpoL')) continue;
  show('rcpo25 arrange stuck');
  break;
}
show('rcpo25 ready');
{
  const A = split(cur);
  const a = A.map(kk);
  const iN = a.indexOf(kk('r_1 \\nPu'));
  if (
    !(
      a[iN + 1] === kk('Cpo(r)') &&
      a[iN + 2] === kk('r \\On') &&
      a[iN + 3] === kk('r_1 \\On') &&
      /^Rcpo/.test(A[iN + 4]!)
    )
  )
    throw new Error('rcpo25 not contiguous: ' + A.map(kk).join('|'));
  const n = A.slice();
  n.splice(iN + 1, 4, 'Rcpo(r_1;r)');
  if (!go(join(n), 'rcpo25 fold')) throw new Error('rcpo25');
}
show('rcpo25 folded');

// ===== Phase E: DROP nPc at IsCpo; IsCpo to nPu; unfold/fold at In; expand; add nPc =====
{
  const A = split(cur);
  const iIs = A.findIndex((x) => /^IsCpo/.test(x));
  if (iIs >= 0 && iIs + 1 < A.length && kk(A[iIs + 1]!) === kk('r_1 \\nPc r')) {
    const n = A.slice();
    n.splice(iIs + 1, 1);
    if (!go(join(n), 'DROP nPc')) throw new Error('drop');
  }
}
for (let g = 0; g < 10; g++) {
  const A = split(cur);
  const iIs = A.findIndex((x) => /^IsCpo/.test(x));
  const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPu'));
  if (iIs < 0 || iIs === iN + 1) break;
  if (!swapAt(iIs - 1, `IsL ${kk(A[iIs - 1]!)}`)) break;
}
{
  const A = split(cur);
  const i = A.findIndex((x) => /^IsCpo/.test(x));
  const n = A.slice();
  n.splice(i, 1, 'r_1 \\nPc r', 'r \\Pu');
  if (!go(join(n), 'unfold4')) throw new Error('u4');
}
for (let g = 0; g < 12; g++) {
  const A = split(cur);
  const iIn = A.findIndex((x) => /^\\In/.test(x));
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  const iNpc = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
  if (Math.min(iNpc, iPu) === iIn + 1 && Math.abs(iNpc - iPu) === 1) break;
  const lo = Math.min(iNpc, iPu);
  if (lo > iIn + 1) {
    if (swapAt(lo - 1, `pairL ${kk(A[lo - 1]!)}`)) continue;
  }
  const hi = Math.max(iNpc, iPu);
  if (hi > lo + 1 && swapAt(hi - 1, `pairH ${kk(A[hi - 1]!)}`)) continue;
  if (iPu + 1 === iNpc && swapAt(iPu, 'ord')) continue;
  throw new Error('pair to In stuck');
}
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  if (kk(A[iPu + 1]!) === kk('r_1 \\nPc r')) swapAt(iPu, 'ord2');
  const A2 = split(cur);
  const pu = A2.findIndex((x) => kk(x) === kk('r \\Pu'));
  const np = A2.findIndex((x, i) => kk(x) === kk('r_1 \\nPc r') && i === pu - 1);
  if (np < 0) throw new Error('no fold In');
  const n = A2.slice();
  n.splice(np, 2, 'IsCpo(r_1;r)');
  if (!go(join(n), 'fold In')) throw new Error('fold In');
}
show('at In');
{
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPu'));
  let iRc = A.findIndex((x) => /^Rcpo/.test(x));
  for (let g = 0; g < 8 && iRc !== iN + 1; g++) {
    if (!swapAt(iRc - 1, `RcpoL ${kk(split(cur)[iRc - 1]!)}`)) break;
    iRc = split(cur).findIndex((x) => /^Rcpo/.test(x));
  }
  const A2 = split(cur);
  const jN = A2.findIndex((x) => kk(x) === kk('r_1 \\nPu'));
  const jRc = A2.findIndex((x) => /^Rcpo/.test(x));
  if (jRc !== jN + 1) throw new Error('no expand adj');
  const n = A2.slice();
  n.splice(jRc, 1, 'Cpo(r)', 'r \\On', 'r_1 \\On', 'Rcpo(r_1;r)');
  if (!go(join(n), 'rcpo25 expand')) throw new Error('expand');
}
{
  const A = split(cur);
  const iIs = A.findIndex((x) => /^IsCpo/.test(x));
  const n = A.slice();
  n.splice(iIs + 1, 0, 'r_1 \\nPc r');
  if (!go(join(n), 'add nPc')) throw new Error('add');
}
{
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
  if (kk(A[iNpc + 1]!) === kk('r_1 \\Pc r_10')) {
    if (!swapAt(iNpc, 'nPc past Pc')) throw new Error('nPc/Pc');
  }
}
show('pre-greedy');

if (!greedyTo(R, 180)) {
  console.log('GREEDY FAIL');
  console.log('cur', split(cur).map(kk).join(' | '));
  console.log('R  ', split(R).map(kk).join(' | '));
  process.exit(1);
}

console.log('OK mids', path.length);
steps.splice(fi + 1, 0, ...path.filter((p) => fp(p) !== fp(R)));
const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
const key = Object.keys(ind.proofs).find((k: string) =>
  k.startsWith('Recursive_Function_Rcpo::81::')
)!;
ind.proofs[key][0].then = steps;
fs.writeFileSync('public/induction-display.json', JSON.stringify(ind, null, 2));
{
  const TEX = 'src/data/theorems/Recursive_Function_Rcpo.tex';
  let tex = fs.readFileSync(TEX, 'utf8');
  const re = /\\\[, IsCpo\(r_1;r\), r_1 \\Pc r_\{10\},[\s\S]*?induction\s*\\;\s*proof:/;
  const m = tex.match(re)!;
  const mathBegin = tex.indexOf('\\begin{math}', m.index! + m[0].length);
  const mathEnd = tex.indexOf('\\end{math}', mathBegin);
  let body = tex.slice(mathBegin + '\\begin{math}'.length, mathEnd);
  const p2 = body.search(/premise\s*(?:\\;)?\s*2\s*:/);
  const concl = body.search(/conclusion\s*:/);
  const afterP2 = body.indexOf('\n', p2) + 1;
  const hypRegion = body.slice(afterP2, concl);
  const ri = hypRegion.search(/\\Ri\b/);
  const riLineEnd = hypRegion.indexOf('\n', ri);
  const hypHeader = hypRegion.slice(0, riLineEnd >= 0 ? riLineEnd + 1 : ri + 3);
  const fmt = (s: string) => fp(s).replace(/^,/, '').replace(/,$/, '');
  const lines = steps.map((s) => `\\Rq,${fmt(s)},\\\\`).join('\n');
  body = body.slice(0, afterP2) + hypHeader + '\n' + lines + '\n' + body.slice(concl);
  tex = tex.slice(0, mathBegin + '\\begin{math}'.length) + body + tex.slice(mathEnd);
  fs.writeFileSync(TEX, tex);
  console.log('synced TeX', steps.length);
}
const bak = JSON.parse(fs.readFileSync('engine/scripts/ch27-80-83-backup.json', 'utf8'));
bak['81:then:0'] = steps;
fs.writeFileSync('engine/scripts/ch27-80-83-backup.json', JSON.stringify(bak, null, 2));
console.log('dumpFails', dumpFails(thm, 'then', 0));
