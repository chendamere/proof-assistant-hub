/**
 * Clear remaining thm82 then fails; sync TeX; re-extract; dumpFails.
 */
import fs from 'fs';
import { just, hypFor, fingerprint as fp, ensure, dumpFails, Hyp } from './ch27-lab';
import { execSync } from 'child_process';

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
function parseIsCpo(tok: string) {
  const m = tok.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
  return m ? { i: m[1]!.trim(), r: m[2]!.trim() } : null;
}
function parseRcpo(tok: string) {
  const m = tok.match(/^Rcpo\(([^;]+);([^)]+)\)$/);
  return m ? { i: m[1]!.trim(), r: m[2]!.trim() } : null;
}

function greedyReorder(thm: number, hyp: Hyp, start: string, target: string, max = 250): string[] | null {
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
    // Prefer rcpo-8 style 3-token hop: IsCpo, Cpo, rOn -> Cpo, rOn, IsCpo
    for (let i = 0; i + 2 < A.length; i++) {
      const p = parseIsCpo(A[i]!);
      if (!p) continue;
      if (kk(A[i + 1]!) !== kk(`Cpo(${p.r})`) && kk(A[i + 1]!) !== kk(`Cpo( ${p.r})`)) continue;
      if (kk(A[i + 2]!) !== kk(`${p.r} \\On`)) continue;
      // check if this hop improves vs target
      const n = A.slice();
      n.splice(i, 3, A[i + 1]!, A[i + 2]!, A[i]!);
      const next = join(n);
      if (!hop(thm, cur, next, hyp)) continue;
      // only if IsCpo wants to move right
      const u = used.get(kk(A[i]!)) ?? 0;
      const want = pos.get(kk(A[i]!))?.[u];
      if (want != null && want > i) {
        cur = next;
        path.push(fp(cur));
        swapped = true;
        break;
      }
    }
    if (swapped) continue;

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
  return fp(cur) === fp(target) ? path.slice(0, -1) : null;
}

