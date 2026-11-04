import { just, stepsFor, fingerprint, ensure } from './ch26-lab';

function hop(a: string, b: string) {
  const j = just(38, a, b, null);
  return j && j !== 'thm-empty-branch-null' ? j : null;
}
function split(expr: string): string[] {
  const s = ensure(expr);
  const items: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '{') depth++;
    else if (s[i] === '}') depth--;
    else if (s[i] === ',' && depth === 0) {
      const p = s.slice(start, i).trim();
      if (p) items.push(p);
      start = i + 1;
    }
  }
  const t = s.slice(start).trim();
  if (t) items.push(t);
  return items;
}
function join(items: string[]): string {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');
const fp = fingerprint;
function find(a: string[], tok: string) {
  const i = a.findIndex((x) => kk(x) === kk(tok));
  if (i < 0) throw new Error('missing ' + tok + '\n' + fp(join(a)));
  return i;
}

const steps = stepsFor(38, 'base');
const target = fp(steps[steps.length - 1]!);

let cur = fp(steps[74]!);
const path: string[] = [cur];
const go = (next: string, lab: string) => {
  const j = hop(cur, next);
  console.log(lab, j ?? 'FAIL');
  if (!j) {
    console.log(' L', fp(cur));
    console.log(' R', fp(next));
    throw new Error(lab);
  }
  cur = fp(next);
  path.push(cur);
};

function bubbleItem(tok: string, destAfterTok: string | null, destIndex: number | 'before' | 'after', lab: string) {
  // Move tok left/right via adjacent swaps until position relative to dest
  let guard = 0;
  while (guard++ < 30) {
    const a = split(cur);
    const i = find(a, tok);
    let targetIdx: number;
    if (destAfterTok) {
      const d = find(a, destAfterTok);
      targetIdx = destIndex === 'after' ? d + 1 : d;
    } else {
      targetIdx = destIndex as number;
    }
    if (i === targetIdx) return;
    if (i < targetIdx) {
      [a[i], a[i + 1]] = [a[i + 1]!, a[i]!];
    } else {
      [a[i - 1], a[i]] = [a[i]!, a[i - 1]!];
    }
    go(join(a), `${lab} ${guard}`);
  }
  throw new Error('bubbleItem ' + lab);
}

// Goal cluster order for f5:
// r1 Pu, r10 Pu, r1 Ps r10, Cpo(r1), r2 Pu, r20 Pu, r2 Ps r20, Cpo(r2), ...rest

// 1) Move r1 Pu to front-ish (before r10 Pu)
// Current: Pne, Ps10, Ps20, r10Pu, r20Pu, r1Pu, r2Pu, nPc, Cpo1, Cpo2, Pne

// Move r1 Pu left until before r10 Pu (actually want r1 Pu, r10 Pu contiguous before Ps)
bubbleItem('r_1 \\Pu', 'r_10 \\Pu', 'before', 'r1Pu before r10Pu');
// Move pair left before Ps? Currently Ps is before Pus. Move Ps right past Pus? 
// Better: move r1 Ps left to after r10 Pu
{
  // After above: ..., r1 Pu, r10 Pu, ... need Ps after them
  // Move r1 Ps right until after r10 Pu? Or move Pus left past Ps.
  let guard = 0;
  while (guard++ < 20) {
    const a = split(cur);
    const iPs = find(a, 'r_1 \\Ps r_10');
    const iPu = find(a, 'r_1 \\Pu');
    const i10 = find(a, 'r_10 \\Pu');
    // want iPu, i10, iPs contiguous
    if (iPu + 1 === i10 && i10 + 1 === iPs) break;
    // if Ps is before the Pus, swap Ps right
    if (iPs < iPu) {
      [a[iPs], a[iPs + 1]] = [a[iPs + 1]!, a[iPs]!];
      go(join(a), `Ps1 right ${guard}`);
      continue;
    }
    // if gap between i10 and iPs, bubble Ps left
    if (i10 + 1 < iPs) {
      [a[iPs - 1], a[iPs]] = [a[iPs]!, a[iPs - 1]!];
      go(join(a), `Ps1 left ${guard}`);
      continue;
    }
    // if r1 Pu not before r10
    if (iPu + 1 !== i10) {
      if (iPu < i10) {
        [a[iPu], a[iPu + 1]] = [a[iPu + 1]!, a[iPu]!];
      } else {
        [a[iPu - 1], a[iPu]] = [a[iPu]!, a[iPu - 1]!];
      }
      go(join(a), `pu pair ${guard}`);
      continue;
    }
    break;
  }
}
console.log('after r1 cluster prep', fp(cur));

// Move Cpo(r1) to right after r1 Ps
bubbleItem('Cpo(r_1)', 'r_1 \\Ps r_10', 'after', 'Cpo1 after Ps1');
console.log('after Cpo1', fp(cur));

// f5 r1
{
  const a = split(cur);
  a[find(a, 'Cpo(r_1)')] = 'Cpo(r_10)';
  go(join(a), 'f5 r1');
}

// Build r2 cluster similarly: r2 Pu, r20 Pu, r2 Ps, Cpo(r2)
{
  let guard = 0;
  while (guard++ < 30) {
    const a = split(cur);
    const iPs = find(a, 'r_2 \\Ps r_20');
    const iPu = find(a, 'r_2 \\Pu');
    const i20 = find(a, 'r_20 \\Pu');
    if (iPu + 1 === i20 && i20 + 1 === iPs) break;
    if (iPs < iPu) {
      [a[iPs], a[iPs + 1]] = [a[iPs + 1]!, a[iPs]!];
      go(join(a), `Ps2 right ${guard}`);
      continue;
    }
    if (iPu + 1 !== i20) {
      if (iPu < i20) {
        [a[iPu], a[iPu + 1]] = [a[iPu + 1]!, a[iPu]!];
      } else {
        [a[iPu - 1], a[iPu]] = [a[iPu]!, a[iPu - 1]!];
      }
      go(join(a), `r2 pu ${guard}`);
      continue;
    }
    if (i20 + 1 < iPs) {
      [a[iPs - 1], a[iPs]] = [a[iPs]!, a[iPs - 1]!];
      go(join(a), `Ps2 left ${guard}`);
      continue;
    }
    break;
  }
}
bubbleItem('Cpo(r_2)', 'r_2 \\Ps r_20', 'after', 'Cpo2 after Ps2');
{
  const a = split(cur);
  a[find(a, 'Cpo(r_2)')] = 'Cpo(r_20)';
  go(join(a), 'f5 r2');
}

// 196 Ps -> Pc
{
  const a = split(cur);
  a[find(a, 'r_1 \\Ps r_10')] = 'r_1 \\Pc r_10';
  go(join(a), '196 r1');
}
{
  const a = split(cur);
  a[find(a, 'r_2 \\Ps r_20')] = 'r_2 \\Pc r_20';
  go(join(a), '196 r2');
}

// Drop r2 Pu via null-62
if (cur.includes('r_2 \\Pu') && !target.includes('r_2 \\Pu')) {
  {
    const a = split(cur);
    // need r1 Pu adjacent to r2 Pu for 62?
    const i1 = find(a, 'r_1 \\Pu');
    const i2 = find(a, 'r_2 \\Pu');
    console.log('Pu positions', i1, i2);
  }
  // bubble r2 Pu next to r1 Pu
  {
    let guard = 0;
    while (guard++ < 20) {
      const a = split(cur);
      const i1 = find(a, 'r_1 \\Pu');
      const i2 = find(a, 'r_2 \\Pu');
      if (i2 === i1 + 1 || i1 === i2 + 1) break;
      if (i2 > i1) {
        [a[i2 - 1], a[i2]] = [a[i2]!, a[i2 - 1]!];
      } else {
        [a[i2], a[i2 + 1]] = [a[i2 + 1]!, a[i2]!];
      }
      go(join(a), `r2Pu to r1 ${guard}`);
    }
  }
  {
    const a = split(cur);
    a.splice(find(a, 'r_2 \\Pu'), 1);
    a.splice(find(a, 'r_1 \\Pu') + 1, 0, 'r_1 \\Pe r_2');
    go(join(a), '62');
  }
  {
    const a = split(cur);
    a.splice(find(a, 'r_1 \\Pe r_2'), 1);
    go(join(a), 'drop Pe');
  }
}

console.log('cur', cur);
console.log('tgt', target);
console.log('eq', fp(cur) === fp(target), hop(cur, target));

// bubble to target
if (fp(cur) !== fp(target)) {
  let guard = 0;
  while (fp(cur) !== fp(target) && guard++ < 40) {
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
      const k0 = kk(A[i]!);
      const k1 = kk(A[i + 1]!);
      const u0 = used.get(k0) ?? 0;
      const u1 = used.get(k1) ?? 0;
      const p0 = pos.get(k0)?.[u0];
      const p1 = pos.get(k1)?.[u1];
      if (p0 != null && p1 != null && p0 > p1) {
        const n = A.slice();
        [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
        const next = join(n);
        if (hop(cur, next)) {
          go(next, `final swap ${i}`);
          swapped = true;
          break;
        }
      }
      used.set(k0, u0 + 1);
    }
    if (!swapped) {
      if (hop(cur, target)) go(target, 'final hop');
      break;
    }
  }
}
console.log('DONE', fp(cur) === fp(target), 'mids', path.length - 1);
