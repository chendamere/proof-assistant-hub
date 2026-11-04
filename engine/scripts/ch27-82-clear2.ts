/**
 * Clear Recursive_Function_Rcpo thm 82 then; sync TeX; dumpFails.
 */
import fs from 'fs';
import {
  just,
  hypFor,
  fingerprint as fp,
  ensure,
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
function parseRcpo(tok: string) {
  const m = tok.match(/^Rcpo\(([^;]+);([^)]+)\)$/);
  return m ? { i: m[1]!.trim(), r: m[2]!.trim() } : null;
}
function parseIsCpo(tok: string) {
  const m = tok.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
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

function verify(thm: number, hyp: Hyp, L: string, mids: string[], R: string): boolean {
  let cur = L;
  for (const m of mids) {
    if (!hop(thm, cur, m, hyp)) return false;
    cur = m;
  }
  return !!hop(thm, cur, R, hyp) || fp(cur) === fp(R);
}

/** Hardcoded gradual for fail0-style: nPu left, In, IsCpo(i_1) — only move IsCpo(i_1). */
function pathFail0(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  let cur = L;
  // Ensure In Ps i_1
  if (/\\In\s+\\Ps\s+i,/.test(cur) && !/\\In\s+\\Ps\s+i_1,/.test(cur)) {
    cur = cur.replace('\\In \\Ps i,', '\\In \\Ps i_1,');
  }
  const path: string[] = [];
  if (fp(cur) !== fp(L)) path.push(fp(cur)); // note: rewrite of L itself handled by caller
  const go = (next: string) => {
    if (!hop(thm, cur, next, hyp)) return false;
    cur = fp(next);
    path.push(cur);
    return true;
  };
  // Expect: nPu, In, IsCpo(i_1), ...
  const A0 = split(cur);
  if (!/\\nPu/.test(A0[0] ?? '') || !/\\In/.test(A0[1] ?? '') || !parseIsCpo(A0[2] ?? '')) {
    // try find pattern
    if (!(/\\nPu/.test(A0[0] ?? '') && /\\In/.test(A0[1] ?? ''))) return null;
  }
  const steps = [
    // nPu, IsCpo, In, ...
    () => {
      const A = split(cur);
      const n = A.slice();
      [n[1], n[2]] = [n[2]!, n[1]!];
      return go(join(n));
    },
    // IsCpo, nPu, In
    () => {
      const A = split(cur);
      const n = A.slice();
      [n[0], n[1]] = [n[1]!, n[0]!];
      return go(join(n));
    },
    // IsCpo, In, nPu
    () => {
      const A = split(cur);
      const n = A.slice();
      [n[1], n[2]] = [n[2]!, n[1]!];
      return go(join(n));
    },
    // In, IsCpo, nPu
    () => {
      const A = split(cur);
      const n = A.slice();
      [n[0], n[1]] = [n[1]!, n[0]!];
      return go(join(n));
    },
  ];
  for (const s of steps) if (!s()) return null;
  // bubble nPu right to before Rcpo / target
  let guard = 0;
  while (guard++ < 40 && fp(cur) !== fp(R)) {
    const A = split(cur);
    const i = A.findIndex((x) => /\\nPu/.test(x) && kk(x) === kk(split(L).find((t) => /\\nPu/.test(t))!));
    if (i < 0) break;
    const B = split(R);
    const ti = B.findIndex((x) => kk(x) === kk(A[i]!));
    if (i === ti) break;
    if (i < ti) {
      const n = A.slice();
      [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
      if (!go(join(n))) return null;
    } else {
      const n = A.slice();
      [n[i - 1], n[i]] = [n[i]!, n[i - 1]!];
      if (!go(join(n))) return null;
    }
  }
  if (fp(cur) !== fp(R)) {
    const m = greedyReorder(thm, hyp, cur, R, 80);
    if (!m) return null;
    for (const x of m) if (!go(x)) return null;
    if (fp(cur) !== fp(R) && !go(R)) return null;
  }
  // path includes rewrite of L as first element if changed — strip identity to R
  const out = path.filter((p) => fp(p) !== fp(R));
  // If first element is rewritten L, caller replaces L
  return out;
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
      // First try swap IsCpo past this Rcpo if adjacent blocking
      const n = A.slice();
      n[i] = '\\sim';
      if (!go(join(n))) continue;
    }
    const Rt = (() => {
      const A = split(R);
      const i = A.findIndex((x) => kk(x) === kk(rcTok));
      if (i < 0) return null;
      const n = A.slice();
      n[i] = '\\sim';
      return join(n);
    })();
    if (!Rt) continue;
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
      const i = A.findIndex((x) => kk(x) === '\\sim' || kk(x) === kk('\\sim'));
      const n = A.slice();
      n[i] = rcTok;
      if (!go(join(n))) continue;
    }
    if (fp(cur) !== fp(R)) {
      const m2 = greedyReorder(thm, hyp, cur, R, 50);
      if (!m2) continue;
      for (const m of m2) if (!go(m)) {
        ok = false;
        break;
      }
      if (!ok) continue;
      if (fp(cur) !== fp(R) && !go(R)) continue;
    }
    return path.filter((p) => fp(p) !== fp(R));
  }
  return null;
}

