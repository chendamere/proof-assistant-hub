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
let cur =
  ',IsCpo(r_1;r),IsCpo(i;r),Cpo(r),r_1 \\Pc r_10,r_10 \\nPc r,i \\nPu,r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';
const R = stepsFor(thm, 'then', 1).map(fp)[50]!;

function go(next: string, label: string) {
  const h = just(thm, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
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

show('f2');

// Move nPu left to just before Cpo
for (let g = 0; g < 6; g++) {
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r)'));
  if (iN === iC - 1) break;
  if (iN > iC && swapAt(iN - 1, `nPuL ${kk(A[iN - 1]!)}`)) continue;
  break;
}
show('nPu before Cpo');

// Move Pc & r10nPc right past rOn, iOn, In, Is(i;r10) — stop before or after Rcpo(i)
for (let g = 0; g < 20; g++) {
  const A = split(cur);
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r)'));
  const iRo = A.findIndex((x) => kk(x) === kk('r \\On'));
  // want Cpo|rOn adjacent
  if (iRo === iC + 1) break;
  // move token at iC+1 right
  if (!swapAt(iC + 1, `gapR ${kk(A[iC + 1]!)}`)) break;
}
show('Cpo|rOn');

// Ensure rOn|iOn|Rcpo(i)
for (let g = 0; g < 15; g++) {
  const A = split(cur);
  const a = A.map(kk);
  const iN = a.indexOf(kk('i \\nPu'));
  const iC = a.indexOf(kk('Cpo(r)'));
  const iRo = a.indexOf(kk('r \\On'));
  const iIo = a.indexOf(kk('i \\On'));
  const iRc = a.indexOf(kk('Rcpo(i;r)'));
  console.log(`  ${iN},${iC},${iRo},${iIo},${iRc}`);
  if (iC === iN + 1 && iRo === iC + 1 && iIo === iRo + 1 && iRc === iIo + 1) {
    console.log('CONTIG');
    break;
  }
  if (iRc > iIo + 1 && swapAt(iRc - 1, `RcL ${kk(A[iRc - 1]!)}`)) continue;
  if (iIo > iRo + 1 && swapAt(iIo - 1, `iOnL ${kk(A[iIo - 1]!)}`)) continue;
  if (iRo > iC + 1 && swapAt(iRo - 1, `rOnL`)) continue;
  if (iC > iN + 1 && swapAt(iC - 1, `CpoL`)) continue;
  show('stuck');
  break;
}
show('ready');
{
  const A = split(cur);
  const a = A.map(kk);
  const iN = a.indexOf(kk('i \\nPu'));
  if (
    a[iN + 1] === kk('Cpo(r)') &&
    a[iN + 2] === kk('r \\On') &&
    a[iN + 3] === kk('i \\On') &&
    a[iN + 4] === kk('Rcpo(i;r)')
  ) {
    const n = A.slice();
    n.splice(iN + 1, 4, 'Rcpo(i;r)');
    go(join(n), 'rcpo25 fold');
  }
}
show('folded');
console.log('R', split(R).map(kk).join(' | '));

// After fold Cpo/Ons gone — IsCpos can reorder freely; expand later
for (let guard = 0; guard < 80 && fp(cur) !== fp(R); guard++) {
  const A = split(cur);
  const B = split(R);
  // if need Cpo back and nPu|Rcpo(i) adjacent, expand
  if (!A.some((x) => kk(x) === kk('Cpo(r)'))) {
    const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
    const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r)'));
    if (iRc === iN + 1) {
      const n = A.slice();
      n.splice(iRc, 1, 'Cpo(r)', 'r \\On', 'i \\On', 'Rcpo(i;r)');
      if (go(join(n), 'expand')) continue;
    } else if (iRc > iN + 1) {
      if (swapAt(iRc - 1, 'Rcpo(i)L')) continue;
    }
  }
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
console.log('MATCH', fp(cur) === fp(R));
show('end');
