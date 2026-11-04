/**
 * Mid-path search for Function_Cpo thm 38 (base + then). Soft ebn forbidden.
 * Reuses the neighbor/solve machinery from probe-ch26-35.ts, scoped to 38 only.
 */
import fs from 'fs';
import { ensure, just, hypFor, stepsFor, fingerprint } from './ch26-lab';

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

function ok(thm: number, a: string, b: string, hyp: { leftSide: string; rightSide: string } | null) {
  const j = just(thm, a, b, hyp);
  if (j === 'thm-empty-branch-null') return null;
  return j;
}

function classify(a: string, b: string) {
  const A = splitTop(a);
  const B = splitTop(b);
  const ca = new Map<string, number>();
  const cb = new Map<string, number>();
  A.forEach((x) => ca.set(kk(x), (ca.get(kk(x)) ?? 0) + 1));
  B.forEach((x) => cb.set(kk(x), (cb.get(kk(x)) ?? 0) + 1));
  const onlyA: string[] = [];
  const onlyB: string[] = [];
  for (const [k, n] of ca) {
    const m = cb.get(k) ?? 0;
    for (let i = 0; i < n - m; i++) onlyA.push(k);
  }
  for (const [k, n] of cb) {
    const m = ca.get(k) ?? 0;
    for (let i = 0; i < n - m; i++) onlyB.push(k);
  }
  const sameMultiset = onlyA.length === 0 && onlyB.length === 0;
  return { onlyA, onlyB, sameMultiset, lenA: A.length, lenB: B.length };
}

/** Generate one-atom neighbors toward goal */
function neighbors(cur: string, goal: string): string[] {
  const A = splitTop(cur);
  const B = splitTop(goal);
  const out: string[] = [];
  const seen = new Set<string>([fp(cur)]);
  const add = (items: string[]) => {
    const e = join(items);
    const f = fp(e);
    if (seen.has(f)) return;
    seen.add(f);
    out.push(e);
  };

  // adjacent swaps
  for (let i = 0; i + 1 < A.length; i++) {
    if (kk(A[i]!) === kk(A[i + 1]!)) continue;
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    add(n);
  }

  // multiset diffs
  const ca = new Map<string, number>();
  const cb = new Map<string, number>();
  const rep = new Map<string, string>();
  A.forEach((x) => {
    ca.set(kk(x), (ca.get(kk(x)) ?? 0) + 1);
    rep.set(kk(x), x);
  });
  B.forEach((x) => {
    cb.set(kk(x), (cb.get(kk(x)) ?? 0) + 1);
    rep.set(kk(x), x);
  });
  const toDel: string[] = [];
  const toIns: string[] = [];
  for (const [k, n] of ca) for (let i = 0; i < n - (cb.get(k) ?? 0); i++) toDel.push(k);
  for (const [k, n] of cb) for (let i = 0; i < n - (ca.get(k) ?? 0); i++) toIns.push(k);

  // single delete
  for (let i = 0; i < A.length; i++) {
    if (toDel.includes(kk(A[i]!))) add([...A.slice(0, i), ...A.slice(i + 1)]);
  }
  // single insert at each position (prefer goal index)
  for (const k of [...new Set(toIns)]) {
    const atom = rep.get(k)!;
    const goalIdx = B.findIndex((x) => kk(x) === k);
    for (const pos of new Set([goalIdx, Math.max(0, goalIdx), A.length, 0, Math.floor(A.length / 2)])) {
      if (pos < 0 || pos > A.length) continue;
      const n = A.slice();
      n.splice(pos, 0, atom);
      add(n);
    }
  }
  // replace one onlyA with one onlyB (Pc↔Ps, Cpo rename, etc.)
  const delIdxs = A.map((x, i) => (toDel.includes(kk(x)) ? i : -1)).filter((i) => i >= 0);
  for (const i of delIdxs) {
    for (const k of [...new Set(toIns)]) {
      const n = A.slice();
      n[i] = rep.get(k)!;
      add(n);
    }
  }
  // also try rewrite of matching "related" atoms: Pc↔Ps same args, Cpo(x)↔Cpo(y)
  for (let i = 0; i < A.length; i++) {
    const m = A[i]!.match(/^(.+) \\Pc (.+)$/);
    if (m) {
      const alt = `${m[1]} \\Ps ${m[2]}`;
      if (toIns.includes(kk(alt)) || B.some((x) => kk(x) === kk(alt))) {
        const n = A.slice();
        n[i] = alt;
        add(n);
      }
    }
    const m2 = A[i]!.match(/^(.+) \\Ps (.+)$/);
    if (m2) {
      const alt = `${m2[1]} \\Pc ${m2[2]}`;
      if (toIns.includes(kk(alt)) || B.some((x) => kk(x) === kk(alt))) {
        const n = A.slice();
        n[i] = alt;
        add(n);
      }
    }
    const m3 = A[i]!.match(/^Cpo\((.+)\)$/);
    if (m3) {
      for (const k of toIns) {
        if (k.startsWith('Cpo(')) {
          const n = A.slice();
          n[i] = rep.get(k)!;
          add(n);
        }
      }
    }
  }
  return out;
}

