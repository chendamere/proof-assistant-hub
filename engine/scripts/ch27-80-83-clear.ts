/**
 * Clear Recursive_Function_Rcpo thms 80–83 via mid-path patterns:
 * - IsCpo unfold / derived reorder / fold
 * - connectivity-196 + 193 for Pc/Ps
 * - nsiin In Ps ↔ In Pn
 * - one-atom add/drop search
 * - gradual adjacent bubbles
 */
import fs from 'fs';
import { just, fingerprint as fp, ensure, stepsFor, hypFor, dumpFails, Hyp } from './ch27-lab';
import { matchesIndependentItemReorder } from '../src/inferenceRules/caseFocus';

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
  const tokA = new Map<string, string>(),
    tokB = new Map<string, string>();
  for (const x of A) {
    ca.set(kk(x), (ca.get(kk(x)) ?? 0) + 1);
    tokA.set(kk(x), x);
  }
  for (const x of B) {
    cb.set(kk(x), (cb.get(kk(x)) ?? 0) + 1);
    tokB.set(kk(x), x);
  }
  const drop: string[] = [],
    add: string[] = [];
  for (const [k, n] of ca) for (let i = 0; i < n - (cb.get(k) ?? 0); i++) drop.push(tokA.get(k)!);
  for (const [k, n] of cb) for (let i = 0; i < n - (ca.get(k) ?? 0); i++) add.push(tokB.get(k)!);
  return { drop, add };
}

function parseIsCpo(tok: string): { i: string; r: string } | null {
  const m = tok.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
  return m ? { i: m[1]!.trim(), r: m[2]!.trim() } : null;
}

function unfoldIsCpo(items: string[], idx: number): string[] {
  const p = parseIsCpo(items[idx]!);
  if (!p) throw new Error('not IsCpo');
  const n = items.slice();
  n.splice(idx, 1, `${p.i} \\nPc ${p.r}`, `${p.r} \\Pu`);
  return n;
}

function foldIsCpo(items: string[], i: string, r: string): string[] | null {
  const nPc = `${kk(i)}\\nPc${kk(r)}`;
  const pu = `${kk(r)}\\Pu`;
  const a = items.map(kk);
  const i1 = a.indexOf(nPc);
  const i2 = a.indexOf(pu);
  if (i1 < 0 || i2 < 0) return null;
  // Prefer adjacent fold: nPc then Pu
  if (i2 === i1 + 1) {
    const n = items.slice();
    n.splice(i1, 2, `IsCpo(${i};${r})`);
    return n;
  }
  if (i1 === i2 + 1) {
    const n = items.slice();
    n.splice(i2, 2, `IsCpo(${i};${r})`);
    return n;
  }
  return null;
}

type Go = (next: string, lab: string) => void;

function buildPath(
  thm: number,
  hyp: Hyp,
  L: string,
  R: string,
  fn: (go: Go, cur: () => string) => void
): string[] | null {
  let cur = L;
  const path: string[] = [];
  try {
    const go: Go = (next, lab) => {
      const j = hop(thm, cur, next, hyp);
      if (!j) throw new Error(`FAIL ${lab}`);
      cur = fp(next);
      path.push(cur);
    };
    fn(go, () => cur);
    if (fp(cur) !== fp(R)) {
      const j = hop(thm, cur, R, hyp);
      if (!j) throw new Error('FAIL final');
      path.push(fp(R));
    }
  } catch {
    return null;
  }
  // exclude final R
  if (path.length && fp(path[path.length - 1]!) === fp(R)) return path.slice(0, -1);
  return path;
}

