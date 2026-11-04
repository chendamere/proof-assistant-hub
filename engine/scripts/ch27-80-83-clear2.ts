/**
 * Clear ch27 thms 80–83 with patterns from 27/34:
 * - greedy adjacent improving swaps (rcpo-13, rcpo-4, next-order-21, …)
 * - never rely on one-hop across Rcpo for In/IsCpo/nPu clusters
 * - nsiin-35 after bubbling In past On
 * - Ps add/drop via 196+193
 * - nPc transfer along Ps via rcpo-7 + Ps-sym
 * - IsCpo unfold/fold when adjacent swaps stuck
 */
import fs from 'fs';
import { just, fingerprint as fp, ensure, stepsFor, hypFor, dumpFails, Hyp } from './ch27-lab';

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
function hop(thm: number, a: string, b: string, hyp: Hyp) {
  return just(thm, a, b, hyp) ?? null;
}

function msDiff(A: string[], B: string[]) {
  const ca = new Map<string, number>(),
    cb = new Map<string, number>();
  const ta = new Map<string, string>(),
    tb = new Map<string, string>();
  for (const x of A) {
    ca.set(kk(x), (ca.get(kk(x)) ?? 0) + 1);
    ta.set(kk(x), x);
  }
  for (const x of B) {
    cb.set(kk(x), (cb.get(kk(x)) ?? 0) + 1);
    tb.set(kk(x), x);
  }
  const drop: string[] = [],
    add: string[] = [];
  for (const [k, n] of ca) for (let i = 0; i < n - (cb.get(k) ?? 0); i++) drop.push(ta.get(k)!);
  for (const [k, n] of cb) for (let i = 0; i < n - (ca.get(k) ?? 0); i++) add.push(tb.get(k)!);
  return { drop, add };
}

function score(expr: string, target: string) {
  const X = split(expr).map(kk);
  const Y = split(target).map(kk);
  let s = Math.abs(X.length - Y.length) * 10;
  for (let i = 0; i < Math.max(X.length, Y.length); i++) if (X[i] !== Y[i]) s++;
  return s;
}

function parseIsCpo(tok: string) {
  const m = tok.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
  return m ? { i: m[1]!.trim(), r: m[2]!.trim() } : null;
}

/**
 * Stable multiset bubble: swap adjacent inversion vs target positions
 * (handles duplicate tokens via occurrence indices — ch26 style).
 */
function greedyReorder(thm: number, hyp: Hyp, start: string, target: string, max = 120): string[] | null {
  if (fp(start) === fp(target)) return [];
  if (msDiff(split(start), split(target)).drop.length || msDiff(split(start), split(target)).add.length)
    return null;
  let cur = start;
  const path: string[] = [];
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
      const next = join(n);
      if (!hop(thm, cur, next, hyp)) continue;
      cur = next;
      path.push(fp(cur));
      swapped = true;
      break;
    }
    if (!swapped) {
      if (hop(thm, cur, target, hyp)) {
        path.push(fp(target));
        return path.slice(0, -1);
      }
      return null;
    }
  }
  if (fp(cur) !== fp(target)) return null;
  return path.slice(0, -1);
}

