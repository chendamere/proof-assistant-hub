/**
 * Clear thm 80–83 mid-path fails: bubble reorders + one-atom add/drop/replace BFS.
 * Patches induction-display / proof-steps-table, then dumps.
 */
import fs from 'fs';
import {
  just,
  fingerprint as fp,
  ensure,
  stepsFor,
  hypFor,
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
  const j = just(thm, a, b, hyp);
  return j ?? null;
}

function multisetDiff(A: string[], B: string[]) {
  const ca = new Map<string, number>(),
    cb = new Map<string, number>();
  const tokA = new Map<string, string>(),
    tokB = new Map<string, string>();
  for (const x of A) {
    const k = kk(x);
    ca.set(k, (ca.get(k) ?? 0) + 1);
    tokA.set(k, x);
  }
  for (const x of B) {
    const k = kk(x);
    cb.set(k, (cb.get(k) ?? 0) + 1);
    tokB.set(k, x);
  }
  const drop: string[] = [];
  const add: string[] = [];
  for (const [k, n] of ca) {
    const d = n - (cb.get(k) ?? 0);
    for (let t = 0; t < d; t++) drop.push(tokA.get(k)!);
  }
  for (const [k, n] of cb) {
    const d = n - (ca.get(k) ?? 0);
    for (let t = 0; t < d; t++) add.push(tokB.get(k)!);
  }
  return { drop, add };
}

/** Greedy adjacent bubble toward target among shared tokens. */
function bubbleToward(
  thm: number,
  start: string,
  target: string,
  hyp: Hyp,
  max = 80
): string[] | null {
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
      const k0 = kk(A[i]!);
      const k1 = kk(A[i + 1]!);
      const u0 = used.get(k0) ?? 0;
      const u1 = used.get(k1) ?? 0;
      const p0 = pos.get(k0)?.[u0];
      const p1 = pos.get(k1)?.[u1];
      used.set(k0, u0 + 1);
      if (p0 != null && p1 != null && p0 > p1) {
        const n = A.slice();
        [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
        const next = join(n);
        if (!hop(thm, cur, next, hyp)) continue;
        cur = next;
        path.push(fp(cur));
        swapped = true;
        break;
      }
    }
    if (!swapped) {
      // any justified adjacent swap that reduces kendall-tau
      let best: string | null = null;
      let bestScore = Infinity;
      const score = (expr: string) => {
        const X = split(expr).map(kk);
        const Y = B.map(kk);
        let s = 0;
        for (let i = 0; i < X.length; i++) {
          if (X[i] !== Y[i]) s++;
        }
        return s;
      };
      const base = score(cur);
      for (let i = 0; i + 1 < A.length; i++) {
        const n = A.slice();
        [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
        const next = join(n);
        if (!hop(thm, cur, next, hyp)) continue;
        const sc = score(next);
        if (sc < bestScore && sc < base) {
          bestScore = sc;
          best = next;
        }
      }
      if (!best) break;
      cur = best;
      path.push(fp(cur));
    }
  }
  if (fp(cur) !== fp(target)) return null;
  return path;
}