function pathUnfoldIsCpoMove(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  if (msDiff(split(L), split(R)).drop.length) return null;
  // Find IsCpo that needs to move right past another IsCpo
  const A0 = split(L);
  const B0 = split(R);
  const movers: string[] = [];
  for (const tok of A0) {
    const p = parseIsCpo(tok);
    if (!p) continue;
    const iL = A0.findIndex((x) => kk(x) === kk(tok));
    const iR = B0.findIndex((x) => kk(x) === kk(tok));
    if (iR > iL + 1) movers.push(tok);
  }
  if (!movers.length) return null;

  const path: string[] = [];
  let cur = L;
  const go = (next: string) => {
    if (!hop(thm, cur, next, hyp)) return false;
    cur = fp(next);
    path.push(cur);
    return true;
  };

  for (const isTok of movers) {
    const p = parseIsCpo(isTok)!;
    // unfold
    {
      const A = split(cur);
      const i = A.findIndex((x) => kk(x) === kk(isTok));
      if (i < 0) return null;
      const n = A.slice();
      n.splice(i, 1, `${p.i} \\nPc ${p.r}`, `${p.r} \\Pu`);
      if (!go(join(n))) return null;
    }
    // If IsCpo(other) is right after Pu, bubble it left past Pu and nPc
    {
      let guard = 0;
      while (guard++ < 5) {
        const A = split(cur);
        const iPu = A.findIndex((x) => kk(x) === kk(`${p.r} \\Pu`));
        if (iPu >= 0 && parseIsCpo(A[iPu + 1] ?? '')) {
          const n = A.slice();
          [n[iPu], n[iPu + 1]] = [n[iPu + 1]!, n[iPu]!];
          if (!go(join(n))) break;
          continue;
        }
        const iNpc = A.findIndex((x) => kk(x) === kk(`${p.i} \\nPc ${p.r}`));
        if (iNpc >= 0 && parseIsCpo(A[iNpc + 1] ?? '')) {
          const n = A.slice();
          [n[iNpc], n[iNpc + 1]] = [n[iNpc + 1]!, n[iNpc]!];
          if (!go(join(n))) break;
          continue;
        }
        break;
      }
    }
    // Bubble Pu right toward target IsCpo position (before Cpo(p.r) if present, or before Rcpo)
    {
      const targetIdx = () => {
        const B = split(R);
        return B.findIndex((x) => kk(x) === kk(isTok));
      };
      let guard = 0;
      while (guard++ < 40) {
        const A = split(cur);
        const iPu = A.findIndex((x) => kk(x) === kk(`${p.r} \\Pu`));
        if (iPu < 0) return null;
        // stop before Cpo(p.r) or when past enough
        const next = A[iPu + 1];
        if (!next) break;
        if (kk(next) === kk(`Cpo(${p.r})`) || kk(next) === kk(`Cpo( ${p.r})`)) break;
        if (/^Rcpo/.test(next)) break;
        // don't overshoot target
        if (iPu >= targetIdx()) break;
        const n = A.slice();
        [n[iPu], n[iPu + 1]] = [n[iPu + 1]!, n[iPu]!];
        if (!go(join(n))) break;
      }
    }
    // Bubble nPc next to Pu
    {
      let guard = 0;
      while (guard++ < 40) {
        const A = split(cur);
        const iNpc = A.findIndex((x) => kk(x) === kk(`${p.i} \\nPc ${p.r}`));
        const iPu = A.findIndex((x) => kk(x) === kk(`${p.r} \\Pu`));
        if (iNpc < 0 || iPu < 0) return null;
        if (Math.abs(iNpc - iPu) === 1) break;
        if (iNpc < iPu) {
          const n = A.slice();
          [n[iNpc], n[iNpc + 1]] = [n[iNpc + 1]!, n[iNpc]!];
          if (!go(join(n))) return null;
        } else {
          const n = A.slice();
          [n[iNpc - 1], n[iNpc]] = [n[iNpc]!, n[iNpc - 1]!];
          if (!go(join(n))) return null;
        }
      }
    }
    // fold
    {
      const A = split(cur);
      const iNpc = A.findIndex((x) => kk(x) === kk(`${p.i} \\nPc ${p.r}`));
      const iPu = A.findIndex((x) => kk(x) === kk(`${p.r} \\Pu`));
      if (Math.abs(iNpc - iPu) !== 1) return null;
      const lo = Math.min(iNpc, iPu);
      const n = A.slice();
      n.splice(lo, 2, `IsCpo(${p.i};${p.r})`);
      if (!go(join(n))) return null;
    }
  }

  if (fp(cur) !== fp(R)) {
    const m = greedyReorder(thm, hyp, cur, R, 200);
    if (!m) return null;
    for (const x of m) {
      if (!go(x)) return null;
    }
    if (fp(cur) !== fp(R) && !go(R)) return null;
  }
  return path.filter((p) => fp(p) !== fp(R));
}