function pathUnfoldReorder(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  const path: string[] = [];
  let cur = L;
  const go = (next: string) => {
    if (!hop(thm, cur, next, hyp)) return false;
    cur = fp(next);
    path.push(cur);
    return true;
  };
  // unfold each IsCpo on both sides
  const unfoldAll = (expr: string) => {
    let A = split(expr);
    for (let i = 0; i < A.length; ) {
      const p = parseIsCpo(A[i]!);
      if (p) {
        A.splice(i, 1, `${p.i} \\nPc ${p.r}`, `${p.r} \\Pu`);
        i += 2;
      } else i++;
    }
    return join(A);
  };
  // unfold one at a time from cur
  while (split(cur).some((x) => parseIsCpo(x))) {
    const A = split(cur);
    const i = A.findIndex((x) => parseIsCpo(x));
    const p = parseIsCpo(A[i]!)!;
    const n = A.slice();
    n.splice(i, 1, `${p.i} \\nPc ${p.r}`, `${p.r} \\Pu`);
    if (!go(join(n))) return null;
  }
  const UR = unfoldAll(R);
  if (fp(cur) !== fp(UR)) {
    if (hop(thm, cur, UR, hyp)) {
      if (!go(UR)) return null;
    } else {
      const mids = greedyReorder(thm, hyp, cur, UR, 150);
      if (!mids) return null;
      for (const m of mids) if (!go(m)) return null;
      if (fp(cur) !== fp(UR) && !go(UR)) return null;
    }
  }
  // fold back to match R's IsCpos
  for (const tok of split(R)) {
    const p = parseIsCpo(tok);
    if (!p) continue;
    let guard = 0;
    while (guard++ < 50) {
      if (split(cur).some((x) => kk(x) === kk(tok))) break;
      const A = split(cur);
      const a = A.map(kk);
      const i1 = a.indexOf(`${kk(p.i)}\\nPc${kk(p.r)}`);
      const i2 = a.indexOf(`${kk(p.r)}\\Pu`);
      if (i1 < 0 || i2 < 0) return null;
      if (Math.abs(i1 - i2) === 1) {
        const lo = Math.min(i1, i2);
        const n = A.slice();
        n.splice(lo, 2, `IsCpo(${p.i};${p.r})`);
        if (!go(join(n))) return null;
        break;
      }
      if (i1 < i2) {
        const n = A.slice();
        [n[i1], n[i1 + 1]] = [n[i1 + 1]!, n[i1]!];
        if (!go(join(n))) return null;
      } else {
        const n = A.slice();
        [n[i1 - 1], n[i1]] = [n[i1]!, n[i1 - 1]!];
        if (!go(join(n))) return null;
      }
    }
  }
  if (fp(cur) !== fp(R)) {
    const mids = greedyReorder(thm, hyp, cur, R, 80);
    if (!mids) {
      if (!hop(thm, cur, R, hyp)) return null;
      go(R);
    } else {
      for (const m of mids) if (!go(m)) return null;
      if (fp(cur) !== fp(R)) go(R);
    }
  }
  return path.slice(0, -1);
}

function pathAddPs(thm: number, hyp: Hyp, L: string, R: string, psTok: string): string[] | null {
  const m = psTok.match(/^(.+?)\\Ps\s+(.+)$/);
  if (!m) return null;
  const i = m[1]!.trim(),
    j = m[2]!.trim();
  const pc = `${i} \\Pc ${j}`,
    ps = `${i} \\Ps ${j}`,
    puI = `${i} \\Pu`,
    puJ = `${j} \\Pu`;
  const path: string[] = [];
  let cur = L;
  const go = (next: string) => {
    if (!hop(thm, cur, next, hyp)) return false;
    cur = fp(next);
    path.push(cur);
    return true;
  };
  // reorder to PuI, PuJ, Pc front-ish via greedy toward a crafted mid
  const craft = () => {
    const rest = split(cur).filter(
      (x) => ![kk(pc), kk(puI), kk(puJ)].includes(kk(x))
    );
    return join([puI, puJ, pc, ...rest]);
  };
  const mid1 = craft();
  if (fp(cur) !== fp(mid1)) {
    if (hop(thm, cur, mid1, hyp)) {
      if (!go(mid1)) return null;
    } else {
      const mids = greedyReorder(thm, hyp, cur, mid1) || pathUnfoldReorder(thm, hyp, cur, mid1);
      if (!mids) return null;
      for (const x of mids) if (!go(x)) return null;
      if (fp(cur) !== fp(mid1) && !go(mid1)) return null;
    }
  }
  // 196rev
  {
    const A = split(cur);
    A[A.findIndex((x) => kk(x) === kk(pc))] = ps;
    if (!go(join(A))) return null;
  }
  // 193 add Pc after Ps
  {
    const A = split(cur);
    const iPs = A.findIndex((x) => kk(x) === kk(ps));
    A.splice(iPs + 1, 0, pc);
    if (!go(join(A))) return null;
  }
  if (fp(cur) !== fp(R)) {
    if (hop(thm, cur, R, hyp)) go(R);
    else {
      const mids = greedyReorder(thm, hyp, cur, R) || pathUnfoldReorder(thm, hyp, cur, R);
      if (!mids) return null;
      for (const x of mids) if (!go(x)) return null;
      if (fp(cur) !== fp(R)) go(R);
    }
  }
  return path.slice(0, -1);
}

