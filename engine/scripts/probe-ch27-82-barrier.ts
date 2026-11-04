/**
 * Probe barriers: Pc↔IsCpo at 115-stuck; nPc↔IsCpo at 111; Rcpo-null.
 */
import { just, hypFor, fingerprint as fp, ensure, stepsFor } from './ch27-lab';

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
  const t = s.slice(start).trim();
  if (t) items.push(t);
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');

const thm = 82;
const hyp = hypFor(thm, 0);
const steps = stepsFor(thm, 'then').map(fp);

function tryE(label: string, a: string, b: string) {
  const h = just(thm, a, b, hyp);
  console.log(label, h ?? 'FAIL');
  return h;
}

// Rebuild 115 stuck state
function to115stuck(): string {
  let cur = steps[115]!;
  const A = split(cur);
  const is1 = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const n1 = A.slice();
  n1.splice(is1 + 1, 0, 'r_10 \\Pu');
  cur = fp(join(n1));
  const A2 = split(cur);
  const is2 = A2.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_20)'));
  const n2 = A2.slice();
  n2.splice(is2 + 1, 0, 'r_20 \\Pu');
  cur = fp(join(n2));
  // greedy until stuck toward 116
  const target = steps[116]!;
  for (let g = 0; g < 100; g++) {
    const parts = split(cur);
    const B = split(target);
    const pos = new Map<string, number[]>();
    B.forEach((x, i) => {
      const k = kk(x);
      if (!pos.has(k)) pos.set(k, []);
      pos.get(k)!.push(i);
    });
    const used = new Map<string, number>();
    let swapped = false;
    for (let i = 0; i + 1 < parts.length; i++) {
      const k0 = kk(parts[i]!),
        k1 = kk(parts[i + 1]!);
      const u0 = used.get(k0) || 0;
      const p0 = pos.get(k0)?.[u0];
      const p1 = pos.get(k1)?.[used.get(k1) || 0];
      used.set(k0, u0 + 1);
      if (p0 == null || p1 == null || p0 <= p1) continue;
      const n = parts.slice();
      [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
      if (!just(thm, cur, join(n), hyp)) continue;
      cur = fp(join(n));
      swapped = true;
      break;
    }
    if (!swapped) break;
  }
  return cur;
}

console.log('=== 115-stuck: adjacent swaps around IsCpo ===');
{
  const cur = to115stuck();
  console.log(split(cur).map(kk).join(' | '));
  const A = split(cur);
  const idx = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  for (let i = idx - 2; i <= idx; i++) {
    if (i < 0 || i + 1 >= A.length) continue;
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    tryE(`swap ${kk(A[i]!)}↔${kk(A[i + 1]!)}`, cur, join(n));
  }
  // null Rcpo(i_1) via rcpo-52: IsCpo|Rcpo → ∼|IsCpo  (need them adjacent)
  // First park IsCpo next to Rcpo
  {
    const n = A.slice();
    n[n.findIndex((x) => kk(x) === kk('Rcpo(i_1;r_10)'))] = '\\sim';
    tryE('null Rcpo(i_1)→∼ direct', cur, join(n));
  }
  // After null, can we swap Pc↔Is?
  {
    let c = cur;
    const n = A.slice();
    const ri = n.findIndex((x) => kk(x) === kk('Rcpo(i_1;r_10)'));
    n[ri] = '\\sim';
    if (just(thm, cur, join(n), hyp)) {
      c = fp(join(n));
      const B = split(c);
      const is = B.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
      const n2 = B.slice();
      [n2[is - 1], n2[is]] = [n2[is]!, n2[is - 1]!];
      tryE('after null: Pc↔Is', c, join(n2));
    }
  }
  // Pattern 4: swap IsCpo past Rcpo first (bubble Is right to Rcpo)
  {
    let c = cur;
    for (let g = 0; g < 20; g++) {
      const p = split(c);
      const is = p.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
      const rc = p.findIndex((x) => kk(x) === kk('Rcpo(i_1;r_10)'));
      if (is === rc - 1) {
        console.log('Is|Rcpo parked');
        // rcpo-52: Is|Rcpo → ∼|Is
        const n = p.slice();
        n.splice(is, 2, '\\sim', p[is]!);
        tryE('rcpo52 null', c, join(n));
        break;
      }
      if (is < rc) {
        const n = p.slice();
        [n[is], n[is + 1]] = [n[is + 1]!, n[is]!];
        if (!just(thm, c, join(n), hyp)) {
          console.log('cannot bubble Is→ past', kk(p[is + 1]!));
          break;
        }
        c = fp(join(n));
      } else break;
    }
  }
}

