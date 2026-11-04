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
  ',\\In \\Ps r_1,r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,r_1 \\Pc r_10,Rcpo(r_1;r),r_10 \\Pu,Cpo(r_10),r_10 \\On,IsCpo(r_1;r),r_1 \\nPc r,';

function go(next: string, label: string) {
  const h = just(81, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  return true;
}
function show(tag: string) {
  console.log('>>', tag, split(cur).map(kk).join(' | '));
}
function swapAt(i: number, label: string) {
  const A = split(cur);
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  return go(join(n), label);
}

show('start');
// Move Pc left past r1On, rOn, Cpo, nPu to sit after In
for (let g = 0; g < 8; g++) {
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPu'));
  if (iPc < 0) break;
  if (iPc === iN - 1 || iPc < iN) {
    console.log('Pc left of nPu');
    break;
  }
  if (!swapAt(iPc - 1, `PcL past ${kk(A[iPc - 1]!)}`)) break;
}
show('Pc parked left');

// rcpo25 fold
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
  } else {
    console.log('not contig', A.map(kk).join(' | '));
  }
}
show('after fold');

// Now rearrange toward R: In|IsCpo|Pc|nPc|nPu|Cpo|r10Pu|rOn|r1On|Cpo10|r10On|Rcpo
// Current likely: In|Pc|nPu|Rcpo|r10Pu|Cpo10|r10On|IsCpo|nPc
// or In|nPu|Pc|... if Pc didn't pass nPu

const R = stepsFor(81, 'then', 0).map(fp);
const fi = R.findIndex((_, i) => i + 1 < R.length && !just(81, R[i]!, R[i + 1]!, hyp));
const target = R[fi + 1]!;
console.log('target', split(target).map(kk).join(' | '));

// Bring IsCpo left to In
for (let g = 0; g < 25; g++) {
  const A = split(cur);
  const iIn = A.findIndex((x) => /^\\In/.test(x));
  const iIs = A.findIndex((x) => /^IsCpo/.test(x));
  if (iIs === iIn + 1) {
    console.log('IsCpo at In');
    break;
  }
  // try IsCpo left
  if (iIs > iIn + 1) {
    const n = A.slice();
    [n[iIs - 1], n[iIs]] = [n[iIs]!, n[iIs - 1]!];
    if (go(join(n), `IsL ${kk(A[iIs - 1]!)}`)) continue;
  }
  // unfold if blocked
  if (iIs >= 0) {
    const n = A.slice();
    n.splice(iIs, 1, 'r_1 \\nPc r', 'r \\Pu');
    if (!go(join(n), 'unfold for left')) {
      show('cannot unfold');
      break;
    }
    // bubble pair left
    for (let h = 0; h < 15; h++) {
      const B = split(cur);
      const jIn = B.findIndex((x) => /^\\In/.test(x));
      const jPu = B.findIndex((x) => kk(x) === kk('r \\Pu'));
      const jNpc = B.map((x, i) => (kk(x) === kk('r_1 \\nPc r') ? i : -1))
        .filter((i) => i >= 0)
        .sort((a, b) => Math.abs(a - jPu) - Math.abs(b - jPu))[0]!;
      if (Math.min(jPu, jNpc) === jIn + 1 && Math.abs(jPu - jNpc) === 1) break;
      const lo = Math.min(jPu, jNpc);
      if (lo <= jIn + 1) {
        // order pair
        if (jPu !== jNpc + 1 && jNpc !== jPu + 1) {
          /* move closer */
        }
        if (jNpc === jPu + 1) {
          swapAt(jPu, 'order nPc|rPu');
        }
        break;
      }
      if (!swapAt(lo - 1, `pairL ${kk(B[lo - 1]!)}`)) break;
    }
    // fold
    {
      const B = split(cur);
      const jPu = B.findIndex((x) => kk(x) === kk('r \\Pu'));
      const idxs = B.map((x, i) => (kk(x) === kk('r_1 \\nPc r') ? i : -1)).filter((i) => i >= 0);
      const ni = idxs.find((i) => Math.abs(i - jPu) === 1);
      if (ni != null) {
        // ensure nPc|rPu
        if (ni === jPu + 1) swapAt(jPu, 'order');
        const B2 = split(cur);
        const jPu2 = B2.findIndex((x) => kk(x) === kk('r \\Pu'));
        const ni2 = B2.map((x, i) => (kk(x) === kk('r_1 \\nPc r') ? i : -1)).find(
          (i) => Math.abs(i - jPu2) === 1
        )!;
        if (ni2 === jPu2 - 1 || (ni2 === jPu2 + 1 && swapAt(jPu2, 'ord2'))) {
          const B3 = split(cur);
          const pu = B3.findIndex((x) => kk(x) === kk('r \\Pu'));
          const np = B3.findIndex((x, i) => kk(x) === kk('r_1 \\nPc r') && Math.abs(i - pu) === 1);
          if (np === pu - 1) {
            const n3 = B3.slice();
            n3.splice(np, 2, 'IsCpo(r_1;r)');
            go(join(n3), 'fold at left');
          }
        }
      }
    }
    continue;
  }
  show('stuck IsCpo');
  break;
}
show('final');

// greedy toward target
function greedyTo(target: string, max = 80): boolean {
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
      if (!just(81, cur, join(n), hyp)) continue;
      go(join(n), 'g');
      swapped = true;
      break;
    }
    if (!swapped) {
      // try expand rcpo25 if we need Cpo Ons back
      const A2 = split(cur);
      const iN = A2.findIndex((x) => kk(x) === kk('r_1 \\nPu'));
      const iRc = A2.findIndex((x) => /^Rcpo/.test(x));
      if (iN >= 0 && iRc === iN + 1 && !A2.some((x) => kk(x) === kk('Cpo(r)'))) {
        const n = A2.slice();
        n.splice(iRc, 1, 'Cpo(r)', 'r \\On', 'r_1 \\On', 'Rcpo(r_1;r)');
        if (go(join(n), 'rcpo25 expand')) continue;
      }
      console.log('greedy stuck');
      return false;
    }
  }
  return fp(cur) === fp(target);
}

if (greedyTo(target)) console.log('GREEDY OK');
else {
  show('greedy end');
  console.log('need', split(target).map(kk).join(' | '));
}