/** Add r Pu via rcpo-3 reverse near IsCpo, or via unfold machinery. */
function pathAddPu(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  const { drop, add } = msDiff(split(L), split(R));
  if (drop.length || !add.every((a) => /\\Pu$/.test(kk(a)) || /\\Pu/.test(a))) return null;
  // add are like r_10 Pu, r_20 Pu
  const path: string[] = [];
  let cur = L;
  const go = (next: string) => {
    if (!hop(thm, cur, next, hyp)) return false;
    cur = fp(next);
    path.push(cur);
    return true;
  };

  // Strategy: for each r Pu to add, find IsCpo(?;r) and apply rcpo-3 reverse:
  // ∼, r Pu <- IsCpo  ... wait rcpo-3 is IsCpo -> ∼, r Pu (destroys IsCpo).
  // Or: duplicate via other rules.

  // Looking at fail 87: adds r_10 Pu, r_20 Pu while keeping IsCpo and Cpo.
  // Maybe from Rcpo unfold? No.
  // Maybe: temporarily use rcpo-26: IsCpo, Rcpo -> ∼, i Pu, r Pu then restore?

  // Try: for each Pu(r), if Cpo(r) present, maybe add via some Cpo rule
  for (const a of add) {
    const m = a.match(/^(.+?)\\Pu/);
    if (!m) return null;
    const r = m[1]!.trim();
    // Try insert at each position
    const A = split(cur);
    let done = false;
    for (let i = 0; i <= A.length; i++) {
      const n = A.slice();
      n.splice(i, 0, `${r} \\Pu`);
      if (hop(thm, cur, join(n), hyp)) {
        go(join(n));
        done = true;
        break;
      }
    }
    if (!done) {
      // Try via IsCpo(i;r), Rcpo(i;r) -> ~, i Pu, r Pu (rcpo-26), then restore IsCpo+Rcpo somehow
      // Too destructive. Try pattern 6 reverse differently.

      // Bubble IsCpo next to matching things first then retry insert
      return null;
    }
  }
  if (fp(cur) !== fp(R)) {
    const m = greedyReorder(thm, hyp, cur, R, 200);
    if (!m) return null;
    for (const x of m) if (!go(x)) return null;
    if (fp(cur) !== fp(R) && !go(R)) return null;
  }
  return path.filter((p) => fp(p) !== fp(R));
}