function heuristic(cur: string, goal: string): number {
  const A = splitTop(cur);
  const B = splitTop(goal);
  const ca = new Map<string, number>();
  const cb = new Map<string, number>();
  A.forEach((x) => ca.set(kk(x), (ca.get(kk(x)) ?? 0) + 1));
  B.forEach((x) => cb.set(kk(x), (cb.get(kk(x)) ?? 0) + 1));
  let diff = 0;
  const keys = new Set([...ca.keys(), ...cb.keys()]);
  for (const k of keys) diff += Math.abs((ca.get(k) ?? 0) - (cb.get(k) ?? 0));
  // order: count inversions among shared
  const gpos = new Map<string, number[]>();
  B.forEach((g, i) => {
    const k = kk(g);
    if (!gpos.has(k)) gpos.set(k, []);
    gpos.get(k)!.push(i);
  });
  const used = new Map<string, number>();
  const seq: number[] = [];
  A.forEach((s) => {
    const k = kk(s);
    const u = used.get(k) ?? 0;
    const l = gpos.get(k);
    if (l && u < l.length) {
      seq.push(l[u]!);
      used.set(k, u + 1);
    }
  });
  let inv = 0;
  for (let i = 0; i < seq.length; i++) for (let j = i + 1; j < seq.length; j++) if (seq[i]! > seq[j]!) inv++;
  return diff + inv * 0.1;
}

function solve(
  L: string,
  R: string,
  thm: number,
  hyp: { leftSide: string; rightSide: string } | null,
  ms = 20000
): { path: string[]; whys: string[] } | null {
  if (fp(L) === fp(R)) return { path: [L], whys: [] };
  const d0 = ok(thm, L, R, hyp);
  if (d0) return { path: [L, R], whys: [d0] };
  type N = { expr: string; g: number; f: number; parent: N | null; why: string };
  const open: N[] = [{ expr: L, g: 0, f: heuristic(L, R), parent: null, why: '' }];
  const seen = new Set<string>([fp(L)]);
  const t0 = Date.now();
  let exp = 0;
  while (open.length && exp < 4000 && Date.now() - t0 < ms) {
    let bi = 0;
    for (let i = 1; i < open.length; i++) if (open[i]!.f < open[bi]!.f) bi = i;
    const n = open.splice(bi, 1)[0]!;
    exp++;
    for (const c of neighbors(n.expr, R)) {
      const f = fp(c);
      if (seen.has(f)) continue;
      const why = ok(thm, n.expr, c, hyp);
      if (!why) continue;
      seen.add(f);
      const node: N = { expr: c, g: n.g + 1, f: n.g + 1 + heuristic(c, R), parent: n, why };
      if (fp(c) === fp(R) || ok(thm, c, R, hyp)) {
        const path: string[] = [];
        const whys: string[] = [];
        for (let p: N | null = node; p; p = p.parent) {
          path.unshift(p.expr);
          if (p.why) whys.unshift(p.why);
        }
        if (fp(c) !== fp(R)) {
          path.push(R);
          whys.push(ok(thm, c, R, hyp)!);
        }
        return { path, whys };
      }
      open.push(node);
    }
  }
  return null;
}

function run(part: 'base' | 'then') {
  const steps = stepsFor(38, part);
  const hyp = part === 'then' ? hypFor(38) : null;
  console.log(`\n=== ${part} n=${steps.length} ===`);
  const results: { i: number; mids: string[]; whys: string[]; unsolved?: boolean; cls?: ReturnType<typeof classify> }[] =
    [];
  for (let i = 0; i < steps.length - 1; i++) {
    const j = ok(38, steps[i]!, steps[i + 1]!, hyp);
    if (j) continue;
    const cls = classify(steps[i]!, steps[i + 1]!);
    console.log(`FAIL ${i}->${i + 1} sameMS=${cls.sameMultiset} -A=${cls.onlyA.length} +B=${cls.onlyB.length}`);
    if (cls.onlyA.length && cls.onlyA.length <= 6) console.log('  -A', cls.onlyA.join(' | '));
    if (cls.onlyB.length && cls.onlyB.length <= 6) console.log('  +B', cls.onlyB.join(' | '));
    const sol = solve(steps[i]!, steps[i + 1]!, 38, hyp, 25000);
    if (!sol) {
      console.log('  UNSOLVED');
      results.push({ i, mids: [], whys: [], unsolved: true, cls });
      continue;
    }
    const mids = sol.path.slice(1, -1);
    console.log(`  solved hops=${sol.whys.length} mids=${mids.length} via ${sol.whys.join(' | ')}`);
    results.push({ i, mids, whys: sol.whys, cls });
  }
  fs.writeFileSync(`out/ch26-38-${part}-mids.json`, JSON.stringify(results, null, 2));
  console.log(`wrote out/ch26-38-${part}-mids.json`);
}

fs.mkdirSync('out', { recursive: true });
const which = process.argv[2] as 'base' | 'then' | undefined;
if (!which || which === 'base') run('base');
if (!which || which === 'then') run('then');