console.log('\n=== 111: move nPc right past Is / null Rcpo ===');
{
  let cur = steps[111]!;
  // bubble Is left to barrier
  for (let g = 0; g < 10; g++) {
    const p = split(cur);
    const is = p.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    const n = p.slice();
    [n[is - 1], n[is]] = [n[is]!, n[is - 1]!];
    if (!just(thm, cur, join(n), hyp)) break;
    cur = fp(join(n));
  }
  console.log('at barrier', split(cur).map(kk).join(' | '));
  const A = split(cur);
  const is = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  // Try move each formula left of Is to the right of Is (swap Is left = move blocker right)
  // Already stuck on r_10 nPc. Try null Rcpo first.
  {
    const n = A.slice();
    n[n.findIndex((x) => kk(x) === kk('Rcpo(i_1;r_10)'))] = '\\sim';
    if (tryE('null Rcpo i1', cur, join(n))) {
      const c = fp(join(n));
      const B = split(c);
      const j = B.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
      const n2 = B.slice();
      [n2[j - 1], n2[j]] = [n2[j]!, n2[j - 1]!];
      tryE('after null Is←nPc', c, join(n2));
    }
  }
  // Move blockers (nPcs) RIGHT past Is instead
  {
    // from: r_10 nPc | Cpo | On | i_1 nPc | r_10 nPc | Is  — bubble the rightmost nPc? 
    // Actually bubble Is is moving blocker right. Stuck means that swap fails.
    // Try: unfold IsCpo → replace with something movable
    const n = A.slice();
    // IsCpo → Cpo, rOn, IsCpo via... can't duplicate
    // Try rcpo-8: need Is|Cpo|On. Move Cpo(r_20)|r_20 On which are after Is
    console.log('after Is:', A.slice(is, is + 5).map(kk));
  }
  // Form Is|Cpo(r_10)|r_10 On by moving Cpo and On from left around the nPcs — 
  // OR delete the gap by moving nPcs right using other rules
  // Try swap r_10 nPc (at is-1) with things further right past Is in one hop via derived?
  {
    // Move i_2 nPc (after Ons) left past Ons to just after Is, then swap with Is
    let c = cur;
    for (let g = 0; g < 10; g++) {
      const p = split(c);
      const npc = p.findIndex((x) => kk(x) === kk('i_2 \\nPc r_10'));
      const isi = p.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
      if (npc === isi + 1) break;
      if (npc <= isi) break;
      const n = p.slice();
      [n[npc - 1], n[npc]] = [n[npc]!, n[npc - 1]!];
      if (!just(thm, c, join(n), hyp)) {
        console.log('npc← stuck', kk(p[npc - 1]!));
        break;
      }
      c = fp(join(n));
    }
    console.log('npc next to Is?', (() => {
      const p = split(c);
      return p.findIndex((x) => kk(x) === kk('i_2 \\nPc r_10')) ===
        p.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)')) + 1;
    })());
    // Try Is ↔ i_2 nPc
    {
      const p = split(c);
      const isi = p.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
      const n = p.slice();
      [n[isi], n[isi + 1]] = [n[isi + 1]!, n[isi]!];
      tryE('Is↔i2nPc', c, join(n));
    }
  }

  // Pattern: null BOTH Rcpos, reorder, restore
  {
    let c = steps[111]!;
    for (const rc of ['Rcpo(i_1;r_10)', 'Rcpo(i_2;r_20)']) {
      const p = split(c);
      const j = p.findIndex((x) => kk(x) === kk(rc));
      const n = p.slice();
      n[j] = '\\sim';
      if (!just(thm, c, join(n), hyp)) {
        console.log('cannot null', rc);
        // try park Is|Rcpo then rcpo-52
        continue;
      }
      c = fp(join(n));
      console.log('nulled', rc);
    }
  }
}

console.log('\n=== Can Pne↔Is and Pc↔Is at plain 115? ===');
{
  const cur = steps[115]!;
  const A = split(cur);
  // Order: ... r_1 Pc | r_2 Pc | i_1 Pne | i_2 nPu | r_1 Pne | IsCpo ...
  const is = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  console.log('around Is', A.slice(is - 3, is + 2).map(kk));
  // Bubble Is left past Pne (known ok), then past nPu, then past Pne i, then past Pcs
  let c = cur;
  for (let g = 0; g < 10; g++) {
    const p = split(c);
    const j = p.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    const n = p.slice();
    [n[j - 1], n[j]] = [n[j]!, n[j - 1]!];
    const h = just(thm, c, join(n), hyp);
    console.log(`Is←${kk(p[j - 1]!)}`, h ?? 'FAIL');
    if (!h) break;
    c = fp(join(n));
  }
}
