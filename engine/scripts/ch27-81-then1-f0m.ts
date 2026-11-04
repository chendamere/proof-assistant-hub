import { just, stepsFor, hypFor, fingerprint as fp, ensure } from './ch27-lab';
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
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');
const thm = 81;
const hyp = hypFor(thm, 1);
const steps0 = stepsFor(thm, 'then', 1).map(fp);
let cur = steps0[49]!;
const R = steps0[50]!;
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

function reachF2() {
  for (let g = 0; g < 8; g++) {
    const A = split(cur);
    const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
    const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
    if (iN === iIs - 1) break;
    if (iN < iIs - 1 && !swapAt(iN, 'nPuR')) break;
  }
  {
    const A = split(cur);
    const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
    const n = A.slice();
    n.splice(i, 1, 'i \\nPc r', 'r \\Pu');
    go(join(n), 'u1');
  }
  for (let g = 0; g < 6; g++) {
    const A = split(cur);
    const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
    const iC = A.findIndex((x) => kk(x) === kk('Cpo(r)'));
    if (iN > iC) break;
    if (!swapAt(iN, 'nPuR')) break;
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
    go(join(n), 'f1');
  }
  {
    const A = split(cur);
    const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
    const n = A.slice();
    n.splice(i, 1, 'i \\nPc r', 'r \\Pu');
    go(join(n), 'u2');
  }
  for (let g = 0; g < 8; g++) {
    const A = split(cur);
    const iNpc = A.findIndex((x) => kk(x) === kk('r_10 \\nPc r'));
    const iC = A.findIndex((x) => kk(x) === kk('Cpo(r)'));
    if (iNpc > iC) break;
    if (!swapAt(iNpc, 'r10R')) break;
  }
  for (let g = 0; g < 8; g++) {
    const A = split(cur);
    const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
    const iC = A.findIndex((x) => kk(x) === kk('Cpo(r)'));
    if (iPc > iC) break;
    if (!swapAt(iPc, 'PcR')) break;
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
    go(join(n), 'f2');
  }
}

reachF2();
show('f2');

// Park Is(i) to the RIGHT of Cpo via unfold + Cpo left past pair
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  const n = A.slice();
  n.splice(i, 1, 'i \\nPc r', 'r \\Pu');
  go(join(n), 'u3');
}
show('u3');
// Cpo left past r Pu and i nPc
{
  const A = split(cur);
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r)'));
  // should be ... i nPc | r Pu | Cpo
  if (iC >= 2) {
    swapAt(iC - 1, 'CpoL past rPu'); // rPu|Cpo -> Cpo|rPu? that's Cpo left = swap iC-1
  }
}
{
  const A = split(cur);
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r)'));
  // want Cpo left past i nPc too
  if (iC > 0 && kk(A[iC - 1]!) === kk('i \\nPc r')) swapAt(iC - 1, 'CpoL past nPc');
}
show('Cpo left');
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  if (kk(A[iPu + 1]!) === kk('i \\nPc r')) swapAt(iPu, 'ord');
  const A2 = split(cur);
  const pu = A2.findIndex((x) => kk(x) === kk('r \\Pu'));
  const np = A2.findIndex((x, i) => kk(x) === kk('i \\nPc r') && i === pu - 1);
  if (np >= 0) {
    const n = A2.slice();
    n.splice(np, 2, 'IsCpo(i;r)');
    go(join(n), 'f3 Is(i) right of Cpo');
  }
}
show('Is(i) right of Cpo');

{
  const A = split(cur);
  const iR1 = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  console.log('ctx', A.slice(iR1, iR1 + 4).map(kk).join('|'));
  if (kk(A[iR1 + 1]!) === kk('Cpo(r)')) swapAt(iR1, 'Is(r1)/Cpo');
}
show('r1 past Cpo');

// Now bubble Is(i) to In — may need past Pc, nPc, nPu, Ons
for (let g = 0; g < 15; g++) {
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
console.log('R ', split(R).map(kk).join(' | '));
