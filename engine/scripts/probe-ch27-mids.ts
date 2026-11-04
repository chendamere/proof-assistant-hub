/**
 * Mid-path BFS for Recursive_Function_Rcpo thms 63,64,65,69,70.
 * Soft ebn forbidden — only library / hyp / matchesDerivedBbTransition via just().
 */
import fs from 'fs';
import { ensure, just, hypFor, stepsFor, fingerprint } from './ch27-lab';

const kk = (s: string) => s.replace(/\s+/g, '');
const fp = (s: string) => fingerprint(s);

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

type Hyp = { leftSide: string; rightSide: string } | null;

function ok(thm: number, a: string, b: string, hyp: Hyp) {
  return just(thm, a, b, hyp);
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
  for (const [k, n] of ca) for (let i = 0; i < n - (cb.get(k) ?? 0); i++) onlyA.push(k);
  for (const [k, n] of cb) for (let i = 0; i < n - (ca.get(k) ?? 0); i++) onlyB.push(k);
  return { onlyA, onlyB, sameMultiset: onlyA.length === 0 && onlyB.length === 0, A, B };
}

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

  // single delete of excess
  for (let i = 0; i < A.length; i++) {
    if (toDel.includes(kk(A[i]!))) add([...A.slice(0, i), ...A.slice(i + 1)]);
  }
  // single insert of missing
  for (const k of [...new Set(toIns)]) {
    const atom = rep.get(k)!;
    const goalIdx = B.findIndex((x) => kk(x) === k);
    for (const pos of new Set([
      goalIdx,
      Math.max(0, goalIdx),
      A.length,
      0,
      Math.floor(A.length / 2),
      Math.max(0, goalIdx - 1),
      Math.min(A.length, goalIdx + 1),
    ])) {
      if (pos < 0 || pos > A.length) continue;
      const n = A.slice();
      n.splice(pos, 0, atom);
      add(n);
    }
  }
  // replace one excess with one missing
  const delIdxs = A.map((x, i) => (toDel.includes(kk(x)) ? i : -1)).filter((i) => i >= 0);
  for (const i of delIdxs) {
    for (const k of [...new Set(toIns)]) {
      const n = A.slice();
      n[i] = rep.get(k)!;
      add(n);
    }
  }

  // related atom rewrites toward goal
  const rewritePairs: Array<(s: string) => string | null> = [
    (s) => {
      const m = s.match(/^(.+) \\Pc (.+)$/);
      return m ? `${m[1]} \\Ps ${m[2]}` : null;
    },
    (s) => {
      const m = s.match(/^(.+) \\Ps (.+)$/);
      return m ? `${m[1]} \\Pc ${m[2]}` : null;
    },
    (s) => {
      const m = s.match(/^(.+) \\nPc (.+)$/);
      return m ? `${m[1]} \\nPs ${m[2]}` : null;
    },
    (s) => {
      const m = s.match(/^(.+) \\nPs (.+)$/);
      return m ? `${m[1]} \\nPc ${m[2]}` : null;
    },
    (s) => {
      const m = s.match(/^(.+) \\Pne (.+)$/);
      return m ? `${m[2]} \\Pne ${m[1]}` : null;
    },
    (s) => (s === '\\In \\Ps i' ? '\\In \\Pn i' : null),
    (s) => (s === '\\In \\Pn i' ? '\\In \\Ps i' : null),
    (s) => {
      const m = s.match(/^(.+) \\Pu$/);
      return m ? `${m[1]} \\nPu` : null;
    },
    (s) => {
      const m = s.match(/^(.+) \\nPu$/);
      return m ? `${m[1]} \\Pu` : null;
    },
  ];
  for (let i = 0; i < A.length; i++) {
    for (const rw of rewritePairs) {
      const alt = rw(A[i]!);
      if (!alt) continue;
      if (toIns.includes(kk(alt)) || B.some((x) => kk(x) === kk(alt)) || toDel.includes(kk(A[i]!))) {
        const n = A.slice();
        n[i] = alt;
        add(n);
      }
    }
    // rename i0↔i / r0↔r for Pu/nPu when goal has the other
    const mPu = A[i]!.match(/^(i_0|i|r_0|r) (\\n?Pu)$/);
    if (mPu) {
      const alts = ['i_0', 'i', 'r_0', 'r'].map((v) => `${v} ${mPu[2]}`);
      for (const alt of alts) {
        if (kk(alt) === kk(A[i]!)) continue;
        if (toIns.includes(kk(alt)) || B.some((x) => kk(x) === kk(alt))) {
          const n = A.slice();
          n[i] = alt;
          add(n);
        }
      }
    }
    // IsCpo / Rcpo / Cpo / R(x) rename toward goal forms
    for (const pat of [/^IsCpo\((.+);(.+)\)$/, /^Rcpo\((.+);(.+)\)$/, /^Cpo\((.+)\)$/, /^R\((.+)\)$/, /^&Fam\((.+)\)$/, /^&Tm\((.+)\)$/]) {
      const m = A[i]!.match(pat);
      if (!m) continue;
      for (const k of toIns) {
        if (rep.has(k) && pat.test(rep.get(k)!)) {
          const n = A.slice();
          n[i] = rep.get(k)!;
          add(n);
        }
      }
    }
  }

  // insert create-copy style pairs when goal has On+Op that we lack
  for (const v of ['i', 'r', 'i_0', 'r_0', 'j']) {
    const on = `${v} \\On`;
    const op = `${v} \\Op`;
    if (toIns.includes(kk(on)) && toIns.includes(kk(op))) {
      for (const pos of [A.length, 0, Math.floor(A.length / 2)]) {
        const n = A.slice();
        n.splice(pos, 0, on, op);
        add(n);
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
  for (const k of new Set([...ca.keys(), ...cb.keys()])) diff += Math.abs((ca.get(k) ?? 0) - (cb.get(k) ?? 0));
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
  return diff * 10 + inv;
}

function solve(
  L: string,
  R: string,
  thm: number,
  hyp: Hyp,
  ms = 30000
): { path: string[]; whys: string[] } | null {
  if (fp(L) === fp(R)) return { path: [L], whys: [] };
  const d0 = ok(thm, L, R, hyp);
  if (d0) return { path: [L, R], whys: [d0] };
  type N = { expr: string; g: number; f: number; parent: N | null; why: string };
  const open: N[] = [{ expr: L, g: 0, f: heuristic(L, R), parent: null, why: '' }];
  const seen = new Set<string>([fp(L)]);
  const t0 = Date.now();
  let exp = 0;
  while (open.length && exp < 8000 && Date.now() - t0 < ms) {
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

function runThm(thm: number, part: 'base' | 'then' | 'flat', proofIdx = 0) {
  const steps = stepsFor(thm, part === 'flat' ? 'flat' : part, proofIdx);
  const hyp = part === 'then' ? hypFor(thm, proofIdx) : null;
  console.log(`\n=== thm ${thm} ${part} n=${steps.length}${hyp ? ' +hyp' : ''} ===`);
  const results: Array<{
    i: number;
    mids: string[];
    whys: string[];
    unsolved?: boolean;
    cls?: ReturnType<typeof classify>;
  }> = [];
  for (let i = 0; i < steps.length - 1; i++) {
    const j = ok(thm, steps[i]!, steps[i + 1]!, hyp);
    if (j) continue;
    const cls = classify(steps[i]!, steps[i + 1]!);
    console.log(
      `FAIL ${i}->${i + 1} sameMS=${cls.sameMultiset} -A=${cls.onlyA.length} +B=${cls.onlyB.length}`
    );
    if (cls.onlyA.length && cls.onlyA.length <= 8) console.log('  -A', cls.onlyA.join(' | '));
    if (cls.onlyB.length && cls.onlyB.length <= 8) console.log('  +B', cls.onlyB.join(' | '));
    const sol = solve(steps[i]!, steps[i + 1]!, thm, hyp, 45000);
    if (!sol) {
      console.log('  UNSOLVED');
      results.push({ i, mids: [], whys: [], unsolved: true, cls });
      continue;
    }
    const mids = sol.path.slice(1, -1).map(fp);
    console.log(`  solved hops=${sol.whys.length} mids=${mids.length} via ${[...new Set(sol.whys)].slice(0, 8).join(' | ')}`);
    results.push({ i, mids, whys: sol.whys, cls });
  }
  const outPath = `out/ch27-${thm}-${part}-mids.json`;
  fs.writeFileSync(outPath, JSON.stringify(results, null, 2));
  const uns = results.filter((r) => r.unsolved).length;
  console.log(`wrote ${outPath} solved=${results.length - uns} unsolved=${uns}`);
  return results;
}

fs.mkdirSync('out', { recursive: true });
const arg = process.argv[2];
const jobs: Array<[number, 'base' | 'then' | 'flat']> = [
  [63, 'base'],
  [63, 'then'],
  [64, 'base'],
  [64, 'then'],
  [65, 'base'],
  [65, 'then'],
  [69, 'base'],
  [69, 'then'],
  [70, 'flat'],
];
for (const [thm, part] of jobs) {
  if (arg && arg !== String(thm) && arg !== `${thm}-${part}`) continue;
  runThm(thm, part);
}
