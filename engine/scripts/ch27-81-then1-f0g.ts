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
function greedyTo(target: string, max = 100): boolean {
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

show('L');
console.log('R', split(R).map(kk).join(' | '));

// Park nPu right past IsCpo(i;r) so IsCpo can cross Cpo
for (let g = 0; g < 10; g++) {
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  if (iN > iIs) break; // nPu past IsCpo(i)
  if (!swapAt(iN, `park nPu ${kk(A[iN + 1]!)}`)) break;
}
show('nPu parked');

// Now IsCpo(i) past Cpo, Ons, In
for (let g = 0; g < 10; g++) {
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  const iIn = A.findIndex((x) => /^\\In/.test(x));
  if (i === iIn + 1) break;
  if (i < iIn && swapAt(i, `Is(i)R ${kk(A[i + 1]!)}`)) continue;
  break;
}
show('Is(i) at In');

// Move Pc right to after IsCpo(i;r10)
for (let g = 0; g < 12; g++) {
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  const iIs10 = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (iPc === iIs10 + 1) break;
  if (iPc < iIs10 && swapAt(iPc, `PcR ${kk(A[iPc + 1]!)}`)) continue;
  break;
}
show('Pc');

// Move IsCpo(r1) right to before Pc — park nPu if blocking
for (let g = 0; g < 15; g++) {
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (iIs === iPc - 1) break;
  if (iIs < iPc - 1) {
    if (swapAt(iIs, `Is(r1)R ${kk(A[iIs + 1]!)}`)) continue;
    // park nPu if between
    const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
    if (iN > iIs && iN < iPc) {
      if (swapAt(iN, `nPuR ${kk(A[iN + 1]!)}`)) continue;
    }
    break;
  }
  break;
}
show('pre-greedy');
console.log('MATCH?', greedyTo(R), path.length);
show('end');