function pathUnfoldFoldRcpo(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  const { drop, add } = msDiff(split(L), split(R));
  const path: string[] = [];
  let cur = L;
  const go = (next: string) => {
    if (!hop(thm, cur, next, hyp)) return false;
    cur = fp(next);
    path.push(cur);
    return true;
  };
  // unfold
  if (drop.length === 1 && add.length === 3 && parseRcpo(drop[0]!)) {
    const rc = parseRcpo(drop[0]!)!;
    const A = split(cur);
    const i = A.findIndex((x) => kk(x) === kk(drop[0]!));
    const triple = [`Cpo(${rc.r})`, `${rc.r} \\On`, `${rc.i} \\On`];
    // order by R
    const Br = split(R).map(kk);
    triple.sort((a, b) => {
      const ia = Br.indexOf(kk(a)),
        ib = Br.indexOf(kk(b));
      return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib);
    });
    const n = A.slice();
    n.splice(i, 1, ...triple);
    if (!go(join(n))) return null;
  } else if (add.length === 1 && drop.length === 3 && parseRcpo(add[0]!)) {
    const rc = parseRcpo(add[0]!)!;
    const need = [`Cpo(${rc.r})`, `${rc.r} \\On`, `${rc.i} \\On`];
    let guard = 0;
    while (guard++ < 120) {
      const A = split(cur);
      const idxs = need.map((t) => A.findIndex((x) => kk(x) === kk(t)));
      if (idxs.some((i) => i < 0)) return null;
      const lo = Math.min(...idxs),
        hi = Math.max(...idxs);
      if (hi - lo === 2 && idxs.every((i) => i >= lo && i <= hi)) {
        const n = A.slice();
        n.splice(lo, 3, `Rcpo(${rc.i};${rc.r})`);
        if (!go(join(n))) return null;
        break;
      }
      // bubble non-members out of [lo,hi]
      let moved = false;
      for (let i = lo; i <= hi; i++) {
        if (need.some((t) => kk(A[i]!) === kk(t))) continue;
        if (i + 1 <= hi) {
          const n = A.slice();
          [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
          if (hop(thm, cur, join(n), hyp)) {
            go(join(n));
            moved = true;
            break;
          }
        }
        if (i - 1 >= lo) {
          const n = A.slice();
          [n[i - 1], n[i]] = [n[i]!, n[i - 1]!];
          if (hop(thm, cur, join(n), hyp)) {
            go(join(n));
            moved = true;
            break;
          }
        }
      }
      if (!moved) {
        // move a need-token toward cluster
        const missing: number[] = [];
        for (let i = lo; i <= hi; i++) missing.push(i);
        for (const ti of idxs) {
          if (ti < lo) {
            const n = A.slice();
            [n[ti], n[ti + 1]] = [n[ti + 1]!, n[ti]!];
            if (hop(thm, cur, join(n), hyp)) {
              go(join(n));
              moved = true;
              break;
            }
          } else if (ti > hi) {
            const n = A.slice();
            [n[ti - 1], n[ti]] = [n[ti]!, n[ti - 1]!];
            if (hop(thm, cur, join(n), hyp)) {
              go(join(n));
              moved = true;
              break;
            }
          }
        }
      }
      if (!moved) return null;
    }
  } else return null;

  if (fp(cur) !== fp(R)) {
    const m = greedyReorder(thm, hyp, cur, R, 150) || pathRcpoNull(thm, hyp, cur, R);
    if (!m) {
      if (!hop(thm, cur, R, hyp)) return null;
      go(R);
    } else {
      // m may be full path from pathRcpoNull including steps from cur
      for (const x of m) {
        if (fp(x) === fp(cur)) continue;
        if (!go(x)) return null;
      }
      if (fp(cur) !== fp(R) && !go(R)) return null;
    }
  }
  return path.filter((p) => fp(p) !== fp(R));
}

function pathOneAtom(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  const { drop, add } = msDiff(split(L), split(R));
  if (drop.length + add.length === 0) return greedyReorder(thm, hyp, L, R);
  if (drop.length + add.length > 2) return null;
  const path: string[] = [];
  let cur = L;
  const go = (next: string) => {
    if (!hop(thm, cur, next, hyp)) return false;
    cur = fp(next);
    path.push(cur);
    return true;
  };
  for (const d of drop) {
    // bubble to a place where drop works, try drop at current pos
    const A = split(cur);
    const i = A.findIndex((x) => kk(x) === kk(d));
    if (i < 0) return null;
    const n = A.slice();
    n.splice(i, 1);
    if (!go(join(n))) {
      // try swap toward end/start then drop
      return null;
    }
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
    const m = greedyReorder(thm, hyp, cur, R, 150) || pathRcpoNull(thm, hyp, cur, R);
    if (!m) return null;
    for (const x of m) if (!go(x)) return null;
    if (fp(cur) !== fp(R) && !go(R)) return null;
  }
  return path.filter((p) => fp(p) !== fp(R));
}

