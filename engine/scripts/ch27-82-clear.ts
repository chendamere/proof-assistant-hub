/**
 * Clear thm 82 then fails with mid-paths; patch induction-display then dump.
 * Patterns: gradual In/IsCpo past nPu; greedy reorder; unfold/fold IsCpo/Rcpo;
 * Rcpo-null; fix i_1 start.
 */
import fs from 'fs';
import {
  just,
  hypFor,
  fingerprint as fp,
  ensure,
  stepsFor,
  dumpFails,
  Hyp,
} from './ch27-lab';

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

function greedyReorder(thm: number, hyp: Hyp, start: string, target: string, max = 200): string[] | null {
  if (fp(start) === fp(target)) return [];
  const d = msDiff(split(start), split(target));
  if (d.drop.length || d.add.length) return null;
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

/** Pattern 1: gradual move of IsCpo then In past nPu (nPu starts left). */
function pathGradualNpuLeft(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  const d = msDiff(split(L), split(R));
  // allow only In-var rename difference already normalized in L
  if (d.drop.length || d.add.length) return null;
  const path: string[] = [];
  let cur = L;
  const go = (next: string) => {
    if (!hop(thm, cur, next, hyp)) return false;
    cur = fp(next);
    path.push(cur);
    return true;
  };
  // Find nPu near left and IsCpo after In
  const A0 = split(cur);
  const iNpu = A0.findIndex((x) => /\\nPu/.test(x));
  const iIn = A0.findIndex((x) => /\\In\s+\\Ps/.test(x));
  if (iNpu < 0 || iIn < 0 || iNpu > iIn) return null;

  // Move each IsCpo that should end left of nPu: first swap IsCpo past In (while nPu left of In)
  // Order like thm65: nPu, In, IsCpo -> nPu, IsCpo, In -> IsCpo, nPu, In -> IsCpo, In, nPu -> In, IsCpo, nPu
  // Generalize: while nPu is left of some token that belongs left of nPu in R, bubble carefully.

  // Simpler: greedy toward R — but may fail across Rcpo. Try: for each IsCpo that is right of nPu in L
  // and left of nPu in R, move it left past In then past nPu.
  const B = split(R);
  const npuR = B.findIndex((x) => /\\nPu/.test(x) && kk(x) === kk(A0[iNpu]!));
  if (npuR < 0) return null;

  // Move IsCpos that need to cross nPu
  const isCposToMove = A0.map((x, i) => ({ x, i }))
    .filter(({ x, i }) => parseIsCpo(x) && i > iNpu)
    .filter(({ x }) => {
      const j = B.findIndex((y) => kk(y) === kk(x));
      return j >= 0 && j < npuR;
    });

  for (const { x: isTok } of isCposToMove) {
    // Bring IsCpo adjacent right of In (swap left until next to In), with nPu still left of In
    let guard = 0;
    while (guard++ < 40) {
      const A = split(cur);
      const iIs = A.findIndex((x) => kk(x) === kk(isTok));
      const iIn2 = A.findIndex((x) => /\\In\s+\\Ps/.test(x));
      const iN = A.findIndex((x) => kk(x) === kk(A0[iNpu]!));
      if (iIs < 0 || iIn2 < 0) return null;
      if (iIs === iIn2 + 1) break;
      if (iIs > iIn2 + 1) {
        const n = A.slice();
        [n[iIs - 1], n[iIs]] = [n[iIs]!, n[iIs - 1]!];
        if (!go(join(n))) return null;
      } else return null;
      if (iN > iIn2) return null; // invariant broken
    }
    // nPu, In, IsCpo -> nPu, IsCpo, In
    {
      const A = split(cur);
      const iIn2 = A.findIndex((x) => /\\In\s+\\Ps/.test(x));
      const n = A.slice();
      [n[iIn2], n[iIn2 + 1]] = [n[iIn2 + 1]!, n[iIn2]!];
      if (!go(join(n))) return null;
    }
    // nPu, IsCpo, In -> IsCpo, nPu, In
    {
      const A = split(cur);
      const iN = A.findIndex((x) => kk(x) === kk(A0[iNpu]!));
      const n = A.slice();
      [n[iN], n[iN + 1]] = [n[iN + 1]!, n[iN]!];
      if (!go(join(n))) return null;
    }
    // IsCpo, nPu, In -> IsCpo, In, nPu
    {
      const A = split(cur);
      const iN = A.findIndex((x) => kk(x) === kk(A0[iNpu]!));
      const n = A.slice();
      [n[iN], n[iN + 1]] = [n[iN + 1]!, n[iN]!];
      if (!go(join(n))) return null;
    }
    // IsCpo, In, nPu -> In, IsCpo, nPu
    {
      const A = split(cur);
      const iIn2 = A.findIndex((x) => /\\In\s+\\Ps/.test(x));
      if (iIn2 > 0 && parseIsCpo(A[iIn2 - 1]!)) {
        const n = A.slice();
        [n[iIn2 - 1], n[iIn2]] = [n[iIn2]!, n[iIn2 - 1]!];
        if (!go(join(n))) return null;
      }
    }
  }

  // Bubble nPu right to its target position via adjacent swaps
  {
    let guard = 0;
    while (guard++ < 80 && fp(cur) !== fp(R)) {
      const A = split(cur);
      const iN = A.findIndex((x) => kk(x) === kk(A0[iNpu]!));
      const B2 = split(R);
      const targetPos = (() => {
        const pos = new Map<string, number[]>();
        B2.forEach((g, i) => {
          const k = kk(g);
          if (!pos.has(k)) pos.set(k, []);
          pos.get(k)!.push(i);
        });
        // occurrence of this nPu
        return pos.get(kk(A0[iNpu]!))?.[0] ?? -1;
      })();
      if (iN === targetPos) break;
      if (iN < 0 || targetPos < 0) return null;
      if (iN < targetPos) {
        const n = A.slice();
        [n[iN], n[iN + 1]] = [n[iN + 1]!, n[iN]!];
        if (!go(join(n))) return null;
      } else {
        const n = A.slice();
        [n[iN - 1], n[iN]] = [n[iN]!, n[iN - 1]!];
        if (!go(join(n))) return null;
      }
    }
  }

  if (fp(cur) !== fp(R)) {
    const mids = greedyReorder(thm, hyp, cur, R, 100);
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

function pathUnfoldRcpo(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  const { drop, add } = msDiff(split(L), split(R));
  // drop one Rcpo, add Cpo + r On + i On
  if (drop.length !== 1 || add.length !== 3) return null;
  const rc = parseRcpo(drop[0]!);
  if (!rc) return null;
  const need = [`Cpo(${rc.r})`, `${rc.r} \\On`, `${rc.i} \\On`].map(kk);
  if (!need.every((k) => add.some((a) => kk(a) === k))) return null;
  // Must have Rcpo adjacent... actually unfold replaces Rcpo in place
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
    const i = A.findIndex((x) => kk(x) === kk(drop[0]!));
    const n = A.slice();
    // Prefer order matching R's relative order of the three
    const Br = split(R).map(kk);
    const triple = [`Cpo(${rc.r})`, `${rc.r} \\On`, `${rc.i} \\On`];
    triple.sort((a, b) => Br.indexOf(kk(a)) - Br.indexOf(kk(b)));
    n.splice(i, 1, ...triple);
    if (!go(join(n))) {
      // try alternate orders
      const alts = [
        [`Cpo(${rc.r})`, `${rc.r} \\On`, `${rc.i} \\On`],
        [`Cpo(${rc.r})`, `${rc.i} \\On`, `${rc.r} \\On`],
        [`${rc.i} \\On`, `Cpo(${rc.r})`, `${rc.r} \\On`],
      ];
      let ok = false;
      for (const t of alts) {
        const n2 = A.slice();
        n2.splice(i, 1, ...t);
        if (go(join(n2))) {
          ok = true;
          break;
        }
      }
      if (!ok) return null;
    }
  }
  if (fp(cur) !== fp(R)) {
    const mids = greedyReorder(thm, hyp, cur, R, 120);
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

function pathFoldRcpo(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  const { drop, add } = msDiff(split(L), split(R));
  if (add.length !== 1 || drop.length !== 3) return null;
  const rc = parseRcpo(add[0]!);
  if (!rc) return null;
  const need = [`Cpo(${rc.r})`, `${rc.r} \\On`, `${rc.i} \\On`].map(kk);
  if (!need.every((k) => drop.some((a) => kk(a) === k))) return null;
  const path: string[] = [];
  let cur = L;
  const go = (next: string) => {
    if (!hop(thm, cur, next, hyp)) return false;
    cur = fp(next);
    path.push(cur);
    return true;
  };
  // Bubble the three together then fold
  let guard = 0;
  while (guard++ < 100) {
    const A = split(cur);
    const idxs = need.map((k) => A.findIndex((x) => kk(x) === k)).filter((i) => i >= 0);
    if (idxs.length < 3) return null;
    const lo = Math.min(...idxs),
      hi = Math.max(...idxs);
    if (hi - lo === 2) {
      const n = A.slice();
      n.splice(lo, 3, `Rcpo(${rc.i};${rc.r})`);
      if (!go(join(n))) return null;
      break;
    }
    // move outliers toward cluster via adjacent swap
    let moved = false;
    for (let i = lo; i < hi; i++) {
      if (need.includes(kk(A[i]!))) continue;
      // swap this non-member left or right out
      const n = A.slice();
      [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
      if (hop(thm, cur, join(n), hyp)) {
        go(join(n));
        moved = true;
        break;
      }
      const n2 = A.slice();
      [n2[i - 1], n2[i]] = [n2[i]!, n2[i - 1]!];
      if (i > 0 && hop(thm, cur, join(n2), hyp)) {
        go(join(n2));
        moved = true;
        break;
      }
    }
    if (!moved) return null;
  }
  if (fp(cur) !== fp(R)) {
    const mids = greedyReorder(thm, hyp, cur, R, 120);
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

function pathOneAtom(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  const { drop, add } = msDiff(split(L), split(R));
  if (drop.length + add.length !== 1) return null;
  const path: string[] = [];
  let cur = L;
  const go = (next: string) => {
    if (!hop(thm, cur, next, hyp)) return false;
    cur = fp(next);
    path.push(cur);
    return true;
  };
  if (add.length === 1) {
    // try insert at each position
    const A = split(cur);
    for (let i = 0; i <= A.length; i++) {
      const n = A.slice();
      n.splice(i, 0, add[0]!);
      if (hop(thm, cur, join(n), hyp)) {
        go(join(n));
        break;
      }
    }
    if (fp(cur) === fp(L)) return null;
  } else {
    const A = split(cur);
    const i = A.findIndex((x) => kk(x) === kk(drop[0]!));
    if (i < 0) return null;
    const n = A.slice();
    n.splice(i, 1);
    if (!go(join(n))) return null;
  }
  if (fp(cur) !== fp(R)) {
    const mids = greedyReorder(thm, hyp, cur, R, 120);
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

/** Null Rcpo via ~, reorder, restore (pattern 4/5). */
function pathRcpoNullReorder(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  const d = msDiff(split(L), split(R));
  if (d.drop.length || d.add.length) return null;
  // Find an Rcpo present in both; try nulling each
  const rcpOs = split(L).filter((x) => parseRcpo(x));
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
    // target with same null
    const Rt = (() => {
      const A = split(R);
      const i = A.findIndex((x) => kk(x) === kk(rcTok));
      if (i < 0) return null;
      const n = A.slice();
      n[i] = '\\sim';
      return join(n);
    })();
    if (!Rt) continue;
    const mids = greedyReorder(thm, hyp, cur, Rt, 150);
    if (!mids) {
      // restore and try next
      continue;
    }
    for (const m of mids) if (!go(m)) {
      cur = '';
      break;
    }
    if (!cur) continue;
    if (fp(cur) !== fp(Rt) && !go(Rt)) continue;
    // restore Rcpo
    {
      const A = split(cur);
      const i = A.findIndex((x) => kk(x) === kk('\\sim'));
      const n = A.slice();
      n[i] = rcTok;
      if (!go(join(n))) continue;
    }
    if (fp(cur) !== fp(R)) {
      const m2 = greedyReorder(thm, hyp, cur, R, 40);
      if (m2) for (const m of m2) if (!go(m)) return null;
      if (fp(cur) !== fp(R) && !go(R)) continue;
    }
    return path.slice(0, -1);
  }
  return null;
}

function findMids(thm: number, hyp: Hyp, L0: string, R0: string): string[] | null {
  let L = L0,
    R = R0;
  // Normalize i _2 -> i_2 in working copies for matching; TeX fix separate
  const norm = (s: string) => s.replace(/i _2/g, 'i_2').replace(/,1,/g, ',');
  // Don't silently change meaning of R if it has literal 1 — handle specially

  if (hop(thm, L, R, hyp)) return [];

  const tries = [
    () => pathGradualNpuLeft(thm, hyp, L, R),
    () => greedyReorder(thm, hyp, L, R),
    () => pathUnfoldRcpo(thm, hyp, L, R),
    () => pathFoldRcpo(thm, hyp, L, R),
    () => pathOneAtom(thm, hyp, L, R),
    () => pathRcpoNullReorder(thm, hyp, L, R),
  ];
  for (const t of tries) {
    try {
      const p = t();
      if (p) {
        // verify
        let cur = L;
        let ok = true;
        for (const m of p) {
          if (!hop(thm, cur, m, hyp)) {
            ok = false;
            break;
          }
          cur = m;
        }
        if (ok && hop(thm, cur, R, hyp)) return p;
        if (ok && fp(cur) === fp(R)) return p.slice(0, -1);
      }
    } catch {
      /* continue */
    }
  }

  // Special: L has In Ps i, R has In Ps i_1 — fix L then gradual
  if (/\\In\s+\\Ps\s+i,/.test(L) && /\\In\s+\\Ps\s+i_1,/.test(R)) {
    const L2 = L.replace('\\In \\Ps i,', '\\In \\Ps i_1,');
    const p = pathGradualNpuLeft(thm, hyp, L2, R) || greedyReorder(thm, hyp, L2, R);
    if (p) {
      // Caller must also rewrite step L to L2
      return ['__REWRITE_L__' + fp(L2), ...p];
    }
  }

  // Special: R has trailing ,1, artifact — strip and retry
  if (/,\s*1\s*,/.test(R) || /,1,/.test(fp(R))) {
    const R2 = ensure(
      split(R)
        .filter((x) => kk(x) !== '1')
        .join(',')
    );
    const p = findMids(thm, hyp, L, R2);
    if (p && !p[0]?.startsWith('__')) {
      return [...p, '__REWRITE_R__' + fp(R2)];
    }
  }

  // Normalize i _2
  if (/i _2/.test(L + R)) {
    const L2 = L.replace(/i _2/g, 'i_2');
    const R2 = R.replace(/i _2/g, 'i_2');
    if (fp(L2) !== fp(L) || fp(R2) !== fp(R)) {
      const p = findMids(thm, hyp, L2, R2);
      if (p) return ['__NORM_I2__', ...p];
    }
  }

  return null;
}

function clearThen() {
  const thm = 82;
  const hyp = hypFor(thm, 0);
  const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
  const key = Object.keys(ind.proofs).find((k: string) => k.startsWith('Recursive_Function_Rcpo::82::'))!;
  let steps: string[] = ind.proofs[key][0].then.map(fp);

  // Global normalize i _2 in all steps
  steps = steps.map((s) => fp(s.replace(/i _2/g, 'i_2')));

  let changed = true;
  let round = 0;
  while (changed && round++ < 30) {
    changed = false;
    for (let i = 0; i < steps.length - 1; i++) {
      if (hop(thm, steps[i]!, steps[i + 1]!, hyp)) continue;
      console.log(`\nfail ${i}->${i + 1}`);
      console.log(' L', steps[i]!.slice(0, 100));
      console.log(' R', steps[i + 1]!.slice(0, 100));
      const mids = findMids(thm, hyp, steps[i]!, steps[i + 1]!);
      if (!mids) {
        console.log('  NO PATH');
        continue;
      }
      let L = steps[i]!;
      let R = steps[i + 1]!;
      let mid = mids.filter((m) => !m.startsWith('__'));
      for (const flag of mids.filter((m) => m.startsWith('__'))) {
        if (flag.startsWith('__REWRITE_L__')) L = flag.slice('__REWRITE_L__'.length);
        if (flag.startsWith('__REWRITE_R__')) R = flag.slice('__REWRITE_R__'.length);
        if (flag === '__NORM_I2__') {
          L = fp(L.replace(/i _2/g, 'i_2'));
          R = fp(R.replace(/i _2/g, 'i_2'));
        }
      }
      // re-find if rewrite
      if (fp(L) !== fp(steps[i]!) || fp(R) !== fp(steps[i + 1]!)) {
        const m2 = findMids(thm, hyp, L, R);
        if (!m2) {
          console.log('  NO PATH after rewrite');
          continue;
        }
        mid = m2.filter((m) => !m.startsWith('__'));
        steps[i] = L;
        steps[i + 1] = R;
      }
      console.log(`  inserting ${mid.length} mids`);
      steps.splice(i + 1, 0, ...mid);
      // verify segment
      for (let j = i; j < i + mid.length + 1; j++) {
        const h = hop(thm, steps[j]!, steps[j + 1]!, hyp);
        if (!h) console.log('  VERIFY FAIL', j, steps[j]!.slice(0, 60));
        else if (j === i) console.log('  ok', h);
      }
      changed = true;
      break; // restart scan
    }
  }

  ind.proofs[key][0].then = steps;
  fs.writeFileSync('public/induction-display.json', JSON.stringify(ind, null, 2));
  console.log('\n=== dump ===');
  dumpFails(82, 'then');
}

clearThen();