function pathDropPs(thm: number, hyp: Hyp, L: string, R: string, psTok: string): string[] | null {
  const m = psTok.match(/^(.+?)\\Ps\s+(.+)$/);
  if (!m) return null;
  const i = m[1]!.trim(),
    j = m[2]!.trim();
  const pc = `${i} \\Pc ${j}`,
    ps = `${i} \\Ps ${j}`,
    puI = `${i} \\Pu`,
    puJ = `${j} \\Pu`;
  const path: string[] = [];
  let cur = L;
  const go = (next: string) => {
    if (!hop(thm, cur, next, hyp)) return false;
    cur = fp(next);
    path.push(cur);
    return true;
  };
  const mid = join([
    puI,
    puJ,
    ps,
    pc,
    ...split(cur).filter((x) => ![kk(pc), kk(ps), kk(puI), kk(puJ)].includes(kk(x))),
  ]);
  if (fp(cur) !== fp(mid)) {
    if (hop(thm, cur, mid, hyp)) {
      if (!go(mid)) return null;
    } else {
      const mids = greedyReorder(thm, hyp, cur, mid) || pathUnfoldReorder(thm, hyp, cur, mid);
      if (!mids) return null;
      for (const x of mids) if (!go(x)) return null;
      if (fp(cur) !== fp(mid) && !go(mid)) return null;
    }
  }
  // drop Pc
  {
    const A = split(cur);
    A.splice(
      A.findIndex((x) => kk(x) === kk(pc)),
      1
    );
    if (!go(join(A))) return null;
  }
  // 196 Ps->Pc
  {
    const A = split(cur);
    A[A.findIndex((x) => kk(x) === kk(ps))] = pc;
    if (!go(join(A))) return null;
  }
  if (fp(cur) !== fp(R)) {
    if (hop(thm, cur, R, hyp)) go(R);
    else {
      const mids = greedyReorder(thm, hyp, cur, R) || pathUnfoldReorder(thm, hyp, cur, R);
      if (!mids) return null;
      for (const x of mids) if (!go(x)) return null;
      if (fp(cur) !== fp(R)) go(R);
    }
  }
  return path.slice(0, -1);
}

/** Transfer a \\nPc along Ps: drop old, rcpo-7, add new, Ps-sym, rcpo-7 back, Ps-sym back */
function pathNpcNpc(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  const { drop, add } = msDiff(split(L), split(R));
  if (drop.length !== 1 || add.length !== 1) return null;
  const d = drop[0]!,
    a = add[0]!;
  const md = d.match(/^(.+?)\\nPc\s+(.+)$/);
  const ma = a.match(/^(.+?)\\nPc\s+(.+)$/);
  if (!md || !ma || kk(md[2]!) !== kk(ma[2]!)) return null;
  const i1 = md[1]!.trim(),
    i2 = ma[1]!.trim(),
    r = md[2]!.trim();
  // need IsCpo(i1;r) and i1 Ps i2
  if (!split(L).some((x) => kk(x) === kk(`IsCpo(${i1};${r})`))) return null;
  if (!split(L).some((x) => kk(x) === kk(`${i1} \\Ps ${i2}`))) return null;

  const path: string[] = [];
  let cur = L;
  const go = (next: string) => {
    if (!hop(thm, cur, next, hyp)) return false;
    cur = fp(next);
    path.push(cur);
    return true;
  };
  // drop i1 nPc
  {
    const A = split(cur);
    A.splice(
      A.findIndex((x) => kk(x) === kk(d)),
      1
    );
    if (!go(join(A))) return null;
  }
  // rcpo-7 IsCpo(i1)->IsCpo(i2)
  {
    const A = split(cur);
    A[A.findIndex((x) => kk(x) === kk(`IsCpo(${i1};${r})`))] = `IsCpo(${i2};${r})`;
    if (!go(join(A))) return null;
  }
  // add i2 nPc
  {
    const A = split(cur);
    const i = A.findIndex((x) => kk(x) === kk(`IsCpo(${i2};${r})`));
    A.splice(i + 1, 0, `${i2} \\nPc ${r}`);
    if (!go(join(A))) return null;
  }
  // Ps sym
  {
    const A = split(cur);
    A[A.findIndex((x) => kk(x) === kk(`${i1} \\Ps ${i2}`))] = `${i2} \\Ps ${i1}`;
    if (!go(join(A))) return null;
  }
  // rcpo-7 back
  {
    const A = split(cur);
    A[A.findIndex((x) => kk(x) === kk(`IsCpo(${i2};${r})`))] = `IsCpo(${i1};${r})`;
    if (!go(join(A))) return null;
  }
  // Ps sym back
  {
    const A = split(cur);
    A[A.findIndex((x) => kk(x) === kk(`${i2} \\Ps ${i1}`))] = `${i1} \\Ps ${i2}`;
    if (!go(join(A))) return null;
  }
  if (fp(cur) !== fp(R)) {
    if (hop(thm, cur, R, hyp)) go(R);
    else {
      const mids = greedyReorder(thm, hyp, cur, R);
      if (!mids) return null;
      for (const x of mids) if (!go(x)) return null;
      if (fp(cur) !== fp(R)) go(R);
    }
  }
  return path.slice(0, -1);
}