/** One-atom neighbors: adjacent swap, drop one, add one (from addList), replace one. */
function neighbors(
  thm: number,
  cur: string,
  hyp: Hyp,
  addCands: string[],
  replaceCands: Array<{ from: string; to: string }>
): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  const push = (n: string) => {
    const f = fp(n);
    if (seen.has(f)) return;
    if (!hop(thm, cur, n, hyp)) return;
    seen.add(f);
    out.push(n);
  };
  const A = split(cur);
  for (let i = 0; i + 1 < A.length; i++) {
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    push(join(n));
  }
  for (let i = 0; i < A.length; i++) {
    const n = A.slice();
    n.splice(i, 1);
    push(join(n));
  }
  for (const tok of addCands) {
    for (let i = 0; i <= A.length; i++) {
      const n = A.slice();
      n.splice(i, 0, tok);
      push(join(n));
    }
  }
  for (const { from, to } of replaceCands) {
    for (let i = 0; i < A.length; i++) {
      if (kk(A[i]!) !== kk(from)) continue;
      const n = A.slice();
      n[i] = to;
      push(join(n));
    }
  }
  // Pc <-> Ps same sides
  for (let i = 0; i < A.length; i++) {
    const m = A[i]!.match(/^(.+?)\\P([cs])\s+(.+)$/);
    if (!m) continue;
    const alt = `${m[1]}\\P${m[2] === 'c' ? 's' : 'c'} ${m[3]}`;
    const n = A.slice();
    n[i] = alt;
    push(join(n));
  }
  // In Ps <-> In Pn
  for (let i = 0; i < A.length; i++) {
    if (/^\\In\s+\\Ps\s+/.test(A[i]!)) {
      const n = A.slice();
      n[i] = A[i]!.replace('\\Ps', '\\Pn');
      push(join(n));
    } else if (/^\\In\s+\\Pn\s+/.test(A[i]!)) {
      const n = A.slice();
      n[i] = A[i]!.replace('\\Pn', '\\Ps');
      push(join(n));
    }
  }
  return out;
}

function bfsPath(
  thm: number,
  start: string,
  target: string,
  hyp: Hyp,
  maxNodes = 4000
): string[] | null {
  if (fp(start) === fp(target)) return [];
  // Fast path: pure reorder bubble
  const { drop, add } = multisetDiff(split(start), split(target));
  if (drop.length === 0 && add.length === 0) {
    const bub = bubbleToward(thm, start, target, hyp);
    if (bub) return bub.slice(0, -1); // exclude target
  }

  const addCands = [...add];
  // also allow tokens that appear in target (for temporary)
  for (const t of split(target)) {
    if (!addCands.some((x) => kk(x) === kk(t))) {
      // don't flood — only missing ones
    }
  }
  const replaceCands: Array<{ from: string; to: string }> = [];
  // pair drop/add of similar shape as replace
  for (const d of drop) {
    for (const a of add) {
      // same "subject" prefix before operator
      const dm = d.match(/^(.+?)(\\[A-Za-z]+.*)$/);
      const am = a.match(/^(.+?)(\\[A-Za-z]+.*)$/);
      if (dm && am && kk(dm[1]!) === kk(am[1]!)) replaceCands.push({ from: d, to: a });
      // Pc/Ps pair
      if (kk(d).replace(/\\P[cs]/, '') === kk(a).replace(/\\P[cs]/, '')) {
        replaceCands.push({ from: d, to: a });
      }
    }
  }

  const q: string[] = [start];
  const prev = new Map<string, string | null>();
  prev.set(fp(start), null);
  let nodes = 0;
  while (q.length && nodes < maxNodes) {
    const cur = q.shift()!;
    nodes++;
    // try bubble finish if multiset matches target
    const md = multisetDiff(split(cur), split(target));
    if (md.drop.length === 0 && md.add.length === 0) {
      const bub = bubbleToward(thm, cur, target, hyp, 100);
      if (bub) {
        // reconstruct path to cur then bub (excluding target)
        const chain: string[] = [];
        let x: string | null = fp(cur);
        const back: string[] = [];
        while (x && x !== fp(start)) {
          back.push(x);
          x = prev.get(x) ?? null;
        }
        back.reverse();
        for (const b of back) chain.push(b);
        for (const b of bub) {
          if (fp(b) !== fp(target)) chain.push(fp(b));
        }
        return chain;
      }
    }
    for (const n of neighbors(thm, cur, hyp, addCands, replaceCands)) {
      const f = fp(n);
      if (prev.has(f)) continue;
      prev.set(f, fp(cur));
      if (f === fp(target)) {
        const chain: string[] = [];
        let x: string | null = f;
        while (x && x !== fp(start)) {
          chain.push(x);
          x = prev.get(x) ?? null;
        }
        chain.reverse();
        return chain.slice(0, -1); // exclude target
      }
      q.push(n);
    }
  }
  return null;
}

