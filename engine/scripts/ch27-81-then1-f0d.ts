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

show('L');
console.log('R', split(R).map(kk).join(' | '));

// 1. Bubble IsCpo(i;r) right to after In
for (let g = 0; g < 10; g++) {
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  const iIn = A.findIndex((x) => /^\\In/.test(x));
  if (i === iIn + 1) break;
  if (i < iIn && swapAt(i, `Is(i)R ${kk(A[i + 1]!)}`)) continue;
  break;
}
show('Is(i;r) at In');

// 2. Move Pc right toward after IsCpo(i;r10) / before Rcpo — past r10nPc, Cpo, Ons, In, IsCpo(i;r), IsCpo(i;r10)
for (let g = 0; g < 15; g++) {
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  const iIs10 = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  // want Pc just before IsCpo(r1) final: after IsCpo(i;r10) in target... R has IsCpo(r1)|Pc after IsCpo(i;r10)
  // so Pc should end at IsCpo(i;r10)+1 after IsCpo(r1) placed, or Pc first to IsCpo(i;r10)+1
  if (iPc === iIs10 + 1) break;
  if (iPc < iIs10 && swapAt(iPc, `PcR ${kk(A[iPc + 1]!)}`)) continue;
  break;
}
show('Pc parked');

// 3. Move IsCpo(r1) right to just before Pc
for (let g = 0; g < 15; g++) {
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (iIs === iPc - 1) break;
  if (iIs < iPc - 1 && swapAt(iIs, `Is(r1)R ${kk(A[iIs + 1]!)}`)) continue;
  // blocked — unfold
  if (iIs >= 0) {
    const n = A.slice();
    n.splice(iIs, 1, 'r_1 \\nPc r', 'r \\Pu');
    if (!go(join(n), 'unfold r1')) break;
    // move pair right to Pc
    for (let h = 0; h < 20; h++) {
      const B = split(cur);
      const jPu = B.findIndex((x) => kk(x) === kk('r \\Pu'));
      const jPc = B.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
      if (jPu === jPc - 1 || jPu > jPc) break;
      if (swapAt(jPu, `rPuR ${kk(B[jPu + 1]!)}`)) continue;
      const jNpc = B.map((x, i) => (kk(x) === kk('r_1 \\nPc r') ? i : -1))
        .filter((i) => i >= 0 && i < jPu)
        .pop();
      if (jNpc != null && swapAt(jNpc, `nPcR ${kk(B[jNpc + 1]!)}`)) continue;
      break;
    }
    {
      const B = split(cur);
      const jPu = B.findIndex((x) => kk(x) === kk('r \\Pu'));
      if (kk(B[jPu + 1]!) === kk('r_1 \\nPc r')) swapAt(jPu, 'ord');
      const B2 = split(cur);
      const pu = B2.findIndex((x) => kk(x) === kk('r \\Pu'));
      const np = B2.findIndex((x, i) => kk(x) === kk('r_1 \\nPc r') && i === pu - 1);
      if (np >= 0) {
        const n2 = B2.slice();
        n2.splice(np, 2, 'IsCpo(r_1;r)');
        go(join(n2), 'fold r1');
      }
    }
    continue;
  }
  break;
}
show('Is(r1) at Pc');

// greedy finish
for (let guard = 0; guard < 40 && fp(cur) !== fp(R); guard++) {
  const A = split(cur);
  const B = split(R);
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
    console.log('STUCK', split(cur).map(kk).join(' | '));
    break;
  }
}
console.log('MATCH', fp(cur) === fp(R), 'mids', path.length);