/** Multi-atom: add/drop via successive one-atom with reorder between. */
function pathMultiAtom(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  const { drop, add } = msDiff(split(L), split(R));
  if (drop.length + add.length < 2 || drop.length + add.length > 6) return null;
  const path: string[] = [];
  let cur = L;
  const go = (next: string) => {
    if (!hop(thm, cur, next, hyp)) return false;
    cur = fp(next);
    path.push(cur);
    return true;
  };
  // Drop all first (try each order)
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
    // Prefer insert near related tokens
    const positions = [...Array(A.length + 1).keys()];
    for (const i of positions) {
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
    const m = greedyReorder(thm, hyp, cur, R, 200) || pathRcpoNull(thm, hyp, cur, R);
    if (!m) return null;
    for (const x of m) if (!go(x)) return null;
    if (fp(cur) !== fp(R) && !go(R)) return null;
  }
  return path.filter((p) => fp(p) !== fp(R));
}

function findPath(thm: number, hyp: Hyp, L: string, R: string): { mids: string[]; newL?: string; newR?: string } | null {
  if (hop(thm, L, R, hyp)) return { mids: [] };

  // Strip literal ,1,
  let R2 = R;
  if (split(R).some((x) => kk(x) === '1')) {
    R2 = join(split(R).filter((x) => kk(x) !== '1'));
  }

  // Fail0 style
  {
    const L2 = /\\In\s+\\Ps\s+i,/.test(L) ? L.replace('\\In \\Ps i,', '\\In \\Ps i_1,') : L;
    if (fp(L2) !== fp(L) || (/\\nPu/.test(split(L2)[0] ?? '') && /\\In/.test(split(L2)[1] ?? ''))) {
      const p = pathFail0(thm, hyp, L2, R2);
      if (p && verify(thm, hyp, L2, p.filter((x) => fp(x) !== fp(L2)), R2)) {
        const mids = p.filter((x) => fp(x) !== fp(L2));
        return { mids, newL: fp(L2) !== fp(L) ? L2 : undefined, newR: fp(R2) !== fp(R) ? R2 : undefined };
      }
    }
  }

  const attempts = [
    () => greedyReorder(thm, hyp, L, R2),
    () => pathRcpoNull(thm, hyp, L, R2),
    () => pathUnfoldFoldRcpo(thm, hyp, L, R2),
    () => pathOneAtom(thm, hyp, L, R2),
    () => pathMultiAtom(thm, hyp, L, R2),
  ];
  for (const a of attempts) {
    try {
      const p = a();
      if (p && verify(thm, hyp, L, p, R2)) {
        return { mids: p, newR: fp(R2) !== fp(R) ? R2 : undefined };
      }
    } catch {
      /* */
    }
  }
  return null;
}

function syncTex(steps: string[]) {
  const TEX = 'src/data/theorems/Recursive_Function_Rcpo.tex';
  let tex = fs.readFileSync(TEX, 'utf8');
  // Locate thm 82 by unique statement
  const marker = '[, i_1 \\Pne i_2, r_1 \\Pne r_2, Rcpo(i_1;r_{10}), Rcpo(i_2;r_{20}), \\Rq \\sim, r_1 \\Pne r_2,]';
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
  console.log('synced TeX then steps', steps.length);
}

function main() {
  const thm = 82;
  const hyp = hypFor(thm, 0);
  const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
  const key = Object.keys(ind.proofs).find((k: string) => k.startsWith('Recursive_Function_Rcpo::82::'))!;
  let steps: string[] = ind.proofs[key][0].then.map((s: string) => fp(s.replace(/i _2/g, 'i_2')));

  let changed = true;
  let round = 0;
  while (changed && round++ < 40) {
    changed = false;
    for (let i = 0; i < steps.length - 1; i++) {
      if (hop(thm, steps[i]!, steps[i + 1]!, hyp)) continue;
      console.log(`fail ${i}->${i + 1}`);
      const d = msDiff(split(steps[i]!), split(steps[i + 1]!));
      console.log('  drop', d.drop.map(kk), 'add', d.add.map(kk));
      const found = findPath(thm, hyp, steps[i]!, steps[i + 1]!);
      if (!found) {
        console.log('  NO PATH');
        continue;
      }
      if (found.newL) steps[i] = fp(found.newL);
      if (found.newR) steps[i + 1] = fp(found.newR);
      console.log(`  +${found.mids.length} mids`);
      steps.splice(i + 1, 0, ...found.mids.map(fp));
      // verify
      for (let j = i; j <= i + found.mids.length; j++) {
        const h = hop(thm, steps[j]!, steps[j + 1]!, hyp);
        if (!h) console.log('  VERIFY FAIL', j);
      }
      changed = true;
      break;
    }
  }

  // report remaining
  const rem: number[] = [];
  for (let i = 0; i < steps.length - 1; i++) {
    if (!hop(thm, steps[i]!, steps[i + 1]!, hyp)) rem.push(i);
  }
  console.log('remaining fails', rem.length, rem);

  ind.proofs[key][0].then = steps;
  fs.writeFileSync('public/induction-display.json', JSON.stringify(ind, null, 2));
  syncTex(steps);
  dumpFails(82, 'then');
}

main();