function clearPart(
  thm: number,
  part: 'base' | 'then' | 'flat',
  proofIdx: number
): { fails: number; remaining: number[]; midsBrief: string[] } {
  const hyp = part === 'then' ? hypFor(thm, proofIdx) : null;
  let steps =
    part === 'flat' ? stepsFor(thm, 'flat') : stepsFor(thm, part, proofIdx);
  steps = steps.map((s) => fp(s));
  const brief: string[] = [];
  let guard = 0;
  while (guard++ < 30) {
    const fails: number[] = [];
    for (let i = 0; i + 1 < steps.length; i++) {
      if (!hop(thm, steps[i]!, steps[i + 1]!, hyp)) fails.push(i);
    }
    if (fails.length === 0) {
      // write back
      if (part === 'flat') {
        const table = JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8'));
        const tk = Object.keys(table).find((k) =>
          k.startsWith(`Recursive_Function_Rcpo::${thm}::`)
        )!;
        table[tk] = steps;
        fs.writeFileSync('proof-steps-table.json', JSON.stringify(table, null, 2));
      } else {
        const ind = JSON.parse(
          fs.readFileSync('public/induction-display.json', 'utf8')
        );
        const key = Object.keys(ind.proofs).find((k: string) =>
          k.startsWith(`Recursive_Function_Rcpo::${thm}::`)
        )!;
        ind.proofs[key][proofIdx][part] = steps;
        fs.writeFileSync(
          'public/induction-display.json',
          JSON.stringify(ind, null, 2)
        );
      }
      return { fails: 0, remaining: [], midsBrief: brief };
    }
    // fix highest index first so inserts don't shift lower
    let progressed = false;
    for (const i of [...fails].sort((a, b) => b - a)) {
      const L = steps[i]!,
        R = steps[i + 1]!;
      const mids = bfsPath(thm, L, R, hyp);
      if (!mids) {
        brief.push(`${part}p${proofIdx}:${i}->?`);
        continue;
      }
      brief.push(`${part}p${proofIdx}:${i}+${mids.length}`);
      steps.splice(i + 1, 0, ...mids.map((m) => fp(m)));
      progressed = true;
      // only one insert per pass then re-scan (indices shift)
      break;
    }
    if (!progressed) {
      const rem: number[] = [];
      for (let i = 0; i + 1 < steps.length; i++) {
        if (!hop(thm, steps[i]!, steps[i + 1]!, hyp)) rem.push(i);
      }
      // still write partial progress
      if (part === 'flat') {
        const table = JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8'));
        const tk = Object.keys(table).find((k) =>
          k.startsWith(`Recursive_Function_Rcpo::${thm}::`)
        )!;
        table[tk] = steps;
        fs.writeFileSync('proof-steps-table.json', JSON.stringify(table, null, 2));
      } else {
        const ind = JSON.parse(
          fs.readFileSync('public/induction-display.json', 'utf8')
        );
        const key = Object.keys(ind.proofs).find((k: string) =>
          k.startsWith(`Recursive_Function_Rcpo::${thm}::`)
        )!;
        ind.proofs[key][proofIdx][part] = steps;
        fs.writeFileSync(
          'public/induction-display.json',
          JSON.stringify(ind, null, 2)
        );
      }
      return { fails: rem.length, remaining: rem, midsBrief: brief };
    }
  }
  return { fails: -1, remaining: [], midsBrief: brief };
}

function main() {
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
    console.log(`\n######## clear ${j.thm} ${j.part} p${j.idx} ########`);
    const r = clearPart(j.thm, j.part, j.idx);
    console.log('result', r.fails === 0 ? 'OK' : `fails=${r.fails}`, 'remaining', r.remaining);
    console.log('mids', r.midsBrief.join(', '));
    if (j.part !== 'flat') dumpFails(j.thm, j.part, j.idx);
    else dumpFails(j.thm, 'flat');
  }
}

main();
