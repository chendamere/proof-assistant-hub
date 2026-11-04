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
const path: string[] = [];
let cur =
  ',\\In \\Ps r_1,r_1 \\Pc r_10,r_1 \\nPu,Rcpo(r_1;r),r_10 \\Pu,Cpo(r_10),r_10 \\On,IsCpo(r_1;r),r_1 \\nPc r,';

function go(next: string, label: string) {
  const h = just(81, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  path.push(cur);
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

show('after rcpo25');
// DROP nPc while adjacent to IsCpo
{
  const A = split(cur);
  const iIs = A.findIndex((x) => /^IsCpo/.test(x));
  if (kk(A[iIs + 1]!) === kk('r_1 \\nPc r')) {
    const n = A.slice();
    n.splice(iIs + 1, 1);
    go(join(n), 'DROP nPc');
  }
}
show('dropped');
// Move IsCpo left to nPu
for (let g = 0; g < 10; g++) {
  const A = split(cur);
  const iIs = A.findIndex((x) => /^IsCpo/.test(x));
  const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPu'));
  if (iIs === iN + 1) break;
  if (!swapAt(iIs - 1, `IsL ${kk(A[iIs - 1]!)}`)) break;
}
show('Is at nPu');
// Unfold + fold at In
{
  const A = split(cur);
  const i = A.findIndex((x) => /^IsCpo/.test(x));
  const n = A.slice();
  n.splice(i, 1, 'r_1 \\nPc r', 'r \\Pu');
  go(join(n), 'unfold');
}
for (let g = 0; g < 12; g++) {
  const A = split(cur);
  const iIn = A.findIndex((x) => /^\\In/.test(x));
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  const iNpc = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
  if (Math.min(iNpc, iPu) === iIn + 1 && Math.abs(iNpc - iPu) === 1) break;
  const lo = Math.min(iNpc, iPu);
  if (lo > iIn + 1) {
    if (swapAt(lo - 1, `L ${kk(A[lo - 1]!)}`)) continue;
  }
  const hi = Math.max(iNpc, iPu);
  if (hi > lo + 1 && swapAt(hi - 1, `H ${kk(A[hi - 1]!)}`)) continue;
  if (iPu + 1 === iNpc && swapAt(iPu, 'ord')) continue;
  show('pair stuck');
  break;
}
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  if (kk(A[iPu + 1]!) === kk('r_1 \\nPc r')) swapAt(iPu, 'ord');
  const A2 = split(cur);
  const pu = A2.findIndex((x) => kk(x) === kk('r \\Pu'));
  const np = A2.findIndex((x, i) => kk(x) === kk('r_1 \\nPc r') && i === pu - 1);
  const n = A2.slice();
  n.splice(np, 2, 'IsCpo(r_1;r)');
  go(join(n), 'fold In');
}
show('folded In');
// Expand
{
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPu'));
  const iRc = A.findIndex((x) => /^Rcpo/.test(x));
  if (iRc === iN + 1) {
    const n = A.slice();
    n.splice(iRc, 1, 'Cpo(r)', 'r \\On', 'r_1 \\On', 'Rcpo(r_1;r)');
    go(join(n), 'expand');
  } else {
    // bring together
    for (let g = 0; g < 8; g++) {
      const B = split(cur);
      const jN = B.findIndex((x) => kk(x) === kk('r_1 \\nPu'));
      const jRc = B.findIndex((x) => /^Rcpo/.test(x));
      if (jRc === jN + 1) break;
      if (jRc > jN + 1 && !swapAt(jRc - 1, 'RcpoL')) break;
    }
    const B = split(cur);
    const jN = B.findIndex((x) => kk(x) === kk('r_1 \\nPu'));
    const jRc = B.findIndex((x) => /^Rcpo/.test(x));
    if (jRc === jN + 1) {
      const n = B.slice();
      n.splice(jRc, 1, 'Cpo(r)', 'r \\On', 'r_1 \\On', 'Rcpo(r_1;r)');
      go(join(n), 'expand');
    }
  }
}
show('expanded');
// Add nPc after IsCpo, slide past Pc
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
show('head ok');

const steps = stepsFor(81, 'then', 0).map(fp);
const fi = steps.findIndex((_, i) => i + 1 < steps.length && !just(81, steps[i]!, steps[i + 1]!, hyp));
const target = steps[fi + 1]!;
console.log('cur   ', split(cur).map(kk).join(' | '));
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
    console.log('STUCK');
    break;
  }
}
console.log('MATCH', fp(cur) === fp(target));
show('END');
console.log('path len from mid', path.length);
