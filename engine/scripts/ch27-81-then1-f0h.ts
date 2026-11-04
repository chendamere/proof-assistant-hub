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

// Get nPu next to IsCpo(i;r), unfold, park nPu past Cpo, fold
for (let g = 0; g < 8; g++) {
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  if (iN === iIs - 1) break;
  if (iN < iIs - 1 && swapAt(iN, `nPuR ${kk(A[iN + 1]!)}`)) continue;
  break;
}
show('nPu before Is(i)');
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  const n = A.slice();
  n.splice(i, 1, 'i \\nPc r', 'r \\Pu');
  go(join(n), 'unfold Is(i)');
}
show('unfolded');
// Park nPu past i nPc, r Pu, Cpo
for (let g = 0; g < 8; g++) {
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r)'));
  if (iN > iC) break;
  if (!swapAt(iN, `nPuR ${kk(A[iN + 1]!)}`)) break;
}
show('nPu past Cpo');
// Fold i nPc | r Pu
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  const idxs = A.map((x, i) => (kk(x) === kk('i \\nPc r') ? i : -1)).filter((i) => i >= 0);
  let np = idxs.find((i) => Math.abs(i - iPu) === 1);
  if (np === iPu + 1) {
    swapAt(iPu, 'ord');
    np = iPu; // after swap nPc at old iPu
  }
  const A2 = split(cur);
  const pu = A2.findIndex((x) => kk(x) === kk('r \\Pu'));
  const np2 = A2.findIndex((x, i) => kk(x) === kk('i \\nPc r') && i === pu - 1);
  if (np2 >= 0) {
    const n = A2.slice();
    n.splice(np2, 2, 'IsCpo(i;r)');
    go(join(n), 'fold Is(i)');
  } else {
    // bring together
    console.log('need bring', A2.map(kk).join('|'), 'pu', pu);
  }
}
show('folded');

// IsCpo(i) past Cpo?
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  console.log('neighbors', kk(A[i]!), kk(A[i + 1]!));
  if (kk(A[i + 1]!) === kk('Cpo(r)')) swapAt(i, 'Is(i)/Cpo');
}
show('after Cpo');

// Continue Is(i) to In
for (let g = 0; g < 8; g++) {
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  const iIn = A.findIndex((x) => /^\\In/.test(x));
  if (i < 0 || i === iIn + 1) break;
  if (i < iIn && swapAt(i, `Is(i)R ${kk(A[i + 1]!)}`)) continue;
  break;
}
show('Is(i) placed');

// Bring IsCpo(r1)|Pc to after IsCpo(i;r10); restore nPu to front via greedy
console.log('greedy', greedyTo(R, 120));
show('end');
console.log('MATCH', fp(cur) === fp(R));
