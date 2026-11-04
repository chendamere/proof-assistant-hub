import { just, stepsFor, hypFor, fingerprint as fp, ensure } from './ch27-lab';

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
const hyp = hypFor(thm, 1);
const steps = stepsFor(thm, 'then', 1).map(fp);
let cur = steps[49]!;
const R = steps[50]!;
const path: string[] = [];

function go(next: string, label: string) {
  const h = just(thm, cur, next, hyp);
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
function greedyTo(target: string, max = 150): boolean {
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
    if (!swapped) return false;
  }
  return fp(cur) === fp(target);
}

// === Reach state with nPu past Cpo, IsCpo(i) folded ===
for (let g = 0; g < 8; g++) {
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  if (iN === iIs - 1) break;
  if (iN < iIs - 1 && !swapAt(iN, `nPuR`)) break;
}
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  const n = A.slice();
  n.splice(i, 1, 'i \\nPc r', 'r \\Pu');
  go(join(n), 'unfold Is(i)');
}
for (let g = 0; g < 6; g++) {
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r)'));
  if (iN > iC) break;
  if (!swapAt(iN, `nPuR`)) break;
}
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  if (kk(A[iPu + 1]!) === kk('i \\nPc r')) swapAt(iPu, 'ord');
  const A2 = split(cur);
  const pu = A2.findIndex((x) => kk(x) === kk('r \\Pu'));
  const np = A2.findIndex((x, i) => kk(x) === kk('i \\nPc r') && i === pu - 1);
  const n = A2.slice();
  n.splice(np, 2, 'IsCpo(i;r)');
  go(join(n), 'fold Is(i)');
}
show('base');

// Unfold Is(i) again; move r10nPc and Pc past the unfold pair and Cpo; fold
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  const n = A.slice();
  n.splice(i, 1, 'i \\nPc r', 'r \\Pu');
  go(join(n), 'unfold2');
}
show('u2');
// Move r10nPc right past i nPc, r Pu, Cpo
for (let g = 0; g < 8; g++) {
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('r_10 \\nPc r'));
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r)'));
  if (iNpc > iC) break;
  if (!swapAt(iNpc, `r10nPcR ${kk(A[iNpc + 1]!)}`)) break;
}
// Move Pc right past Cpo
for (let g = 0; g < 8; g++) {
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r)'));
  if (iPc > iC) break;
  if (!swapAt(iPc, `PcR ${kk(A[iPc + 1]!)}`)) break;
}
show('rels past Cpo');
// Fold Is(i) again
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  if (kk(A[iPu + 1]!) === kk('i \\nPc r')) swapAt(iPu, 'ord2');
  const A2 = split(cur);
  const pu = A2.findIndex((x) => kk(x) === kk('r \\Pu'));
  const np = A2.findIndex((x, i) => kk(x) === kk('i \\nPc r') && i === pu - 1);
  if (np < 0) {
    // bubble together
    for (let g = 0; g < 6; g++) {
      const B = split(cur);
      const jPu = B.findIndex((x) => kk(x) === kk('r \\Pu'));
      const jNpc = B.findIndex((x) => kk(x) === kk('i \\nPc r'));
      if (Math.abs(jPu - jNpc) === 1) break;
      if (jNpc < jPu - 1 && swapAt(jNpc, 'nPcR')) continue;
      if (jPu < jNpc - 1 && swapAt(jPu, 'rPuR')) continue;
      break;
    }
  }
  const A3 = split(cur);
  const pu3 = A3.findIndex((x) => kk(x) === kk('r \\Pu'));
  if (kk(A3[pu3 + 1]!) === kk('i \\nPc r')) swapAt(pu3, 'ord3');
  const A4 = split(cur);
  const pu4 = A4.findIndex((x) => kk(x) === kk('r \\Pu'));
  const np4 = A4.findIndex((x, i) => kk(x) === kk('i \\nPc r') && i === pu4 - 1);
  const n = A4.slice();
  n.splice(np4, 2, 'IsCpo(i;r)');
  go(join(n), 'fold2');
}
show('folded2');
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  console.log('ctx', A.slice(Math.max(0, i - 2), i + 3).map(kk).join('|'));
  if (kk(A[i + 1]!) === kk('Cpo(r)')) swapAt(i, 'Is(i)/Cpo');
}
show('crossed Cpo');

for (let g = 0; g < 10; g++) {
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  const iIn = A.findIndex((x) => /^\\In/.test(x));
  if (i < 0 || i === iIn + 1) break;
  if (i < iIn && swapAt(i, `Is(i)R ${kk(A[i + 1]!)}`)) continue;
  break;
}
show('at In');
console.log('greedy', greedyTo(R, 150));
console.log('MATCH', fp(cur) === fp(R), path.length);
show('end');
