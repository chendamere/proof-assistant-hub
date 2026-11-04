/**
 * Clear remaining thm82 fails:
 * - fail111: unfold IsCpo leftward + rcpo-8 + greedy
 * - Pu sandwich 115-124: dup Pne (rule 133) + greedy to post-drop state; splice out sandwich
 * - other fails: unfold/greedy/rcpo-null/one-atom/nsiin
 */
import fs from 'fs';
import { execSync } from 'child_process';
import { just, hypFor, fingerprint as fp, ensure, dumpFails, Hyp } from './ch27-lab';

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

function greedyReorder(thm: number, hyp: Hyp, start: string, target: string, max = 400): string[] | null {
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
    // rcpo-8 forward/back
    for (let i = 0; i + 2 < A.length; i++) {
      const m = A[i]!.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
      if (
        m &&
        (kk(A[i + 1]!) === kk(`Cpo(${m[2]})`) || kk(A[i + 1]!) === kk(`Cpo( ${m[2]})`)) &&
        kk(A[i + 2]!) === kk(`${m[2]} \\On`)
      ) {
        const u = used.get(kk(A[i]!)) ?? 0;
        const want = pos.get(kk(A[i]!))?.[u];
        if (want != null && want > i) {
          const n = A.slice();
          n.splice(i, 3, A[i + 1]!, A[i + 2]!, A[i]!);
          if (hop(thm, cur, join(n), hyp)) {
            cur = fp(join(n));
            path.push(cur);
            swapped = true;
            break;
          }
        }
      }
      const m2 = A[i + 2]?.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
      if (
        m2 &&
        (kk(A[i]!) === kk(`Cpo(${m2[2]})`) || kk(A[i]!) === kk(`Cpo( ${m2[2]})`)) &&
        kk(A[i + 1]!) === kk(`${m2[2]} \\On`)
      ) {
        const u = used.get(kk(A[i + 2]!)) ?? 0;
        const want = pos.get(kk(A[i + 2]!))?.[u];
        if (want != null && want < i + 2) {
          const n = A.slice();
          n.splice(i, 3, A[i + 2]!, A[i]!, A[i + 1]!);
          if (hop(thm, cur, join(n), hyp)) {
            cur = fp(join(n));
            path.push(cur);
            swapped = true;
            break;
          }
        }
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
      if (!hop(thm, cur, join(n), hyp)) continue;
      cur = fp(join(n));
      path.push(cur);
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

function pathUnfoldIsCpo(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  if (msDiff(split(L), split(R)).drop.length) return null;
  const A0 = split(L);
  const B0 = split(R);
  const movers = A0.filter((tok) => {
    const p = parseIsCpo(tok);
    if (!p) return false;
    const iL = A0.findIndex((x) => kk(x) === kk(tok));
    const iR = B0.findIndex((x) => kk(x) === kk(tok));
    return iR !== iL && iR >= 0;
  });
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
    const iL = split(cur).findIndex((x) => kk(x) === kk(isTok));
    const iR = B0.findIndex((x) => kk(x) === kk(isTok));
    if (iL < 0) continue;
    // unfold
    {
      const A = split(cur);
      const i = A.findIndex((x) => kk(x) === kk(isTok));
      const n = A.slice();
      n.splice(i, 1, `${p.i} \\nPc ${p.r}`, `${p.r} \\Pu`);
      if (!go(join(n))) return null;
    }
    // If moving right: bubble other IsCpo left past nPc/Pu; bubble Pu right
    // If moving left: bubble nPc/Pu left
    if (iR > iL) {
      {
        let g = 0;
        while (g++ < 6) {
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
      {
        let g = 0;
        while (g++ < 50) {
          const A = split(cur);
          const iPu = A.findIndex((x) => kk(x) === kk(`${p.r} \\Pu`));
          if (iPu < 0) return null;
          const nxt = A[iPu + 1];
          if (!nxt || /^Rcpo/.test(nxt) || kk(nxt) === kk(`Cpo(${p.r})`) || kk(nxt) === kk(`Cpo( ${p.r})`))
            break;
          if (iPu >= iR) break;
          const n = A.slice();
          [n[iPu], n[iPu + 1]] = [n[iPu + 1]!, n[iPu]!];
          if (!go(join(n))) break;
        }
      }
    } else {
      // move left
      {
        let g = 0;
        while (g++ < 50) {
          const A = split(cur);
          const iNpc = A.findIndex((x) => kk(x) === kk(`${p.i} \\nPc ${p.r}`));
          if (iNpc <= iR) break;
          if (iNpc <= 0) break;
          const n = A.slice();
          [n[iNpc - 1], n[iNpc]] = [n[iNpc]!, n[iNpc - 1]!];
          if (!go(join(n))) break;
        }
      }
      {
        let g = 0;
        while (g++ < 50) {
          const A = split(cur);
          const iPu = A.findIndex((x) => kk(x) === kk(`${p.r} \\Pu`));
          const iNpc = A.findIndex((x) => kk(x) === kk(`${p.i} \\nPc ${p.r}`));
          if (iPu < 0 || iNpc < 0) return null;
          if (Math.abs(iPu - iNpc) === 1 && Math.min(iPu, iNpc) <= iR + 2) break;
          if (iPu > iNpc + 1) {
            const n = A.slice();
            [n[iPu - 1], n[iPu]] = [n[iPu]!, n[iPu - 1]!];
            if (!go(join(n))) break;
          } else if (iPu < iNpc - 1) {
            const n = A.slice();
            [n[iPu], n[iPu + 1]] = [n[iPu + 1]!, n[iPu]!];
            if (!go(join(n))) break;
          } else break;
        }
      }
    }
    // adjacent fold
    {
      let g = 0;
      while (g++ < 40) {
        const A = split(cur);
        const iNpc = A.findIndex((x) => kk(x) === kk(`${p.i} \\nPc ${p.r}`));
        const iPu = A.findIndex((x) => kk(x) === kk(`${p.r} \\Pu`));
        if (iNpc < 0 || iPu < 0) return null;
        if (Math.abs(iNpc - iPu) === 1) {
          const lo = Math.min(iNpc, iPu);
          const n = A.slice();
          n.splice(lo, 2, `IsCpo(${p.i};${p.r})`);
          if (!go(join(n))) return null;
          break;
        }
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
  }
  if (fp(cur) !== fp(R)) {
    const m = greedyReorder(thm, hyp, cur, R, 300);
    if (!m) return null;
    for (const x of m) if (!go(x)) return null;
    if (fp(cur) !== fp(R) && !go(R)) return null;
  }
  return path.filter((p) => fp(p) !== fp(R));
}

function pathDupPneBridge(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  // If R has one extra Pne vs L and otherwise same (+ maybe Pu diffs handled by caller)
  const d = msDiff(split(L), split(R));
  if (d.drop.length) return null;
  if (d.add.length !== 1 || !/Pne/.test(d.add[0]!)) return null;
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
    const i = A.findIndex((x) => kk(x) === kk(d.add[0]!));
    if (i < 0) return null;
    const n = A.slice();
    n.splice(i + 1, 0, d.add[0]!);
    if (!go(join(n))) return null;
  }
  if (fp(cur) !== fp(R)) {
    const m = greedyReorder(thm, hyp, cur, R, 400);
    if (!m) return null;
    for (const x of m) if (!go(x)) return null;
    if (fp(cur) !== fp(R) && !go(R)) return null;
  }
  return path.filter((p) => fp(p) !== fp(R));
}

function pathOneAtom(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  const { drop, add } = msDiff(split(L), split(R));
  if (drop.length + add.length === 0) return greedyReorder(thm, hyp, L, R);
  if (drop.length + add.length > 4) return null;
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
    // special: dup Pne via 133
    if (/Pne/.test(a) && split(cur).some((x) => kk(x) === kk(a))) {
      const A = split(cur);
      const i = A.findIndex((x) => kk(x) === kk(a));
      const n = A.slice();
      n.splice(i + 1, 0, a);
      if (go(join(n))) continue;
    }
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
    const m = greedyReorder(thm, hyp, cur, R, 300);
    if (!m) return null;
    for (const x of m) if (!go(x)) return null;
    if (fp(cur) !== fp(R) && !go(R)) return null;
  }
  return path.filter((p) => fp(p) !== fp(R));
}

function findPath(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  if (hop(thm, L, R, hyp)) return [];
  for (const a of [
    () => greedyReorder(thm, hyp, L, R),
    () => pathUnfoldIsCpo(thm, hyp, L, R),
    () => pathDupPneBridge(thm, hyp, L, R),
    () => pathOneAtom(thm, hyp, L, R),
  ]) {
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
      if (ok && (fp(cur) === fp(R) || hop(thm, cur, R, hyp))) return p;
    } catch {
      /* */
    }
  }
  return null;
}

function syncTex(steps: string[]) {
  const TEX = 'src/data/theorems/Recursive_Function_Rcpo.tex';
  let tex = fs.readFileSync(TEX, 'utf8');
  const marker = 'i_1 \\Pne i_2, r_1 \\Pne r_2, Rcpo(i_1;r_{10}), Rcpo(i_2;r_{20}), \\Rq \\sim, r_1 \\Pne r_2,';
  const mi = tex.indexOf(marker);
  if (mi < 0) throw new Error('marker');
  const mathBegin = tex.indexOf('\\begin{math}', mi);
  const mathEnd = tex.indexOf('\\end{math}', mathBegin);
  let body = tex.slice(mathBegin + '\\begin{math}'.length, mathEnd);
  const p2 = body.search(/premise\s*(?:\\;)?\s*2\s*:/);
  const concl = body.search(/conclusion\s*:/);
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
}

function main() {
  const thm = 82;
  const hyp = hypFor(thm, 0);
  const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
  const key = Object.keys(ind.proofs).find((k: string) => k.startsWith('Recursive_Function_Rcpo::82::'))!;
  let steps: string[] = ind.proofs[key][0].then.map((s: string) => fp(String(s).replace(/i _2/g, 'i_2')));

  // Special: replace Pu sandwich 115..125 with dup-Pne bridge if present
  {
    const fi = steps.findIndex((_, i) => i + 1 < steps.length && !hop(thm, steps[i]!, steps[i + 1]!, hyp));
    // find add-Pu fail followed later by drop-Pu fail
    let addI = -1,
      dropI = -1;
    for (let i = 0; i < steps.length - 1; i++) {
      if (hop(thm, steps[i]!, steps[i + 1]!, hyp)) continue;
      const d = msDiff(split(steps[i]!), split(steps[i + 1]!));
      if (d.add.some((x) => /\\Pu/.test(x) && !/nPu/.test(x))) addI = i;
      if (addI >= 0 && d.drop.some((x) => /\\Pu/.test(x) && !/nPu/.test(x))) {
        dropI = i;
        break;
      }
    }
    if (addI >= 0 && dropI >= 0) {
      const L = steps[addI]!;
      const R = steps[dropI + 1]!;
      console.log('Pu sandwich', addI, '..', dropI, 'bridge to', dropI + 1);
      // Target R should be same multiset as L + maybe extra Pne, no Pu
      const d = msDiff(split(L), split(R));
      console.log('bridge diff', d);
      const p = pathDupPneBridge(thm, hyp, L, R) || findPath(thm, hyp, L, R);
      if (p) {
        console.log('bridge ok', p.length);
        steps = [...steps.slice(0, addI + 1), ...p.map(fp), ...steps.slice(dropI + 1)];
      } else console.log('bridge FAIL');
    }
  }

  let changed = true,
    round = 0;
  while (changed && round++ < 40) {
    changed = false;
    for (let i = 0; i < steps.length - 1; i++) {
      if (hop(thm, steps[i]!, steps[i + 1]!, hyp)) continue;
      console.log('fail', i, msDiff(split(steps[i]!), split(steps[i + 1]!)));
      const mids = findPath(thm, hyp, steps[i]!, steps[i + 1]!);
      if (!mids) {
        console.log('  NO PATH');
        continue;
      }
      console.log('  +', mids.length);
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
  execSync('node scripts/extract-induction.js && node scripts/extract-proof-steps.js', { stdio: 'inherit' });
  dumpFails(82, 'then');
}

main();