function bubbleToward(thm: number, hyp: Hyp, go: Go, cur: () => string, target: string, max = 80) {
  let guard = 0;
  while (fp(cur()) !== fp(target) && guard++ < max) {
    const A = split(cur());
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
      if (p0 != null && p1 != null && p0 > p1) {
        const n = A.slice();
        [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
        const next = join(n);
        if (!hop(thm, cur(), next, hyp)) continue;
        go(next, `swap${i}`);
        swapped = true;
        break;
      }
    }
    if (!swapped) {
      // try any improving adjacent swap
      const score = (e: string) => {
        const X = split(e).map(kk);
        const Y = B.map(kk);
        let s = 0;
        for (let i = 0; i < Math.max(X.length, Y.length); i++) if (X[i] !== Y[i]) s++;
        return s;
      };
      let best: string | null = null;
      let bestS = score(cur());
      for (let i = 0; i + 1 < A.length; i++) {
        const n = A.slice();
        [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
        const next = join(n);
        if (!hop(thm, cur(), next, hyp)) continue;
        const sc = score(next);
        if (sc < bestS) {
          bestS = sc;
          best = next;
        }
      }
      if (!best) break;
      go(best, 'improve');
    }
  }
}

/** Reorder via IsCpo unfold → derived/bubble → fold */
function pathReorderIsCpo(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  return buildPath(thm, hyp, L, R, (go, cur) => {
    // Unfold each IsCpo on L that also exists on R (by identity)
    const need = split(R).filter((x) => parseIsCpo(x));
    const unfolded: Array<{ i: string; r: string }> = [];
    for (const tok of need) {
      const p = parseIsCpo(tok)!;
      const A = split(cur());
      const idx = A.findIndex((x) => kk(x) === kk(tok));
      if (idx < 0) continue;
      go(join(unfoldIsCpo(A, idx)), `unfold ${kk(tok)}`);
      unfolded.push(p);
    }
    // Also unfold IsCpos only on L (being moved as unfolded)
    for (;;) {
      const A = split(cur());
      const idx = A.findIndex((x) => parseIsCpo(x));
      if (idx < 0) break;
      const p = parseIsCpo(A[idx]!)!;
      go(join(unfoldIsCpo(A, idx)), `unfold-extra ${kk(A[idx]!)}`);
      unfolded.push(p);
    }
    // Target with all IsCpo unfolded
    let target = R;
    {
      let T = split(R);
      for (let i = 0; i < T.length; ) {
        if (parseIsCpo(T[i]!)) {
          T = unfoldIsCpo(T, i);
        } else i++;
      }
      target = join(T);
    }
    // Prefer single derived hop
    if (hop(thm, cur(), target, hyp)) {
      go(target, 'derived-reorder');
    } else {
      bubbleToward(thm, hyp, go, cur, target, 100);
      if (fp(cur()) !== fp(target)) {
        if (hop(thm, cur(), target, hyp)) go(target, 'derived-final');
        else throw new Error('reorder stuck');
      }
    }
    // Fold IsCpos back to match R
    for (const p of unfolded) {
      // bubble nPc and Pu adjacent then fold
      let guard = 0;
      while (guard++ < 40) {
        const A = split(cur());
        const folded = foldIsCpo(A, p.i, p.r);
        if (folded && hop(thm, cur(), join(folded), hyp)) {
          go(join(folded), `fold IsCpo(${p.i};${p.r})`);
          break;
        }
        // bubble nPc toward Pu
        const a = A.map(kk);
        const i1 = a.indexOf(`${kk(p.i)}\\nPc${kk(p.r)}`);
        const i2 = a.indexOf(`${kk(p.r)}\\Pu`);
        if (i1 < 0 || i2 < 0) throw new Error('missing unfold parts');
        if (Math.abs(i1 - i2) === 1) throw new Error('adjacent but fold fail');
        if (i1 < i2) {
          const n = A.slice();
          [n[i1], n[i1 + 1]] = [n[i1 + 1]!, n[i1]!];
          go(join(n), 'bubble nPc right');
        } else {
          const n = A.slice();
          [n[i1 - 1], n[i1]] = [n[i1]!, n[i1 - 1]!];
          go(join(n), 'bubble nPc left');
        }
      }
    }
    bubbleToward(thm, hyp, go, cur, R, 40);
  });
}

/** Add Ps alongside Pc via 196rev + 193 */
function pathAddPs(thm: number, hyp: Hyp, L: string, R: string, psTok: string): string[] | null {
  const m = psTok.match(/^(.+?)\\Ps\s+(.+)$/);
  if (!m) return null;
  const i = m[1]!.trim();
  const j = m[2]!.trim();
  const pc = `${i} \\Pc ${j}`;
  const ps = `${i} \\Ps ${j}`;
  const puI = `${i} \\Pu`;
  const puJ = `${j} \\Pu`;
  return buildPath(thm, hyp, L, R, (go, cur) => {
    // First ensure we have Pc and both Pu
    const have = (tok: string) => split(cur()).some((x) => kk(x) === kk(tok));
    if (!have(pc) || !have(puI) || !have(puJ)) throw new Error('missing Pc/Pu');
    // Bubble to order: ... PuI, PuJ, Pc ... (or PuJ, PuI, Pc)
    const arrange = join(
      (() => {
        const A = split(cur()).filter((x) => kk(x) !== kk(pc) && kk(x) !== kk(puI) && kk(x) !== kk(puJ));
        // put PuI, PuJ, Pc at front of remaining? Better: take current, move three together
        return split(cur());
      })()
    );
    void arrange;
    // Move PuI, PuJ, Pc to be consecutive
    const targetOrder = [puI, puJ, pc];
    // Build a state with those three consecutive at the position of the leftmost of them
    {
      let guard = 0;
      while (guard++ < 60) {
        const A = split(cur());
        const idxs = targetOrder.map((t) => A.findIndex((x) => kk(x) === kk(t)));
        if (idxs.some((x) => x < 0)) throw new Error('lost tok');
        const min = Math.min(...idxs);
        const max = Math.max(...idxs);
        if (max - min === 2 && new Set(idxs).size === 3) {
          // check order is Pu*, Pu*, Pc permutation with Pc last
          const slice = A.slice(min, max + 1).map(kk);
          if (slice[2] === kk(pc) && slice.includes(kk(puI)) && slice.includes(kk(puJ))) break;
        }
        // bubble Pc toward after the two Pus: first gather Pus left of Pc
        const iPc = A.findIndex((x) => kk(x) === kk(pc));
        // find a Pu that should be left of Pc but is right
        let moved = false;
        for (const pu of [puI, puJ]) {
          const iPu = A.findIndex((x) => kk(x) === kk(pu));
          if (iPu > iPc) {
            // swap Pc right
            const n = A.slice();
            [n[iPc], n[iPc + 1]] = [n[iPc + 1]!, n[iPc]!];
            if (hop(thm, cur(), join(n), hyp)) {
              go(join(n), 'Pc right');
              moved = true;
              break;
            }
          } else if (iPu < iPc - 1) {
            // swap Pu right toward Pc
            const n = A.slice();
            [n[iPu], n[iPu + 1]] = [n[iPu + 1]!, n[iPu]!];
            if (hop(thm, cur(), join(n), hyp)) {
              go(join(n), 'Pu right');
              moved = true;
              break;
            }
          }
        }
        if (!moved) {
          // try IsCpo unfold if blocking
          const ii = A.findIndex((x) => parseIsCpo(x));
          if (ii >= 0) {
            go(join(unfoldIsCpo(A, ii)), 'unfold-block');
            continue;
          }
          throw new Error('cannot gather Pu Pu Pc');
        }
      }
    }
    // 196rev Pc->Ps
    {
      const A = split(cur());
      const iPc = A.findIndex((x) => kk(x) === kk(pc));
      const n = A.slice();
      n[iPc] = ps;
      go(join(n), '196rev');
    }
    // 193 add Pc after Ps
    {
      const A = split(cur());
      const iPs = A.findIndex((x) => kk(x) === kk(ps));
      const n = A.slice();
      n.splice(iPs + 1, 0, pc);
      go(join(n), '193addPc');
    }
    // Fold any unfolded IsCpo if R has them
    for (;;) {
      const A = split(cur());
      let folded = false;
      for (const tok of split(R)) {
        const p = parseIsCpo(tok);
        if (!p) continue;
        if (A.some((x) => kk(x) === kk(tok))) continue;
        const f = foldIsCpo(A, p.i, p.r);
        if (f && hop(thm, cur(), join(f), hyp)) {
          go(join(f), 'fold');
          folded = true;
          break;
        }
      }
      if (!folded) break;
    }
    if (hop(thm, cur(), R, hyp)) go(R, 'toR');
    else {
      // try unfold path reorder
      const mids = pathReorderIsCpo(thm, hyp, cur(), R);
      if (!mids) throw new Error('cannot reach R after Ps');
      for (const m of mids) go(m, 'reord');
      go(R, 'toR2');
    }
  });
}

function pathNsiin(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  // Replace In Ps X with In Pn X or vice versa, with optional reorder
  return buildPath(thm, hyp, L, R, (go, cur) => {
    const A = split(cur());
    const B = split(R);
    const { drop, add } = msDiff(A, B);
    const dIn = drop.find((x) => /^\\In\s+\\P[sn]\s+/.test(x));
    const aIn = add.find((x) => /^\\In\s+\\P[sn]\s+/.test(x));
    if (!dIn || !aIn) throw new Error('no In swap');
    // Replace in place
    const idx = A.findIndex((x) => kk(x) === kk(dIn));
    const n = A.slice();
    n[idx] = aIn;
    if (hop(thm, cur(), join(n), hyp)) go(join(n), 'nsiin');
    else throw new Error('nsiin fail');
    if (fp(cur()) !== fp(R)) {
      if (hop(thm, cur(), R, hyp)) go(R, 'toR');
      else {
        const m = pathReorderIsCpo(thm, hyp, cur(), R);
        if (!m) {
          bubbleToward(thm, hyp, go, cur, R, 60);
          if (fp(cur()) !== fp(R) && hop(thm, cur(), R, hyp)) go(R, 'toR');
          if (fp(cur()) !== fp(R)) throw new Error('nsiin reorder');
        } else {
          for (const x of m) go(x, 're');
          go(R, 'toR');
        }
      }
    }
  });
}

function pathOneAtom(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  const A = split(L);
  const B = split(R);
  const { drop, add } = msDiff(A, B);
  // single add
  if (drop.length === 0 && add.length === 1) {
    const tok = add[0]!;
    for (let pos = 0; pos <= A.length; pos++) {
      const n = A.slice();
      n.splice(pos, 0, tok);
      if (fp(join(n)) === fp(R) && hop(thm, L, join(n), hyp)) return []; // direct? shouldn't happen
      if (!hop(thm, L, join(n), hyp)) continue;
      // then reorder to R
      const mids = buildPath(thm, hyp, join(n), R, (go, cur) => {
        if (hop(thm, cur(), R, hyp)) go(R, 'd');
        else {
          const p = pathReorderIsCpo(thm, hyp, cur(), R);
          if (!p) {
            bubbleToward(thm, hyp, go, cur, R, 60);
            if (fp(cur()) !== fp(R)) throw new Error('x');
          } else {
            for (const x of p) go(x, 'r');
            go(R, 'd');
          }
        }
      });
      if (mids) return [fp(join(n)), ...mids];
    }
  }
  // single drop
  if (add.length === 0 && drop.length === 1) {
    const tok = drop[0]!;
    const idx = A.findIndex((x) => kk(x) === kk(tok));
    if (idx >= 0) {
      const n = A.slice();
      n.splice(idx, 1);
      if (hop(thm, L, join(n), hyp)) {
        const mids = buildPath(thm, hyp, join(n), R, (go, cur) => {
          if (hop(thm, cur(), R, hyp)) go(R, 'd');
          else {
            bubbleToward(thm, hyp, go, cur, R, 60);
            if (fp(cur()) !== fp(R) && !hop(thm, cur(), R, hyp)) throw new Error('x');
            if (fp(cur()) !== fp(R)) go(R, 'd');
          }
        });
        if (mids) return [fp(join(n)), ...mids];
      }
    }
  }
  // single replace
  if (drop.length === 1 && add.length === 1) {
    const from = drop[0]!,
      to = add[0]!;
    const idx = A.findIndex((x) => kk(x) === kk(from));
    if (idx >= 0) {
      const n = A.slice();
      n[idx] = to;
      if (hop(thm, L, join(n), hyp)) {
        const mids = buildPath(thm, hyp, join(n), R, (go, cur) => {
          if (hop(thm, cur(), R, hyp)) go(R, 'd');
          else {
            bubbleToward(thm, hyp, go, cur, R, 60);
            if (fp(cur()) !== fp(R)) throw new Error('x');
          }
        });
        if (mids) return [fp(join(n)), ...mids];
      }
    }
  }
  return null;
}

/** Transfer i nPc r → j nPc r along i Ps j / IsCpo(i;r) via rcpo-1/7 */
function pathTransferNpc(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  const A = split(L),
    B = split(R);
  const { drop, add } = msDiff(A, B);
  if (drop.length !== 1 || add.length !== 1) return null;
  const dm = drop[0]!.match(/^(.+?)\\nPc\s+(.+)$/);
  const am = add[0]!.match(/^(.+?)\\nPc\s+(.+)$/);
  if (!dm || !am || kk(dm[2]!) !== kk(am[2]!)) return null;
  const i = dm[1]!.trim();
  const j = am[1]!.trim();
  const r = dm[2]!.trim();
  const ps = `${i} \\Ps ${j}`;
  if (!A.some((x) => kk(x) === kk(ps))) return null;
  if (!A.some((x) => kk(x) === kk(`IsCpo(${i};${r})`))) return null;
  return buildPath(thm, hyp, L, R, (go, cur) => {
    // drop i nPc r
    {
      const a = split(cur());
      a.splice(
        a.findIndex((x) => kk(x) === kk(`${i} \\nPc ${r}`)),
        1
      );
      go(join(a), 'drop nPc');
    }
    // IsCpo i → j
    {
      const a = split(cur());
      a[a.findIndex((x) => kk(x) === kk(`IsCpo(${i};${r})`))] = `IsCpo(${j};${r})`;
      go(join(a), 'IsCpo->j');
    }
    // add j nPc r
    {
      const a = split(cur());
      const iIs = a.findIndex((x) => kk(x) === kk(`IsCpo(${j};${r})`));
      a.splice(iIs + 1, 0, `${j} \\nPc ${r}`);
      if (hop(thm, cur(), join(a), hyp)) go(join(a), 'add nPc');
      else {
        let ok = false;
        for (let p = 0; p <= split(cur()).length; p++) {
          const n = split(cur());
          n.splice(p, 0, `${j} \\nPc ${r}`);
          if (hop(thm, cur(), join(n), hyp)) {
            go(join(n), 'add nPc');
            ok = true;
            break;
          }
        }
        if (!ok) throw new Error('add nPc');
      }
    }
    // IsCpo j → i
    {
      const a = split(cur());
      a[a.findIndex((x) => kk(x) === kk(`IsCpo(${j};${r})`))] = `IsCpo(${i};${r})`;
      go(join(a), 'IsCpo->i');
    }
    if (fp(cur()) !== fp(R)) {
      if (hop(thm, cur(), R, hyp)) go(R, 'toR');
      else {
        bubbleToward(thm, hyp, go, cur, R, 40);
        if (fp(cur()) !== fp(R)) throw new Error('transfer reorder');
      }
    }
  });
}

/** Drop i Ps j when i Pc j present: arrange Pu Pu Ps Pc → drop Pc → 196 */
function pathDropPs(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  const A = split(L),
    B = split(R);
  const { drop, add } = msDiff(A, B);
  if (add.length !== 0 || drop.length !== 1) return null;
  const dm = drop[0]!.match(/^(.+?)\\Ps\s+(.+)$/);
  if (!dm || /\\nPs/.test(drop[0]!)) return null;
  const i = dm[1]!.trim();
  const j = dm[2]!.trim();
  const pc = `${i} \\Pc ${j}`;
  const ps = `${i} \\Ps ${j}`;
  const puI = `${i} \\Pu`;
  const puJ = `${j} \\Pu`;
  if (!A.some((x) => kk(x) === kk(pc))) return null;
  if (!A.some((x) => kk(x) === kk(puI)) || !A.some((x) => kk(x) === kk(puJ))) return null;
  return buildPath(thm, hyp, L, R, (go, cur) => {
    // arrange to PuI, PuJ, Ps, Pc (consecutive)
    let guard = 0;
    while (guard++ < 50) {
      const a = split(cur());
      const i1 = a.findIndex((x) => kk(x) === kk(puI));
      const i2 = a.findIndex((x) => kk(x) === kk(puJ));
      const iPs = a.findIndex((x) => kk(x) === kk(ps));
      const iPc = a.findIndex((x) => kk(x) === kk(pc));
      const slice = [i1, i2, iPs, iPc];
      if (slice.some((x) => x < 0)) throw new Error('lost');
      const min = Math.min(...slice);
      const max = Math.max(...slice);
      const order = a.slice(min, max + 1).map(kk);
      if (
        max - min === 3 &&
        order[0] === kk(puI) &&
        order[1] === kk(puJ) &&
        order[2] === kk(ps) &&
        order[3] === kk(pc)
      )
        break;
      // bubble toward that relative order greedily
      let moved = false;
      for (let k = 0; k + 1 < a.length; k++) {
        const n = a.slice();
        [n[k], n[k + 1]] = [n[k + 1]!, n[k]!];
        const next = join(n);
        if (!hop(thm, cur(), next, hyp)) continue;
        // score: positions of the four relative to ideal
        const score = (expr: string) => {
          const X = split(expr);
          const p = (t: string) => X.findIndex((x) => kk(x) === kk(t));
          const ps_ = [p(puI), p(puJ), p(ps), p(pc)];
          if (ps_.some((x) => x < 0)) return 999;
          let s = Math.max(...ps_) - Math.min(...ps_);
          // prefer PuI before PuJ before Ps before Pc
          if (!(p(puI) < p(puJ))) s += 5;
          if (!(p(puJ) < p(ps))) s += 5;
          if (!(p(ps) < p(pc))) s += 5;
          return s;
        };
        if (score(next) < score(cur())) {
          go(next, `arr ${k}`);
          moved = true;
          break;
        }
      }
      if (!moved) throw new Error('cannot arrange for drop Ps');
    }
    // drop Pc
    {
      const a = split(cur());
      a.splice(
        a.findIndex((x) => kk(x) === kk(pc)),
        1
      );
      go(join(a), '193dropPc');
    }
    // 196 Ps->Pc
    {
      const a = split(cur());
      a[a.findIndex((x) => kk(x) === kk(ps))] = pc;
      go(join(a), '196');
    }
    if (fp(cur()) !== fp(R)) {
      if (hop(thm, cur(), R, hyp)) go(R, 'toR');
      else {
        bubbleToward(thm, hyp, go, cur, R, 40);
        if (fp(cur()) !== fp(R) && hop(thm, cur(), R, hyp)) go(R, 'toR');
        if (fp(cur()) !== fp(R)) {
          const p = pathReorderIsCpo(thm, hyp, cur(), R);
          if (!p) throw new Error('dropPs reorder');
          for (const m of p) go(m, 're');
          go(R, 'toR');
        }
      }
    }
  });
}

function findMids(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  if (hop(thm, L, R, hyp)) return [];
  const A = split(L),
    B = split(R);
  const { drop, add } = msDiff(A, B);
  const isReorder = drop.length === 0 && add.length === 0;

  // Reorder
  if (isReorder) {
    if (matchesIndependentItemReorder(ensure(L), ensure(R)) && hop(thm, L, R, hyp)) return [];
    const p = pathReorderIsCpo(thm, hyp, L, R);
    if (p) return p;
    const bub = buildPath(thm, hyp, L, R, (go, cur) => {
      bubbleToward(thm, hyp, go, cur, R, 100);
      if (fp(cur()) !== fp(R)) throw new Error('bub');
    });
    if (bub) return bub;
  }

  // Transfer nPc along Ps/IsCpo
  {
    const p = pathTransferNpc(thm, hyp, L, R);
    if (p) return p;
  }

  // Drop Ps
  {
    const p = pathDropPs(thm, hyp, L, R);
    if (p) return p;
  }

  // Add Ps
  const addPs = add.find((x) => /\\Ps\s+/.test(x) && !/\\nPs/.test(x));
  if (addPs && A.some((x) => kk(x) === kk(addPs).replace('\\Ps', '\\Pc'))) {
    const p = pathAddPs(thm, hyp, L, R, addPs);
    if (p) return p;
  }

  // nsiin
  if (
    drop.some((x) => /^\\In\s+\\P[sn]/.test(x)) &&
    add.some((x) => /^\\In\s+\\P[sn]/.test(x))
  ) {
    const p = pathNsiin(thm, hyp, L, R);
    if (p) return p;
  }

  // one-atom
  const p1 = pathOneAtom(thm, hyp, L, R);
  if (p1) return p1;

  // fallback: unfold IsCpo then retry one-atom / reorder
  if (A.some((x) => parseIsCpo(x))) {
    const p = pathReorderIsCpo(thm, hyp, L, R);
    if (p) return p;
  }

  return null;
}

function clearPart(thm: number, part: 'base' | 'then' | 'flat', proofIdx: number) {
  const hyp = part === 'then' ? hypFor(thm, proofIdx) : null;
  let steps =
    part === 'flat' ? stepsFor(thm, 'flat').map(fp) : stepsFor(thm, part, proofIdx).map(fp);
  const brief: string[] = [];
  for (let pass = 0; pass < 80; pass++) {
    const fails: number[] = [];
    for (let i = 0; i + 1 < steps.length; i++) {
      if (!hop(thm, steps[i]!, steps[i + 1]!, hyp)) fails.push(i);
    }
    if (fails.length === 0) {
      writeSteps(thm, part, proofIdx, steps);
      return { ok: true, brief, remaining: [] as number[] };
    }
    let progressed = false;
    for (const i of [...fails].sort((a, b) => b - a)) {
      const mids = findMids(thm, hyp, steps[i]!, steps[i + 1]!);
      if (!mids) {
        brief.push(`${part}${proofIdx}:${i}?`);
        continue;
      }
      brief.push(`${part}${proofIdx}:${i}+${mids.length}`);
      steps.splice(i + 1, 0, ...mids.map(fp));
      progressed = true;
      break;
    }
    if (!progressed) {
      writeSteps(thm, part, proofIdx, steps);
      const rem: number[] = [];
      for (let i = 0; i + 1 < steps.length; i++) {
        if (!hop(thm, steps[i]!, steps[i + 1]!, hyp)) rem.push(i);
      }
      return { ok: false, brief, remaining: rem };
    }
  }
  writeSteps(thm, part, proofIdx, steps);
  return { ok: false, brief, remaining: [-1] };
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
  }
}

const jobs: Array<{ thm: number; part: 'base' | 'then' | 'flat'; idx: number }> = [
  { thm: 80, part: 'base', idx: 0 },
  { thm: 80, part: 'then', idx: 0 },
  { thm: 80, part: 'base', idx: 1 },
  { thm: 80, part: 'then', idx: 1 },
  { thm: 81, part: 'base', idx: 0 },
  { thm: 81, part: 'then', idx: 0 },
  { thm: 82, part: 'flat', idx: 0 },
  { thm: 83, part: 'base', idx: 0 },
  { thm: 83, part: 'then', idx: 0 },
];

for (const j of jobs) {
  console.log(`\n######## ${j.thm} ${j.part} p${j.idx} ########`);
  const r = clearPart(j.thm, j.part, j.idx);
  console.log(r.ok ? 'OK' : `FAIL remaining=${r.remaining.join(',')}`);
  console.log('mids:', r.brief.join(', '));
  if (j.part === 'flat') dumpFails(j.thm, 'flat');
  else dumpFails(j.thm, j.part, j.idx);
}