function pathNsiin(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  const { drop, add } = msDiff(split(L), split(R));
  const dIn = drop.find((x) => /^\\In\s+\\P[sn]\s+/.test(x));
  const aIn = add.find((x) => /^\\In\s+\\P[sn]\s+/.test(x));
  if (!dIn || !aIn) return null;
  const subj = dIn.replace(/^\\In\s+\\P[sn]\s+/, '').trim();
  const path: string[] = [];
  let cur = L;
  const go = (next: string) => {
    if (!hop(thm, cur, next, hyp)) return false;
    cur = fp(next);
    path.push(cur);
    return true;
  };
  // Ps→Pn: (1) bubble IsCpo left past In Ps, (2) bubble In next to i On, (3) nsiin-35
  const wantPn = /\\Pn/.test(aIn);
  if (wantPn) {
    const onTok = `${subj} \\On`;
    let guard = 0;
    while (guard++ < 60) {
      const A = split(cur);
      const iIn = A.findIndex((x) => /^\\In\s+\\Ps\s+/.test(x) && kk(x).includes(kk(subj)));
      const iOn = A.findIndex((x) => kk(x) === kk(onTok));
      if (iIn < 0 || iOn < 0) return null;
      if (iIn + 1 === iOn) break;
      // First: any IsCpo between In and On — move IsCpo left past In (pattern from 27/34)
      let moved = false;
      for (let j = iIn + 1; j < iOn; j++) {
        if (!/^IsCpo\(/.test(A[j]!)) continue;
        // bubble this IsCpo left to just before In
        let k = j;
        while (k > iIn) {
          const n = split(cur);
          [n[k - 1], n[k]] = [n[k]!, n[k - 1]!];
          if (!go(join(n))) return null;
          k--;
          moved = true;
        }
        break;
      }
      if (moved) continue;
      // Else bubble In right toward On (or On left toward In)
      if (iIn < iOn) {
        const n = A.slice();
        [n[iIn], n[iIn + 1]] = [n[iIn + 1]!, n[iIn]!];
        if (!go(join(n))) {
          // try swap On left instead
          const n2 = A.slice();
          [n2[iOn - 1], n2[iOn]] = [n2[iOn]!, n2[iOn - 1]!];
          if (!go(join(n2))) return null;
        }
      } else {
        const n = A.slice();
        [n[iIn - 1], n[iIn]] = [n[iIn]!, n[iIn - 1]!];
        if (!go(join(n))) return null;
      }
    }
    // nsiin-35: In Ps i, i On → i On, In Pn i
    {
      const A = split(cur);
      const iIn = A.findIndex((x) => /^\\In\s+\\Ps\s+/.test(x) && kk(x).includes(kk(subj)));
      const iOn = A.findIndex((x) => kk(x) === kk(onTok));
      if (iIn < 0 || iOn !== iIn + 1) return null;
      const n = A.slice();
      n.splice(iIn, 2, `${subj} \\On`, `\\In \\Pn ${subj}`);
      if (!go(join(n))) return null;
    }
  } else {
    // generic In replace
    const A = split(cur);
    const idx = A.findIndex((x) => /^\\In\s+\\P[sn]\s+/.test(x) && kk(x).includes(kk(subj)));
    if (idx < 0) return null;
    A[idx] = aIn;
    if (!go(join(A))) return null;
  }
  if (fp(cur) !== fp(R)) {
    if (hop(thm, cur, R, hyp)) go(R);
    else {
      const mids = greedyReorder(thm, hyp, cur, R) || pathUnfoldReorder(thm, hyp, cur, R);
      if (!mids) return null;
      for (const x of mids) if (!go(x)) return null;
      if (fp(cur) !== fp(R)) go(R);
    }
  }
  return path.slice(0, -1);
}

/** Drop a duplicate token: bubble two copies adjacent, then undup (e.g. nPu via null-comparison-57). */
function pathUndupDrop(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  const { drop, add } = msDiff(split(L), split(R));
  if (add.length !== 0 || drop.length !== 1) return null;
  const tok = drop[0]!;
  const k = kk(tok);
  if ((split(L).filter((x) => kk(x) === k).length || 0) < 2) return null;

  const path: string[] = [];
  let cur = L;
  const go = (next: string) => {
    if (!hop(thm, cur, next, hyp)) return false;
    cur = fp(next);
    path.push(cur);
    return true;
  };
  let guard = 0;
  while (guard++ < 40) {
    const A = split(cur);
    const idxs = A.map((x, i) => (kk(x) === k ? i : -1)).filter((i) => i >= 0);
    if (idxs.length < 2) break;
    if (idxs[1] === idxs[0]! + 1) {
      const n = A.slice();
      n.splice(idxs[1]!, 1);
      if (!go(join(n))) return null;
      break;
    }
    // move second left toward first
    const j = idxs[1]!;
    const n = A.slice();
    [n[j - 1], n[j]] = [n[j]!, n[j - 1]!];
    if (!go(join(n))) {
      // try move first right
      const i0 = idxs[0]!;
      const n2 = A.slice();
      [n2[i0], n2[i0 + 1]] = [n2[i0 + 1]!, n2[i0]!];
      if (!go(join(n2))) return null;
    }
  }
  if (fp(cur) !== fp(R)) {
    if (hop(thm, cur, R, hyp)) go(R);
    else {
      const mids = greedyReorder(thm, hyp, cur, R) || pathUnfoldReorder(thm, hyp, cur, R);
      if (!mids) return null;
      for (const x of mids) if (!go(x)) return null;
      if (fp(cur) !== fp(R)) go(R);
    }
  }
  if (fp(cur) !== fp(R)) return null;
  return path.filter((p) => fp(p) !== fp(R));
}

function pathOneAtom(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  const { drop, add } = msDiff(split(L), split(R));
  if (drop.length === 0 && add.length === 1) {
    const tok = add[0]!;
    const A = split(L);
    for (let pos = 0; pos <= A.length; pos++) {
      const n = A.slice();
      n.splice(pos, 0, tok);
      if (!hop(thm, L, join(n), hyp)) continue;
      if (fp(join(n)) === fp(R)) return [fp(join(n))].slice(0, -1); // direct mid none — shouldn't
      const rest =
        greedyReorder(thm, hyp, join(n), R) || pathUnfoldReorder(thm, hyp, join(n), R) || [];
      if (fp(join(n)) === fp(R) || rest !== null) {
        const path = [fp(join(n))];
        let cur = join(n);
        for (const m of rest || []) {
          path.push(m);
          cur = m;
        }
        if (fp(cur) !== fp(R) && hop(thm, cur, R, hyp)) path.push(fp(R));
        if (fp(path[path.length - 1]!) === fp(R) || fp(cur) === fp(R))
          return path.filter((p) => fp(p) !== fp(R));
      }
    }
  }
  if (add.length === 0 && drop.length === 1) {
    const A = split(L);
    const idx = A.findIndex((x) => kk(x) === kk(drop[0]!));
    if (idx >= 0) {
      const n = A.slice();
      n.splice(idx, 1);
      if (hop(thm, L, join(n), hyp)) {
        const path = [fp(join(n))];
        if (fp(join(n)) === fp(R)) return [];
        const rest = greedyReorder(thm, hyp, join(n), R) || pathUnfoldReorder(thm, hyp, join(n), R);
        if (!rest && !hop(thm, join(n), R, hyp)) return null;
        for (const m of rest || []) path.push(m);
        if (fp(path[path.length - 1]!) !== fp(R) && hop(thm, path[path.length - 1]!, R, hyp))
          path.push(fp(R));
        return path.filter((p) => fp(p) !== fp(R));
      }
    }
  }
  return null;
}

/** Drop i nPc beside IsCpo(i;r): order IsCpo before nPc, else unfold/undup/fold. */
function pathDropNpcBesideIsCpo(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  const A = split(L);
  const B = split(R);
  const ca = new Map<string, number>(),
    cb = new Map<string, number>();
  A.forEach((x) => ca.set(kk(x), (ca.get(kk(x)) ?? 0) + 1));
  B.forEach((x) => cb.set(kk(x), (cb.get(kk(x)) ?? 0) + 1));
  const dropped = [...ca.entries()].filter(([k, n]) => n > (cb.get(k) ?? 0) && /\\nPc/.test(k));
  const added = [...cb.entries()].filter(([k, n]) => n > (ca.get(k) ?? 0));
  if (dropped.length !== 1 || added.length !== 0) return null;
  const npcK = dropped[0]![0];
  const npcTok = A.find((x) => kk(x) === npcK)!;
  const m = npcTok.match(/^(.+?)\\nPc\s+(.+)$/);
  if (!m) return null;
  const i = m[1]!.trim(),
    r = m[2]!.trim();
  const isK = kk(`IsCpo(${i};${r})`);
  if (!A.some((x) => kk(x) === isK)) return null;

  const path: string[] = [];
  let cur = L;
  const go = (next: string) => {
    if (!hop(thm, cur, next, hyp)) return false;
    cur = fp(next);
    path.push(cur);
    return true;
  };

  {
    let guard = 0;
    while (guard++ < 20) {
      const Y = split(cur);
      const a = Y.findIndex((x) => kk(x) === isK);
      const b = Y.findIndex((x) => kk(x) === npcK);
      if (a < 0 || b < 0 || a < b) break;
      const n = Y.slice();
      [n[a - 1], n[a]] = [n[a]!, n[a - 1]!];
      if (!go(join(n))) break;
    }
  }
  {
    const X = split(cur);
    const iNpc = X.findIndex((x) => kk(x) === npcK);
    const iIs = X.findIndex((x) => kk(x) === isK);
    if (iIs >= 0 && iNpc >= 0 && iIs < iNpc) {
      const n = X.slice();
      n.splice(iNpc, 1);
      if (go(join(n))) {
        if (fp(cur) !== fp(R) && hop(thm, cur, R, hyp)) go(R);
        if (fp(cur) === fp(R)) return path.filter((p) => fp(p) !== fp(R));
      }
    }
  }

  cur = L;
  path.length = 0;
  {
    const X = split(cur);
    const iIs = X.findIndex((x) => kk(x) === isK);
    const n = X.slice();
    n.splice(iIs, 1, `${i} \\nPc ${r}`, `${r} \\Pu`);
    if (!go(join(n))) return null;
  }
  {
    let guard = 0;
    while (guard++ < 30) {
      const Y = split(cur);
      const ix = Y.map((x, idx) => (kk(x) === npcK ? idx : -1)).filter((x) => x >= 0);
      if (ix.length >= 2 && ix[1] === ix[0]! + 1) {
        const n = Y.slice();
        n.splice(ix[1]!, 1);
        if (!go(join(n))) return null;
        break;
      }
      if (ix.length < 2) return null;
      const n = Y.slice();
      const j = ix[1]!;
      [n[j - 1], n[j]] = [n[j]!, n[j - 1]!];
      if (!go(join(n))) return null;
    }
  }
  {
    let guard = 0;
    while (guard++ < 30) {
      const Y = split(cur);
      const a = Y.map(kk);
      const i1 = a.indexOf(npcK);
      const i2 = a.indexOf(kk(`${r} \\Pu`));
      if (i1 < 0 || i2 < 0) return null;
      if (Math.abs(i1 - i2) === 1) {
        const lo = Math.min(i1, i2);
        const n = Y.slice();
        n.splice(lo, 2, `IsCpo(${i};${r})`);
        if (!go(join(n))) return null;
        break;
      }
      if (i1 < i2) {
        const n = Y.slice();
        [n[i1], n[i1 + 1]] = [n[i1 + 1]!, n[i1]!];
        if (!go(join(n))) return null;
      } else {
        const n = Y.slice();
        [n[i1 - 1], n[i1]] = [n[i1]!, n[i1 - 1]!];
        if (!go(join(n))) return null;
      }
    }
  }
  if (fp(cur) !== fp(R)) {
    if (hop(thm, cur, R, hyp)) go(R);
    else {
      const mids = greedyReorder(thm, hyp, cur, R) || pathUnfoldReorder(thm, hyp, cur, R);
      if (!mids) return null;
      for (const x of mids) if (!go(x)) return null;
      if (fp(cur) !== fp(R)) go(R);
    }
  }
  if (fp(cur) !== fp(R)) return null;
  return path.filter((p) => fp(p) !== fp(R));
}

function findMids(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  if (hop(thm, L, R, hyp)) return [];
  const { drop, add } = msDiff(split(L), split(R));
  const isReorder = drop.length === 0 && add.length === 0;

  // Special patterns first (cheap)
  const addPs = add.find((x) => /\\Ps\s+/.test(x) && !/nPs/.test(x));
  if (addPs && split(L).some((x) => kk(x) === kk(addPs).replace('\\Ps', '\\Pc'))) {
    const p = pathAddPs(thm, hyp, L, R, addPs);
    if (p) return p;
  }
  const dropPs = drop.find((x) => /\\Ps\s+/.test(x) && !/nPs/.test(x));
  if (dropPs && split(L).some((x) => kk(x) === kk(dropPs).replace('\\Ps', '\\Pc'))) {
    const p = pathDropPs(thm, hyp, L, R, dropPs);
    if (p) return p;
  }
  const dropNpc = pathDropNpcBesideIsCpo(thm, hyp, L, R);
  if (dropNpc) return dropNpc;
  const undup = pathUndupDrop(thm, hyp, L, R);
  if (undup) return undup;
  const npc = pathNpcNpc(thm, hyp, L, R);
  if (npc) return npc;
  if (drop.some((x) => /^\\In/.test(x)) && add.some((x) => /^\\In/.test(x))) {
    const p = pathNsiin(thm, hyp, L, R);
    if (p) return p;
  }

  if (isReorder) {
    const g = greedyReorder(thm, hyp, L, R);
    if (g) return g;
    // IsCpo unfold only for pure reorders (can be slow — keep short)
    const u = pathUnfoldReorder(thm, hyp, L, R);
    if (u) return u;
  }

  const one = pathOneAtom(thm, hyp, L, R);
  if (one) return one;

  // Last resort: try unfold even with atom diffs (sometimes drop after unfold)
  if (!isReorder && (drop.length + add.length <= 2)) {
    const u = pathUnfoldReorder(thm, hyp, L, R);
    if (u) return u;
  }

  return null;
}

const TEX_PATH = 'src/data/theorems/Recursive_Function_Rcpo.tex';
const BACKUP_PATH = 'engine/scripts/ch27-80-83-backup.json';

function fmtBody(s: string) {
  return fp(s).replace(/^,/, '').replace(/,$/, '');
}

/** Durable backup + TeX sync so sibling re-extract cannot wipe mid-paths. */
function syncInductionToTex(
  thm: number,
  proofIdx: number,
  part: 'base' | 'then',
  steps: string[]
) {
  const snips: Record<string, RegExp> = {
    '81:0': /\\\[, IsCpo\(r_1;r\), r_1 \\Pc r_\{10\},[\s\S]*?induction\s*\\;\s*proof:/,
    '81:1': /Rcpo\(i;r\), Rcpo\(r_1;r\), r_1 \\Os, &Tm\(r_\{10\}\), \\Rq[\s\S]*?induction\s*\\;\s*proof:/,
    '82:0': /i_1 \\Pne i_2, r_1 \\Pne r_2, Rcpo\(i_1;r_\{10\}\),[\s\S]*?induction\s*\\;\s*proof:/,
    '84:0':
      /Rcpo\(k_1;r_\{10\}\),Rcpo\(i;r_\{10\}\), Rcpo\(k_2;r_\{20\}\),Rcpo\(j;r_\{20\}\),[\s\S]*?induction\s*\\;\s*proof:/,
  };
  const key = `${thm}:${proofIdx}`;
  const re = snips[key];
  if (!re) {
    console.log(`  (no TeX snip for ${key})`);
    return;
  }
  let tex = fs.readFileSync(TEX_PATH, 'utf8');
  const m = tex.match(re);
  if (!m || m.index == null) {
    console.log(`  (TeX anchor miss ${key})`);
    return;
  }
  const indStart = m.index + m[0].length;
  const mathBegin = tex.indexOf('\\begin{math}', indStart);
  const mathEnd = tex.indexOf('\\end{math}', mathBegin);
  if (mathBegin < 0 || mathEnd < 0) return;
  let body = tex.slice(mathBegin + '\\begin{math}'.length, mathEnd);
  const p1 = body.search(/premise\s*(?:\\;)?\s*1\s*:/);
  const p2 = body.search(/premise\s*(?:\\;)?\s*2\s*:/);
  const concl = body.search(/conclusion\s*:/);
  if (p1 < 0 || p2 < 0 || concl < 0) return;

  const rqLines = (arr: string[], firstBare: boolean) =>
    arr
      .map((s, i) => {
        const b = fmtBody(s);
        if (i === 0 && firstBare) return `,${b},\\\\`;
        return `\\Rq,${b},\\\\`;
      })
      .join('\n');

  if (part === 'base') {
    const afterP1 = body.indexOf('\n', p1) + 1;
    const newBase = rqLines(steps, true);
    body = body.slice(0, afterP1) + newBase + '\n' + body.slice(p2);
  } else {
    // Keep hyp header through first \Ri, replace remaining then steps
    const afterP2 = body.indexOf('\n', p2) + 1;
    const hypRegion = body.slice(afterP2, concl);
    const ri = hypRegion.search(/\\Ri\b/);
    if (ri < 0) return;
    const riLineEnd = hypRegion.indexOf('\n', ri);
    const hypHeader = hypRegion.slice(0, riLineEnd >= 0 ? riLineEnd + 1 : ri + 3);
    const newThen = rqLines(steps, false);
    body =
      body.slice(0, afterP2) + hypHeader + '\n' + newThen + '\n' + body.slice(concl);
  }
  tex = tex.slice(0, mathBegin + '\\begin{math}'.length) + body + tex.slice(mathEnd);
  fs.writeFileSync(TEX_PATH, tex);
  console.log(`  synced TeX ${key} ${part} n=${steps.length}`);
}

function writeSteps(thm: number, part: 'base' | 'then' | 'flat', proofIdx: number, steps: string[]) {
  if (part === 'flat') {
    const table = JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8'));
    const tk = Object.keys(table).find((k) => k.startsWith(`Recursive_Function_Rcpo::${thm}::`))!;
    table[tk] = steps;
    fs.writeFileSync('proof-steps-table.json', JSON.stringify(table, null, 2));
  } else {
    const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
    const key = Object.keys(ind.proofs).find((k: string) =>
      k.startsWith(`Recursive_Function_Rcpo::${thm}::`)
    )!;
    ind.proofs[key][proofIdx][part] = steps;
    fs.writeFileSync('public/induction-display.json', JSON.stringify(ind, null, 2));
    try {
      syncInductionToTex(thm, proofIdx, part, steps);
    } catch (e) {
      console.log('  TeX sync err', (e as Error).message);
    }
  }
  // sidecar backup (survives extract wipes of JSON)
  let bak: Record<string, string[]> = {};
  try {
    bak = JSON.parse(fs.readFileSync(BACKUP_PATH, 'utf8'));
  } catch {
    bak = {};
  }
  bak[`${thm}:${part}:${proofIdx}`] = steps;
  fs.writeFileSync(BACKUP_PATH, JSON.stringify(bak, null, 2));
}

function clearPart(thm: number, part: 'base' | 'then' | 'flat', proofIdx: number) {
  const hyp = part === 'then' ? hypFor(thm, proofIdx) : null;
  let steps =
    part === 'flat' ? stepsFor(thm, 'flat').map(fp) : stepsFor(thm, part, proofIdx).map(fp);
  const brief: string[] = [];
  for (let pass = 0; pass < 100; pass++) {
    const fails: number[] = [];
    for (let i = 0; i + 1 < steps.length; i++) {
      if (!hop(thm, steps[i]!, steps[i + 1]!, hyp)) fails.push(i);
    }
    if (!fails.length) {
      writeSteps(thm, part, proofIdx, steps);
      return { ok: true as const, brief, remaining: [] as number[] };
    }
    let progressed = false;
    for (const i of [...fails].sort((a, b) => b - a)) {
      process.stdout.write(`  try ${part}${proofIdx}:${i}... `);
      const mids = findMids(thm, hyp, steps[i]!, steps[i + 1]!);
      if (!mids) {
        console.log('BLOCKED');
        brief.push(`${part}${proofIdx}:${i}?`);
        continue;
      }
      console.log(`+${mids.length}`);
      brief.push(`${part}${proofIdx}:${i}+${mids.length}`);
      steps.splice(i + 1, 0, ...mids.map(fp));
      progressed = true;
      break;
    }
    if (!progressed) {
      writeSteps(thm, part, proofIdx, steps);
      return { ok: false as const, brief, remaining: fails };
    }
  }
  writeSteps(thm, part, proofIdx, steps);
  return { ok: false as const, brief, remaining: [-1] };
}

// 81 basep0 already OK in JSON; continue rest (user 80–83 ≡ 81–84)
const jobs: Array<{ thm: number; part: 'base' | 'then' | 'flat'; idx: number }> = [
  { thm: 81, part: 'then', idx: 0 },
  { thm: 81, part: 'base', idx: 1 },
  { thm: 81, part: 'then', idx: 1 },
  { thm: 82, part: 'base', idx: 0 },
  { thm: 82, part: 'then', idx: 0 },
  { thm: 83, part: 'flat', idx: 0 },
  { thm: 84, part: 'base', idx: 0 },
  { thm: 84, part: 'then', idx: 0 },
];

const summary: string[] = [];
for (const j of jobs) {
  console.log(`\n######## ${j.thm} ${j.part} p${j.idx} ########`);
  const r = clearPart(j.thm, j.part, j.idx);
  const n =
    j.part === 'flat'
      ? dumpFails(j.thm, 'flat')
      : dumpFails(j.thm, j.part, j.idx);
  summary.push(
    `${j.thm} ${j.part}p${j.idx}: ${r.ok ? 'OK' : 'FAIL rem=' + r.remaining.join(',')} dump=${n}`
  );
  console.log(summary[summary.length - 1]);
}
console.log('\n=== SUMMARY ===');
for (const s of summary) console.log(s);