/** Drop r Pu: bubble IsCpo next to r Pu before Rcpo, then rcpo-3. */
function pathDropPu(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  const { drop, add } = msDiff(split(L), split(R));
  if (add.length || !drop.every((d) => /\\Pu/.test(d) && !/\\nPu/.test(d))) return null;
  const path: string[] = [];
  let cur = L;
  const go = (next: string) => {
    if (!hop(thm, cur, next, hyp)) return false;
    cur = fp(next);
    path.push(cur);
    return true;
  };

  for (const d of drop) {
    const m = d.match(/^(.+?)\\Pu/);
    if (!m) return null;
    const r = m[1]!.trim();
    // Find IsCpo(?;r)
    const A0 = split(cur);
    const isTok = A0.find((x) => {
      const p = parseIsCpo(x);
      return p && kk(p.r) === kk(r);
    });
    if (!isTok) {
      // try direct drop
      const i = A0.findIndex((x) => kk(x) === kk(d));
      if (i < 0) return null;
      const n = A0.slice();
      n.splice(i, 1);
      if (!go(join(n))) return null;
      continue;
    }
    // Bubble IsCpo next to r Pu
    {
      let guard = 0;
      while (guard++ < 50) {
        const A = split(cur);
        const iIs = A.findIndex((x) => kk(x) === kk(isTok));
        const iPu = A.findIndex((x) => kk(x) === kk(d));
        if (iIs < 0 || iPu < 0) return null;
        if (Math.abs(iIs - iPu) === 1) break;
        if (iIs < iPu - 1) {
          const n = A.slice();
          [n[iIs], n[iIs + 1]] = [n[iIs + 1]!, n[iIs]!];
          if (!go(join(n))) return null;
        } else if (iIs > iPu + 1) {
          const n = A.slice();
          [n[iIs - 1], n[iIs]] = [n[iIs]!, n[iIs - 1]!];
          if (!go(join(n))) return null;
        } else break;
      }
    }
    // Need contiguous before Rcpo per pattern 6 — also may need ∼ via rcpo-3:
    // rcpo-3: IsCpo -> ∼, r Pu  — that's ADDING Pu while replacing IsCpo, not dropping.
    // Pattern 6 "Drop r0 Pu: bubble IsCpo next to r0 Pu before Rcpo, then rcpo-3"
    // Wait - rcpo-3 replaces IsCpo with ∼, r Pu. So if we already have r Pu, applying rcpo-3 reverse:
    // ∼, r Pu -> IsCpo  would DROP the Pu and ∼ while adding IsCpo.
    // So: need ∼ adjacent to r Pu, then reverse rcpo-3.

    // Alternative: just drop Pu if justified when IsCpo adjacent
    {
      const A = split(cur);
      const iPu = A.findIndex((x) => kk(x) === kk(d));
      const n = A.slice();
      n.splice(iPu, 1);
      if (go(join(n))) continue;
    }
    // Try: IsCpo, r Pu -> apply something. Or introduce ∼ via rcpo-4?
    // rcpo-4: IsCpo -> ∼, IsCpo (duplicate with null)
    {
      const A = split(cur);
      const iIs = A.findIndex((x) => kk(x) === kk(isTok));
      const n = A.slice();
      n.splice(iIs, 0, '\\sim'); // or replace?
      // try rcpo-4: replace IsCpo with ∼, IsCpo
      const n2 = A.slice();
      n2.splice(iIs, 1, '\\sim', isTok);
      if (!go(join(n2))) return null;
    }
    // Now have ∼, IsCpo, ... r Pu or ∼, IsCpo, r Pu
    // Bubble ∼ next to r Pu: want ∼, r Pu to reverse rcpo-3 -> IsCpo
    {
      let guard = 0;
      while (guard++ < 40) {
        const A = split(cur);
        const iSim = A.findIndex((x) => kk(x) === kk('\\sim'));
        const iPu = A.findIndex((x) => kk(x) === kk(d));
        if (iSim < 0 || iPu < 0) return null;
        if (iSim + 1 === iPu) break;
        if (iSim < iPu) {
          const n = A.slice();
          [n[iSim], n[iSim + 1]] = [n[iSim + 1]!, n[iSim]!];
          if (!go(join(n))) return null;
        } else {
          const n = A.slice();
          [n[iSim - 1], n[iSim]] = [n[iSim]!, n[iSim - 1]!];
          if (!go(join(n))) return null;
        }
      }
    }
    // Reverse rcpo-3: ∼, r Pu -> IsCpo  BUT we may already have IsCpo elsewhere
    {
      const A = split(cur);
      const iSim = A.findIndex((x) => kk(x) === kk('\\sim'));
      if (kk(A[iSim + 1]!) !== kk(d)) return null;
      const n = A.slice();
      n.splice(iSim, 2, isTok);
      // This would DUPLICATE IsCpo if original still there — first drop original IsCpo?
      // Actually after rcpo-4 we have ∼, IsCpo. We moved ∼ to Pu. Still have IsCpo.
      // ∼, r Pu -> IsCpo would add second IsCpo. Wrong.

      // Different approach: direct drop of Pu
      return null;
    }
  }
  if (fp(cur) !== fp(R)) {
    const m = greedyReorder(thm, hyp, cur, R, 150);
    if (!m) return null;
    for (const x of m) if (!go(x)) return null;
  }
  return path.filter((p) => fp(p) !== fp(R));
}

function pathRcpoNull(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  if (msDiff(split(L), split(R)).drop.length) return null;
  const rcpOs = [...new Set(split(L).filter((x) => parseRcpo(x)))];
  for (const rcTok of rcpOs) {
    const path: string[] = [];
    let cur = L;
    const go = (next: string) => {
      if (!hop(thm, cur, next, hyp)) return false;
      cur = fp(next);
      path.push(cur);
      return true;
    };
    {
      const A = split(cur);
      const i = A.findIndex((x) => kk(x) === kk(rcTok));
      const n = A.slice();
      n[i] = '\\sim';
      if (!go(join(n))) continue;
    }
    const Rt = join(
      split(R).map((x) => (kk(x) === kk(rcTok) ? '\\sim' : x))
    );
    // only null one occurrence
    const mids = greedyReorder(thm, hyp, cur, Rt, 200);
    if (!mids) continue;
    let ok = true;
    for (const m of mids) {
      if (!go(m)) {
        ok = false;
        break;
      }
    }
    if (!ok) continue;
    if (fp(cur) !== fp(Rt) && !go(Rt)) continue;
    {
      const A = split(cur);
      const i = A.findIndex((x) => kk(x) === kk('\\sim'));
      const n = A.slice();
      n[i] = rcTok;
      if (!go(join(n))) continue;
    }
    if (fp(cur) !== fp(R)) {
      const m2 = greedyReorder(thm, hyp, cur, R, 80);
      if (!m2) continue;
      for (const m of m2) if (!go(m)) {
        ok = false;
        break;
      }
      if (!ok) continue;
    }
    return path.filter((p) => fp(p) !== fp(R));
  }
  return null;
}

