/**
 * Find mid-path hops for Function_Cpo theorems 35 and 38.
 * Soft ebn (thm-empty-branch-null) is not a justification.
 */
import fs from 'fs';
import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { ensure, indexFor } from './ch26-lab';
import { checkInferenceRules } from '../src/inferenceRules';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

type Rule = { id: string; leftSide: string; rightSide: string };
const LIB = [...axioms, ...definitions, ...theorems] as Rule[];

type Hyp = { leftSide: string; rightSide: string } | null;

const data = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8')) as {
  proofs: Record<
    string,
    { base: string[]; then: string[]; hypothesis: { left: string; right: string } | null }[]
  >;
};

function proof(n: number) {
  const key = Object.keys(data.proofs).find((k) => k.startsWith(`Function_Cpo::${n}::`));
  if (!key) throw new Error('no proof ' + n);
  return data.proofs[key]![0]!;
}

const kk = (s: string) => s.replace(/\s+/g, '');
const fp = (s: string) => kk(ensure(s));

function splitTop(expr: string): string[] {
  const items: string[] = [];
  let depth = 0;
  let start = 0;
  const s = ensure(expr);
  for (let i = 0; i < s.length; i++) {
    const c = s[i]!;
    if (c === '{') depth++;
    else if (c === '}') depth--;
    else if (c === ',' && depth === 0) {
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

function splitBb(item: string): { cond: string; t: string; f: string } | null {
  const s = item.trim();
  if (!s.startsWith('\\Bb{') && !s.startsWith('\\Blb{')) return null;
  let p = s.indexOf('{');
  const read = (): string | null => {
    if (s[p] !== '{') return null;
    const st = p + 1;
    let d = 1;
    p++;
    while (p < s.length && d > 0) {
      if (s[p] === '{') d++;
      else if (s[p] === '}') d--;
      p++;
    }
    return s.slice(st, p - 1);
  };
  const cond = read();
  const t = read();
  const f = read();
  if (cond == null || t == null || f == null) return null;
  return { cond, t, f };
}

function armItems(arm: string): string[] {
  return splitTop(arm.startsWith(',') ? arm : ',' + arm + ',');
}

function wrap(items: string[]): string {
  return items.length ? '{,' + items.join(',') + ',}' : '{,}';
}

function kindOf(item: string): string {
  return item.startsWith('\\Blb') ? '\\Blb' : '\\Bb';
}

function rebuildBb(item: string, t: string[], f: string[]): string {
  const bb = splitBb(item)!;
  return `${kindOf(item)}{${bb.cond}}${wrap(t)}${wrap(f)}`;
}

const okCache = new Map<string, string | null>();
let okCalls = 0;

function bucket(thm: number): { fast: Rule[]; conn: Rule[] } {
  const fast: Rule[] = [];
  const conn: Rule[] = [];
  for (const r of LIB) {
    if (r.id === 'thm-empty-branch-null') continue;
    const cpo = r.id.match(/^function-cpo-(\d+)-/);
    if (cpo) {
      if (parseInt(cpo[1]!, 10) < thm - 1) fast.push(r);
      continue;
    }
    if (
      r.id.startsWith('next-order-induction-') ||
      r.id.startsWith('theorems-of-node-null-comparison-5') ||
      r.id.startsWith('axioms-of-assign-operator-') ||
      r.id === 'create-copy' ||
      r.id === 'create-id' ||
      r.id.startsWith('swap-') ||
      r.id.startsWith('theorems-of-identical-node-comparison-7') ||
      r.id === 'theorems-of-insert-node-function-26-nstjtnu' ||
      r.id === 'theorems-of-insert-node-function-41-metnstj' ||
      r.id === 'theorems-of-insert-node-function-48-jnunstj' ||
      r.id === 'theorems-of-insert-node-function-49-junstj' ||
      r.id.startsWith('def-R') ||
      r.id.startsWith('thm-R') ||
      r.id.startsWith('def-Rc') ||
      r.id.startsWith('thm-Rc') ||
      r.id === 'rules-of-node-continuity-305-injini' ||
      r.id === 'rules-of-node-continuity-306-innjin'
    ) {
      fast.push(r);
      continue;
    }
    if (r.id.startsWith('rules-of-node-connectivity-')) conn.push(r);
  }
  return { fast, conn };
}

const buckets = new Map<number, { fast: Rule[]; conn: Rule[] }>();

/** level 0 derived+hyp, 1 fast library, 2 + connectivity. Never accepts soft ebn. */
function ok(thm: number, a0: string, b0: string, hyp: Hyp, level = 2): string | null {
  const A = ensure(a0);
  const B = ensure(b0);
  if (fp(A) === fp(B)) return 'identity';
  const key = `${thm}\0${level}\0${fp(A)}\0${fp(B)}\0${hyp ? fp(hyp.leftSide) : ''}`;
  if (okCache.has(key)) return okCache.get(key)!;
  okCalls++;
  let result: string | null = null;
  try {
    if (matchesDerivedBbTransition(A, B)) result = 'derived';
    if (!result && hyp) {
      const index = indexFor(thm);
      const r = checkInferenceRules(A, B, hyp.leftSide, hyp.rightSide, { dagCache: index.dagCache });
      if (r.match && (r.matchPosition?.instantiatedPatternLeft ?? hyp.leftSide).trim()) result = 'hyp';
    }
    if (!result && level >= 1) {
      const index = indexFor(thm);
      const b = buckets.get(thm) ?? bucket(thm);
      buckets.set(thm, b);
      const list = level >= 2 ? b.fast.concat(b.conn) : b.fast;
      for (const rule of list) {
        const r = checkInferenceRules(A, B, rule.leftSide, rule.rightSide, { dagCache: index.dagCache });
        if (r.match && (r.matchPosition?.instantiatedPatternLeft ?? rule.leftSide).trim()) {
          result = rule.id;
          break;
        }
      }
    }
  } catch {
    result = null;
  }
  okCache.set(key, result);
  return result;
}

function itemDist(x: string, y: string): number {
  if (kk(x) === kk(y)) return 0;
  const xb = splitBb(x);
  const yb = splitBb(y);
  if (xb && yb && kk(xb.cond) === kk(yb.cond)) {
    return distItems(armItems(xb.t), armItems(yb.t)) + distItems(armItems(xb.f), armItems(yb.f));
  }
  return 8;
}

function distItems(A: string[], B: string[]): number {
  const used = new Array(B.length).fill(false);
  let cost = 0;
  const pos: number[] = [];
  for (const x of A) {
    let best = -1;
    let bestC = 1e9;
    for (let j = 0; j < B.length; j++) {
      if (used[j]) continue;
      const c = itemDist(x, B[j]!);
      if (c < bestC) {
        bestC = c;
        best = j;
      }
    }
    if (best < 0) {
      cost += 8;
      continue;
    }
    used[best] = true;
    cost += bestC;
    pos.push(best);
  }
  for (let j = 0; j < B.length; j++) if (!used[j]) cost += 8;
  let inv = 0;
  for (let i = 0; i < pos.length; i++)
    for (let j = i + 1; j < pos.length; j++) if (pos[i]! > pos[j]!) inv++;
  return cost + inv * 0.15;
}

function dist(a: string, b: string): number {
  return distItems(splitTop(a), splitTop(b));
}

type Align = { pairs: [number, number][]; extraA: number[]; extraB: number[] };

function align(A: string[], B: string[]): Align {
  const usedB = new Array(B.length).fill(false);
  const pairs: [number, number][] = [];
  const extraA: number[] = [];
  for (let i = 0; i < A.length; i++) {
    let found = -1;
    for (let j = 0; j < B.length; j++) {
      if (!usedB[j] && kk(A[i]!) === kk(B[j]!)) {
        found = j;
        break;
      }
    }
    if (found < 0) {
      const ca = splitBb(A[i]!);
      if (ca) {
        for (let j = 0; j < B.length; j++) {
          if (usedB[j]) continue;
          const cb = splitBb(B[j]!);
          if (cb && kk(ca.cond) === kk(cb.cond)) {
            found = j;
            break;
          }
        }
      }
    }
    if (found < 0) extraA.push(i);
    else {
      usedB[found] = true;
      pairs.push([i, found]);
    }
  }
  const extraB: number[] = [];
  for (let j = 0; j < B.length; j++) if (!usedB[j]) extraB.push(j);
  return { pairs, extraA, extraB };
}

function neighbors(cur: string, goal: string): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  const add = (items: string[]) => {
    const e = join(items);
    const f = fp(e);
    if (seen.has(f) || f === fp(cur)) return;
    seen.add(f);
    out.push(e);
  };
  walk(splitTop(cur), splitTop(goal), add);
  return out;
}

function walk(A: string[], B: string[], add: (items: string[]) => void) {
  const { pairs, extraA, extraB } = align(A, B);
  const pos = new Map<number, number>();
  for (const [i, j] of pairs) pos.set(i, j);

  // Adjacent inversion swaps of aligned atoms.
  for (let i = 0; i < A.length - 1; i++) {
    const pi = pos.get(i);
    const pj = pos.get(i + 1);
    if (pi == null || pj == null || pi < pj) continue;
    const n = A.slice();
    const tmp = n[i]!;
    n[i] = n[i + 1]!;
    n[i + 1] = tmp;
    add(n);
  }

  // Delete one extra atom.
  for (const i of extraA) {
    add([...A.slice(0, i), ...A.slice(i + 1)]);
  }

  // Insert one missing atom after its goal-left neighbor when that neighbor is present.
  for (const j of extraB) {
    const atom = B[j]!;
    let anchor = -1;
    for (let t = j - 1; t >= 0; t--) {
      const hit = A.findIndex((x) => kk(x) === kk(B[t]!));
      if (hit >= 0) {
        anchor = hit;
        break;
      }
    }
    const n = A.slice();
    n.splice(anchor + 1, 0, atom);
    add(n);
    // Also insert at the goal index when it differs.
    if (anchor + 1 !== j && j <= A.length) {
      const n2 = A.slice();
      n2.splice(j, 0, atom);
      add(n2);
    }
  }

  // Replace one extra with one missing (Pc↔Ps, Cpo(r) rename, …).
  if (extraA.length && extraB.length && extraA.length <= 4 && extraB.length <= 4) {
    for (const i of extraA) {
      for (const j of extraB) {
        const n = A.slice();
        n[i] = B[j]!;
        add(n);
      }
    }
  }

  // Arm edits and pull/push on aligned Bbs.
  for (const [i, j] of pairs) {
    if (kk(A[i]!) === kk(B[j]!)) continue;
    const la = splitBb(A[i]!);
    const lb = splitBb(B[j]!);
    if (!la || !lb) continue;
    const lt = armItems(la.t);
    const lf = armItems(la.f);
    const rt = armItems(lb.t);
    const rf = armItems(lb.f);
    const subAddT = (items: string[]) => {
      const n = A.slice();
      n[i] = rebuildBb(A[i]!, items, lf);
      add(n);
    };
    const subAddF = (items: string[]) => {
      const n = A.slice();
      n[i] = rebuildBb(A[i]!, lt, items);
      add(n);
    };
    if (kk(la.t) !== kk(lb.t)) walk(lt, rt, subAddT);
    if (kk(la.f) !== kk(lb.f)) walk(lf, rf, subAddF);

    // Pull one shared arm prefix out, immediately before the Bb.
    if (lt.length && lf.length && kk(lt[0]!) === kk(lf[0]!)) {
      const n = A.slice();
      n.splice(i, 0, lt[0]!);
      n[i + 1] = rebuildBb(A[i]!, lt.slice(1), lf.slice(1));
      add(n);
    }
    // Pull one shared arm suffix out, immediately after the Bb.
    if (lt.length && lf.length && kk(lt[lt.length - 1]!) === kk(lf[lf.length - 1]!)) {
      const n = A.slice();
      n[i] = rebuildBb(A[i]!, lt.slice(0, -1), lf.slice(0, -1));
      n.splice(i + 1, 0, lt[lt.length - 1]!);
      add(n);
    }
  }

  // Push the atom immediately before a Bb into both arms.
  for (let i = 0; i < A.length; i++) {
    if (!splitBb(A[i]!) || i === 0) continue;
    const bb = splitBb(A[i]!)!;
    const atom = A[i - 1]!;
    if (splitBb(atom)) continue;
    const n = A.slice();
    n.splice(i - 1, 1);
    const t = armItems(bb.t);
    const f = armItems(bb.f);
    n[i - 1] = rebuildBb(A[i]!, [atom, ...t], [atom, ...f]);
    add(n);
  }

  // nsiin prep and fire, at this level only (also reached via arm walk).
  nsiinMoves(A, add);
  duplexMoves(A, B, add);
}

function nsiinMoves(A: string[], add: (items: string[]) => void) {
  const inPs = /^\\In \\Ps ([A-Za-z][A-Za-z0-9_]*)$/;
  const inPn = /^\\In \\Pn ([A-Za-z][A-Za-z0-9_]*)$/;
  const on = /^([A-Za-z][A-Za-z0-9_]*) \\On$/;
  for (let i = 0; i < A.length; i++) {
    const ps = A[i]!.match(inPs);
    const pn = A[i]!.match(inPn);
    if (ps) {
      const v = ps[1]!;
      const j = A.findIndex((x, t) => t !== i && x.match(on)?.[1] === v);
      if (j < 0) continue;
      if (j === i + 1) {
        const n = A.slice();
        n.splice(i, 2, `${v} \\On`, `\\In \\Pn ${v}`);
        add(n);
      } else if (j > i) {
        const n = A.slice();
        n.splice(i, 1);
        const j2 = j - 1;
        n.splice(j2, 0, A[i]!);
        add(n);
      }
    }
    if (pn) {
      const v = pn[1]!;
      const j = A.findIndex((x, t) => t !== i && x.match(on)?.[1] === v);
      if (j < 0) continue;
      if (i === j + 1) {
        const n = A.slice();
        n.splice(j, 2, `\\In \\Ps ${v}`, `${v} \\On`);
        add(n);
      } else if (i > j) {
        // slide In Pn to immediately after On
        const n = A.slice();
        n.splice(i, 1);
        const at = j + 1;
        n.splice(at, 0, A[i]!);
        add(n);
      }
    }
  }
}

function duplexMoves(A: string[], B: string[], add: (items: string[]) => void) {
  const re = /^([A-Za-z][A-Za-z0-9_]*) \\(n?Pu)$/;
  const count = (items: string[], key: string) => items.filter((x) => kk(x) === key).length;
  const seen = new Set<string>();
  for (const x of [...A, ...B]) {
    const m = x.match(re);
    if (!m) continue;
    const key = kk(x);
    if (seen.has(key)) continue;
    seen.add(key);
    const ca = count(A, key);
    const cb = count(B, key);
    if (cb > ca && ca >= 1) {
      const i = A.findIndex((t) => kk(t) === key);
      const n = A.slice();
      n.splice(i + 1, 0, x.replace(/\s+/g, ' ').includes('\\nPu') ? `${m[1]} \\nPu` : `${m[1]} \\Pu`);
      add(n);
    }
    if (ca > cb && ca >= 2) {
      const i = A.findIndex((t) => kk(t) === key);
      const i2 = A.findIndex((t, k) => k > i && kk(t) === key);
      if (i2 >= 0) add([...A.slice(0, i2), ...A.slice(i2 + 1)]);
    }
  }
}

type Node = { expr: string; d: number; path: string[]; why: string[] };

function solve(L: string, R: string, thm: number, hyp: Hyp, budgetMs: number): string[] | null {
  if (fp(L) === fp(R)) return [L];
  const direct = ok(thm, L, R, hyp, 0) || ok(thm, L, R, hyp, 1);
  if (direct) return [L, R];
  const t0 = performance.now();
  let cur = L;
  const path = [L];
  const whys: string[] = [];
  const seen = new Set<string>([fp(L)]);
  let detours = 0;
  for (let step = 0; step < 14; step++) {
    if (performance.now() - t0 > budgetMs) return null;
    const curD = dist(cur, R);
    const cands = neighbors(cur, R).filter((c) => !seen.has(fp(c)));
    cands.sort((a, b) => dist(a, R) - dist(b, R));
    let picked: { c: string; w: string; d: number } | null = null;
    const consider = (level: number, slack: number) => {
      const ranked = cands
        .map((c) => ({ c, d: dist(c, R) }))
        .filter((x) => x.d <= curD + slack)
        .sort((a, b) => a.d - b.d);
      const limit = level >= 2 ? 6 : ranked.length;
      for (const x of ranked.slice(0, limit)) {
        if (performance.now() - t0 > budgetMs) return;
        const w = ok(thm, cur, x.c, hyp, level);
        if (!w) continue;
        if (x.d < curD - 0.001 || fp(x.c) === fp(R)) {
          picked = { c: x.c, w, d: x.d };
          return;
        }
      }
    };
    consider(0, 0);
    if (!picked) consider(1, 0);
    if (!picked) consider(2, 0);
    if (!picked && detours < 5) {
      const ranked = cands
        .map((c) => ({ c, d: dist(c, R) }))
        .filter((x) => x.d <= curD + 12)
        .sort((a, b) => a.d - b.d);
      for (const x of ranked) {
        const w = ok(thm, cur, x.c, hyp, 0);
        if (!w) continue;
        picked = { c: x.c, w, d: x.d };
        detours++;
        break;
      }
    }
    if (!picked) return null;
    seen.add(fp(picked.c));
    path.push(picked.c);
    whys.push(picked.w);
    console.log(`  hop ${whys.length} ${picked.w} dist ${curD.toFixed(2)} -> ${picked.d.toFixed(2)}`);
    if (fp(picked.c) === fp(R)) return path;
    const fin =
      ok(thm, picked.c, R, hyp, 0) ||
      ok(thm, picked.c, R, hyp, 1) ||
      (picked.d < 16 ? ok(thm, picked.c, R, hyp, 2) : null);
    if (fin) {
      whys.push(fin);
      path.push(R);
      console.log(`  final ${fin}`);
      return path;
    }
    cur = picked.c;
  }
  return null;
}

function hypOf(p: { hypothesis: { left: string; right: string } | null }): Hyp {
  if (!p.hypothesis?.left || !p.hypothesis.right) return null;
  return { leftSide: p.hypothesis.left, rightSide: p.hypothesis.right };
}

const KNOWN: Record<string, number[]> = {
  '35:base': [],
  '35:then': [4, 12, 14, 16, 18, 33, 34],
  '38:base': [4, 5, 6, 10, 11, 12, 13, 18, 22, 23, 24, 26, 27, 28, 29, 33, 36, 37, 38, 42, 46],
  '38:then': [4, 5, 7, 8, 9, 10, 11, 13, 15, 17, 20, 22, 24, 26, 28, 32, 33, 37, 39, 42, 44, 45, 46],
};

function runPart(thm: number, part: string, steps: string[], hyp: Hyp) {
  const fails = KNOWN[`${thm}:${part}`] ?? [];
  console.log(`\n=== thm ${thm} ${part} steps=${steps.length} fails=${fails.length} ===`);
  const mids: { index: number; mids: string[] }[] = [];
  for (const i of fails) {
    console.log(`-- ${part} ${i}->${i + 1} dist ${dist(steps[i]!, steps[i + 1]!).toFixed(2)}`);
    const path = solve(steps[i]!, steps[i + 1]!, thm, hyp, 25000);
    if (!path) {
      console.log('  UNSOLVED');
      continue;
    }
    const mid = path.slice(1, -1);
    console.log(`  mids ${mid.length}`);
    if (mid.length) mids.push({ index: i, mids: mid });
  }
  return mids;
}

const only = process.argv[2];
const out: Record<string, { index: number; mids: string[] }[]> = {};
for (const n of [35, 38]) {
  if (only && only !== String(n)) continue;
  const p = proof(n);
  const hyp = hypOf(p);
  out[`${n}:base`] = runPart(n, 'base', p.base, null);
  out[`${n}:then`] = runPart(n, 'then', p.then, hyp);
}
fs.writeFileSync('out/ch26-mids.json', JSON.stringify(out, null, 2));
console.log('\nokCalls', okCalls);
