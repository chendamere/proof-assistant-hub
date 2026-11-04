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

// State after IsCpo moved left to nPu
let cur =
  ',\\In \\Ps r_1,r_1 \\Pc r_10,r_1 \\nPu,IsCpo(r_1;r),Rcpo(r_1;r),r_10 \\Pu,Cpo(r_10),r_10 \\On,r_1 \\nPc r,';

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
console.log(
  'IsCpo/nPu',
  just(
    81,
    ',\\In \\Ps r_1,r_1 \\Pc r_10,r_1 \\nPu,IsCpo(r_1;r),Rcpo(r_1;r),',
    ',\\In \\Ps r_1,r_1 \\Pc r_10,IsCpo(r_1;r),r_1 \\nPu,Rcpo(r_1;r),',
    hyp
  ) ?? 'null'
);
console.log(
  'nPu/IsCpo',
  just(
    81,
    ',\\In \\Ps r_1,r_1 \\Pc r_10,r_1 \\nPu,IsCpo(r_1;r),Rcpo(r_1;r),',
    ',\\In \\Ps r_1,r_1 \\Pc r_10,IsCpo(r_1;r),r_1 \\nPu,Rcpo(r_1;r),',
    hyp
  ) ?? 'null'
);
console.log(
  'Pc/nPu already, IsCpo left of Pc?',
  just(
    81,
    ',\\In \\Ps r_1,IsCpo(r_1;r),r_1 \\Pc r_10,r_1 \\nPu,Rcpo(r_1;r),',
    ',\\In \\Ps r_1,r_1 \\Pc r_10,IsCpo(r_1;r),r_1 \\nPu,Rcpo(r_1;r),',
    hyp
  ) ?? 'null'
);

// Park nPu right past IsCpo
swapAt(2, 'nPu past IsCpo?');
show('after park try');

// Reset and unfold path
cur =
  ',\\In \\Ps r_1,r_1 \\Pc r_10,r_1 \\nPu,IsCpo(r_1;r),Rcpo(r_1;r),r_10 \\Pu,Cpo(r_10),r_10 \\On,r_1 \\nPc r,';
{
  const A = split(cur);
  const i = A.findIndex((x) => /^IsCpo/.test(x));
  const n = A.slice();
  n.splice(i, 1, 'r_1 \\nPc r', 'r \\Pu');
  go(join(n), 'unfold');
}
show('unfold');
// Want In|nPc|rPu|... — move nPc left past nPu and Pc, and rPu left
for (let g = 0; g < 12; g++) {
  const A = split(cur);
  const iIn = A.findIndex((x) => /^\\In/.test(x));
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  const idxs = A.map((x, i) => (kk(x) === kk('r_1 \\nPc r') ? i : -1)).filter((i) => i >= 0);
  // prefer nPc that came from unfold — the one near rPu
  const iNpc = idxs.sort((a, b) => Math.abs(a - iPu) - Math.abs(b - iPu))[0]!;
  console.log(`  nPc=${iNpc} rPu=${iPu} In=${iIn}`, A.map(kk).join('|'));
  if (Math.min(iNpc, iPu) === iIn + 1 && Math.abs(iNpc - iPu) === 1) {
    console.log('at In');
    break;
  }
  // move closer of the two left
  const lo = Math.min(iNpc, iPu);
  if (lo > iIn + 1) {
    if (swapAt(lo - 1, `L ${kk(A[lo - 1]!)}`)) continue;
  }
  // move the other
  const hi = Math.max(iNpc, iPu);
  if (hi > lo + 1) {
    if (swapAt(hi - 1, `H ${kk(A[hi - 1]!)}`)) continue;
  }
  // order to nPc|rPu
  if (iPu + 1 === iNpc) {
    if (swapAt(iPu, 'order')) continue;
  }
  show('stuck');
  break;
}
show('pre-fold');
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  const iNpc = A.findIndex((x, i) => kk(x) === kk('r_1 \\nPc r') && Math.abs(i - iPu) === 1);
  if (iNpc === iPu + 1) swapAt(iPu, 'order2');
  const A2 = split(cur);
  const pu = A2.findIndex((x) => kk(x) === kk('r \\Pu'));
  const np = A2.findIndex((x, i) => kk(x) === kk('r_1 \\nPc r') && i === pu - 1);
  if (np >= 0) {
    const n = A2.slice();
    n.splice(np, 2, 'IsCpo(r_1;r)');
    go(join(n), 'fold');
  } else console.log('no fold', A2.map(kk).join('|'), 'pu', pu);
}
show('folded');

// Expand rcpo25: need nPu|Rcpo contiguous
{
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPu'));
  const iRc = A.findIndex((x) => /^Rcpo/.test(x));
  console.log('nPu Rcpo', iN, iRc);
  if (iRc === iN + 1) {
    const n = A.slice();
    n.splice(iRc, 1, 'Cpo(r)', 'r \\On', 'r_1 \\On', 'Rcpo(r_1;r)');
    go(join(n), 'rcpo25 expand');
  } else if (iN >= 0 && iRc > iN + 1) {
    // bring Rcpo to nPu or nPu to Rcpo
    for (let g = 0; g < 10; g++) {
      const B = split(cur);
      const jN = B.findIndex((x) => kk(x) === kk('r_1 \\nPu'));
      const jRc = B.findIndex((x) => /^Rcpo/.test(x));
      if (jRc === jN + 1) break;
      if (jRc > jN + 1) {
        if (!swapAt(jRc - 1, `RcpoL ${kk(B[jRc - 1]!)}`)) break;
      }
    }
    const B = split(cur);
    const jN = B.findIndex((x) => kk(x) === kk('r_1 \\nPu'));
    const jRc = B.findIndex((x) => /^Rcpo/.test(x));
    if (jRc === jN + 1) {
      const n = B.slice();
      n.splice(jRc, 1, 'Cpo(r)', 'r \\On', 'r_1 \\On', 'Rcpo(r_1;r)');
      go(join(n), 'rcpo25 expand');
    }
  }
}
show('expanded');

const steps = stepsFor(81, 'then', 0).map(fp);
const fi = steps.findIndex((_, i) => i + 1 < steps.length && !just(81, steps[i]!, steps[i + 1]!, hyp));
const target = steps[fi + 1]!;
console.log('target', split(target).map(kk).join(' | '));

// greedy
for (let guard = 0; guard < 100 && fp(cur) !== fp(target); guard++) {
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
    console.log('GREEDY STUCK', split(cur).map(kk).join(' | '));
    break;
  }
}
console.log('match', fp(cur) === fp(target));
show('end');