function pathOneOrMulti(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  const { drop, add } = msDiff(split(L), split(R));
  if (drop.length + add.length === 0) return null;
  if (drop.length + add.length > 8) return null;
  const path: string[] = [];
  let cur = L;
  const go = (next: string) => {
    if (!hop(thm, cur, next, hyp)) return false;
    cur = fp(next);
    path.push(cur);
    return true;
  };
  for (const d of drop) {
    const A = split(cur);
    const i = A.findIndex((x) => kk(x) === kk(d));
    if (i < 0) return null;
    const n = A.slice();
    n.splice(i, 1);
    if (!go(join(n))) return null;
  }
  for (const a of add) {
    const A = split(cur);
    let done = false;
    for (let i = 0; i <= A.length; i++) {
      const n = A.slice();
      n.splice(i, 0, a);
      if (hop(thm, cur, join(n), hyp)) {
        go(join(n));
        done = true;
        break;
      }
    }
    if (!done) return null;
  }
  if (fp(cur) !== fp(R)) {
    const m = greedyReorder(thm, hyp, cur, R, 200) || pathRcpoNull(thm, hyp, cur, R) || pathUnfoldIsCpoMove(thm, hyp, cur, R);
    if (!m) return null;
    for (const x of m) if (!go(x)) return null;
    if (fp(cur) !== fp(R) && !go(R)) return null;
  }
  return path.filter((p) => fp(p) !== fp(R));
}

/** nsiin reverse / forward for In Ps ↔ In Pn with On. */
function pathNsiin(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  const { drop, add } = msDiff(split(L), split(R));
  const hasPn = [...drop, ...add].some((x) => /\\In\s+\\Pn/.test(x) || kk(x).includes('\\In\\Pn'));
  const hasPs = [...drop, ...add].some((x) => /\\In\s+\\Ps/.test(x) || kk(x).includes('\\In\\Ps'));
  if (!hasPn && !hasPs) return null;

  const path: string[] = [];
  let cur = L;
  const go = (next: string) => {
    if (!hop(thm, cur, next, hyp)) return false;
    cur = fp(next);
    path.push(cur);
    return true;
  };

  // Pattern 2+3: bubble In past r On; IsCpo past In then i On before nsiin
  // Detect direction: Ps -> Pn or Pn -> Ps
  const LhasPs = split(L).some((x) => /\\In\s+\\Ps/.test(x));
  const RhasPn = split(R).some((x) => /\\In\s+\\Pn/.test(x));
  const LhasPn = split(L).some((x) => /\\In\s+\\Pn/.test(x));
  const RhasPs = split(R).some((x) => /\\In\s+\\Ps/.test(x));

  if (LhasPn && RhasPs) {
    // reverse nsiin: i On, In Pn -> In Ps, i On  (reverse of nsiin-35)
    // Need i On adjacent left of In Pn
    const A0 = split(cur);
    const iIn = A0.findIndex((x) => /\\In\s+\\Pn/.test(x));
    const varM = A0[iIn]!.match(/\\In\s+\\Pn\s+(\S+)/);
    const v = varM?.[1] ?? 'i_1';
    // ensure v On exists or add?
    if (!A0.some((x) => kk(x) === kk(`${v} \\On`))) {
      // maybe drop other things first matching drop list
      for (const d of drop) {
        if (/\\In/.test(d) || /\\On/.test(d)) continue;
        const A = split(cur);
        const i = A.findIndex((x) => kk(x) === kk(d));
        if (i < 0) continue;
        const n = A.slice();
        n.splice(i, 1);
        if (!go(join(n))) return null;
      }
    }
    // bubble v On next to In Pn (left)
    {
      let guard = 0;
      while (guard++ < 40) {
        const A = split(cur);
        const iOn = A.findIndex((x) => kk(x) === kk(`${v} \\On`));
        const iIn2 = A.findIndex((x) => /\\In\s+\\Pn/.test(x));
        if (iOn < 0 || iIn2 < 0) return null;
        if (iOn + 1 === iIn2) break;
        if (iOn < iIn2 - 1) {
          const n = A.slice();
          [n[iOn], n[iOn + 1]] = [n[iOn + 1]!, n[iOn]!];
          if (!go(join(n))) return null;
        } else if (iOn > iIn2) {
          const n = A.slice();
          [n[iOn - 1], n[iOn]] = [n[iOn]!, n[iOn - 1]!];
          if (!go(join(n))) return null;
        } else {
          // On is right of In — swap
          const n = A.slice();
          [n[iIn2], n[iOn]] = [n[iOn]!, n[iIn2]!];
          if (!go(join(n))) return null;
        }
      }
    }
    // reverse nsiin-35: i On, In Pn -> In Ps, i On
    {
      const A = split(cur);
      const iOn = A.findIndex((x) => kk(x) === kk(`${v} \\On`));
      const iIn2 = A.findIndex((x) => /\\In\s+\\Pn/.test(x));
      if (iOn + 1 !== iIn2) return null;
      const n = A.slice();
      n.splice(iOn, 2, `\\In \\Ps ${v}`, `${v} \\On`);
      if (!go(join(n))) return null;
    }
  }

  if (fp(cur) !== fp(R)) {
    // drop remaining / add remaining / reorder
    const d2 = msDiff(split(cur), split(R));
    for (const d of d2.drop) {
      const A = split(cur);
      const i = A.findIndex((x) => kk(x) === kk(d));
      if (i < 0) return null;
      const n = A.slice();
      n.splice(i, 1);
      if (!go(join(n))) return null;
    }
    for (const a of d2.add) {
      const A = split(cur);
      let done = false;
      for (let i = 0; i <= A.length; i++) {
        const n = A.slice();
        n.splice(i, 0, a);
        if (hop(thm, cur, join(n), hyp)) {
          go(join(n));
          done = true;
          break;
        }
      }
      if (!done) return null;
    }
    if (fp(cur) !== fp(R)) {
      const m = greedyReorder(thm, hyp, cur, R, 200) || pathUnfoldIsCpoMove(thm, hyp, cur, R) || pathRcpoNull(thm, hyp, cur, R);
      if (!m) return null;
      for (const x of m) if (!go(x)) return null;
      if (fp(cur) !== fp(R) && !go(R)) return null;
    }
  }
  return path.filter((p) => fp(p) !== fp(R));
}

function findPath(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  if (hop(thm, L, R, hyp)) return [];
  let R2 = R;
  if (split(R).some((x) => kk(x) === '1')) {
    R2 = join(split(R).filter((x) => kk(x) !== '1'));
  }
  const attempts = [
    () => greedyReorder(thm, hyp, L, R2),
    () => pathUnfoldIsCpoMove(thm, hyp, L, R2),
    () => pathRcpoNull(thm, hyp, L, R2),
    () => pathAddPu(thm, hyp, L, R2),
    () => pathNsiin(thm, hyp, L, R2),
    () => pathOneOrMulti(thm, hyp, L, R2),
  ];
  for (const a of attempts) {
    try {
      const p = a();
      if (!p) continue;
      let cur = L;
      let ok = true;
      for (const m of p) {
        if (!hop(thm, cur, m, hyp)) {
          ok = false;
          break;
        }
        cur = m;
      }
      if (ok && (hop(thm, cur, R2, hyp) || fp(cur) === fp(R2))) {
        if (fp(R2) !== fp(R)) {
          // need to note R rewrite — handle by replacing R in caller; for now if R2 works end at R2
        }
        return p;
      }
    } catch {
      /* */
    }
  }
  // If R2 differs and path to R2 found ending at R2, return with special
  return null;
}

function syncTex(steps: string[]) {
  const TEX = 'src/data/theorems/Recursive_Function_Rcpo.tex';
  let tex = fs.readFileSync(TEX, 'utf8');
  const marker = 'i_1 \\Pne i_2, r_1 \\Pne r_2, Rcpo(i_1;r_{10}), Rcpo(i_2;r_{20}), \\Rq \\sim, r_1 \\Pne r_2,';
  const mi = tex.indexOf(marker);
  if (mi < 0) throw new Error('thm82 marker not found');
  const mathBegin = tex.indexOf('\\begin{math}', mi);
  const mathEnd = tex.indexOf('\\end{math}', mathBegin);
  let body = tex.slice(mathBegin + '\\begin{math}'.length, mathEnd);
  const p2 = body.search(/premise\s*(?:\\;)?\s*2\s*:/);
  const concl = body.search(/conclusion\s*:/);
  if (p2 < 0 || concl < 0) throw new Error('premise2/conclusion not found');
  const afterP2 = body.indexOf('\n', p2) + 1;
  const hypRegion = body.slice(afterP2, concl);
  const ri = hypRegion.search(/\\Ri\b/);
  const riLineEnd = hypRegion.indexOf('\n', ri);
  const hypHeader = hypRegion.slice(0, riLineEnd >= 0 ? riLineEnd + 1 : ri + 3);
  const fmt = (s: string) => fp(s).replace(/^,/, '').replace(/,$/, '');
  const lines = steps.map((s) => `\\Rq,${fmt(s)},\\\\`).join('\n');
  body = body.slice(0, afterP2) + hypHeader + '\n' + lines + '\n' + body.slice(concl);
  tex = tex.slice(0, mathBegin + '\\begin{math}'.length) + body + tex.slice(mathEnd);
  fs.writeFileSync(TEX, tex);
  console.log('synced TeX', steps.length);
}

function main() {
  const thm = 82;
  const hyp = hypFor(thm, 0);
  const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
  const key = Object.keys(ind.proofs).find((k: string) => k.startsWith('Recursive_Function_Rcpo::82::'))!;
  let steps: string[] = ind.proofs[key][0].then.map((s: string) => fp(String(s).replace(/i _2/g, 'i_2')));

  // Strip literal 1 tokens from all steps
  steps = steps.map((s) => join(split(s).filter((x) => kk(x) !== '1')));

  let changed = true;
  let round = 0;
  while (changed && round++ < 50) {
    changed = false;
    for (let i = 0; i < steps.length - 1; i++) {
      if (hop(thm, steps[i]!, steps[i + 1]!, hyp)) continue;
      console.log(`fail ${i}->${i + 1}`, msDiff(split(steps[i]!), split(steps[i + 1]!)));
      // strip 1 from R if present
      if (split(steps[i + 1]!).some((x) => kk(x) === '1')) {
        steps[i + 1] = join(split(steps[i + 1]!).filter((x) => kk(x) !== '1'));
        changed = true;
        break;
      }
      const mids = findPath(thm, hyp, steps[i]!, steps[i + 1]!);
      if (!mids) {
        console.log('  NO PATH');
        continue;
      }
      console.log(`  +${mids.length}`);
      steps.splice(i + 1, 0, ...mids.map(fp));
      changed = true;
      break;
    }
  }

  const rem: number[] = [];
  for (let i = 0; i < steps.length - 1; i++) {
    if (!hop(thm, steps[i]!, steps[i + 1]!, hyp)) rem.push(i);
  }
  console.log('remaining', rem.length, rem);

  ind.proofs[key][0].then = steps;
  fs.writeFileSync('public/induction-display.json', JSON.stringify(ind, null, 2));
  syncTex(steps);
  execSync('node scripts/extract-induction.js && node scripts/extract-proof-steps.js', {
    stdio: 'inherit',
  });
  dumpFails(82, 'then');
}

main();
