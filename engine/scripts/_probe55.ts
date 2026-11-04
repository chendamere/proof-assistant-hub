/**
 * Search mid-paths for Recursive_Function_Rcpo thm 55 failing hops.
 */
import { just, stepsFor, hypFor, fingerprint, ensure, Hyp } from './ch27-lab.ts';

const THM = 55;

function splitItems(expr: string): string[] {
  const s = ensure(expr);
  const inner = s.replace(/^,/, '').replace(/,$/, '');
  const out: string[] = [];
  let depth = 0;
  let cur = '';
  for (const c of inner) {
    if (c === '{' || c === '(') depth++;
    if (c === '}' || c === ')') depth--;
    if (c === ',' && depth === 0) {
      if (cur.trim()) out.push(cur.trim());
      cur = '';
    } else cur += c;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
function joinItems(items: string[]): string {
  return ',' + items.join(',') + ',';
}
const fp = (x: string) => fingerprint(x).replace(/\s+/g, '');
const alias = (x: string) => fp(x).replace(/^\\In\\Ps/, '\\In\\Pn');

function heuristic(state: string[], goal: string[]): number {
  const gpos = new Map<string, number[]>();
  goal.forEach((g, i) => {
    const k = alias(g);
    if (!gpos.has(k)) gpos.set(k, []);
    gpos.get(k)!.push(i);
  });
  const used = new Map<string, number>();
  const seq: number[] = [];
  const unmatched: number[] = [];
  state.forEach((s) => {
    const k = alias(s);
    const u = used.get(k) ?? 0;
    const l = gpos.get(k);
    if (l && u < l.length) {
      seq.push(l[u]!);
      used.set(k, u + 1);
    } else unmatched.push(0);
  });
  const ins = goal.length - seq.length;
  let inv = 0;
  for (let i = 0; i < seq.length; i++) for (let j = i + 1; j < seq.length; j++) if (seq[i]! > seq[j]!) inv++;
  return unmatched.length + ins + inv;
}

function searchMids(
  A: string,
  B: string,
  hyp: Hyp,
  opts: { maxExp?: number; W?: number; ms?: number; extra?: string[] } = {}
): string[] | null {
  const a = splitItems(A);
  const b = splitItems(B);
  const goalKey = fp(joinItems(b));
  const maxExp = opts.maxExp ?? 4000;
  const W = opts.W ?? 2;
  const cnt = (arr: string[]) => {
    const m = new Map<string, number>();
    arr.forEach((x) => m.set(fp(x), (m.get(fp(x)) ?? 0) + 1));
    return m;
  };
  const ca = cnt(a);
  const cb = cnt(b);
  const rep = new Map<string, string>();
  [...a, ...b].forEach((x) => rep.set(fp(x), x));
  const toInsert: string[] = [];
  const toDelete: string[] = [];
  for (const [k, n] of cb) for (let i = 0; i < n - (ca.get(k) ?? 0); i++) toInsert.push(rep.get(k)!);
  for (const [k, n] of ca) for (let i = 0; i < n - (cb.get(k) ?? 0); i++) toDelete.push(rep.get(k)!);
  const insCands = [...new Set([...toInsert, ...(opts.extra ?? [])])];
  const delKeys = new Set(toDelete.map(fp));

  // In Ps <-> In Pn as rewrite candidates
  const rewritePairs: Array<[RegExp, (m: RegExpMatchArray) => string]> = [
    [/^\\In \\Ps (.+)$/, (m) => `\\In \\Pn ${m[1]}`],
    [/^\\In \\Pn (.+)$/, (m) => `\\In \\Ps ${m[1]}`],
  ];

  type N = { st: string[]; g: number; f: number; parent: N | null };
  const open: N[] = [{ st: a, g: 0, f: W * heuristic(a, b), parent: null }];
  const seen = new Set<string>();
  const memo = new Map<string, boolean>();
  const edgeOk = (x: string[], y: string[]) => {
    const k = fp(joinItems(x)) + '=>' + fp(joinItems(y));
    let r = memo.get(k);
    if (r === undefined) {
      r = !!just(THM, joinItems(x), joinItems(y), hyp);
      memo.set(k, r);
    }
    return r;
  };
  let exp = 0;
  const deadline = Date.now() + (opts.ms ?? 25000);
  while (open.length && exp < maxExp && Date.now() < deadline) {
    let bi = 0;
    for (let i = 1; i < open.length; i++) if (open[i]!.f < open[bi]!.f) bi = i;
    const n = open.splice(bi, 1)[0]!;
    const key = fp(joinItems(n.st));
    if (n.parent) {
      if (seen.has(key)) continue;
      if (!edgeOk(n.parent.st, n.st)) continue;
    }
    seen.add(key);
    if (key === goalKey) {
      const path: string[][] = [];
      for (let p: N | null = n; p; p = p.parent) path.unshift(p.st);
      return path.slice(1, -1).map(joinItems);
    }
    exp++;
    const push = (st: string[]) => {
      const k = fp(joinItems(st));
      if (seen.has(k)) return;
      open.push({ st, g: n.g + 1, f: n.g + 1 + W * heuristic(st, b), parent: n });
    };
    const st = n.st;
    // adjacent swaps
    for (let i = 0; i + 1 < st.length; i++) {
      if (fp(st[i]!) === fp(st[i + 1]!)) continue;
      const s = st.slice();
      [s[i], s[i + 1]] = [s[i + 1]!, s[i]!];
      push(s);
    }
    // deletes
    for (let i = 0; i < st.length; i++) {
      if (delKeys.has(fp(st[i]!))) push([...st.slice(0, i), ...st.slice(i + 1)]);
    }
    // inserts at goal-ish positions
    const cur = cnt(st);
    for (const x of insCands) {
      if ((cur.get(fp(x)) ?? 0) >= (cb.get(fp(x)) ?? 0) + 2) continue;
      const gi = b.findIndex((t) => fp(t) === fp(x));
      for (const pos of new Set([0, st.length, Math.max(0, gi), Math.min(st.length, gi + 1)])) {
        if (pos < 0 || pos > st.length) continue;
        const s = st.slice();
        s.splice(pos, 0, x);
        push(s);
      }
    }
    // In Ps/Pn rewrite
    for (let i = 0; i < st.length; i++) {
      for (const [re, fn] of rewritePairs) {
        const m = st[i]!.match(re);
        if (!m) continue;
        const alt = fn(m);
        if (!toInsert.some((t) => fp(t) === fp(alt)) && !b.some((t) => fp(t) === fp(alt))) continue;
        const s = st.slice();
        s[i] = alt;
        push(s);
      }
    }
  }
  return null;
}

function classify(L: string, R: string) {
  const A = splitItems(L);
  const B = splitItems(R);
  const ca = new Map<string, number>();
  const cb = new Map<string, number>();
  A.forEach((x) => ca.set(fp(x), (ca.get(fp(x)) ?? 0) + 1));
  B.forEach((x) => cb.set(fp(x), (cb.get(fp(x)) ?? 0) + 1));
  const onlyA: string[] = [];
  const onlyB: string[] = [];
  for (const [k, n] of ca) for (let j = 0; j < n - (cb.get(k) ?? 0); j++) onlyA.push(k);
  for (const [k, n] of cb) for (let j = 0; j < n - (ca.get(k) ?? 0); j++) onlyB.push(k);
  return { same: onlyA.length === 0 && onlyB.length === 0, onlyA, onlyB };
}

const parts: Array<'base' | 'then'> = ['base', 'then'];
for (let p = 0; p < 4; p++) {
  for (const part of parts) {
    const steps = stepsFor(THM, part, p);
    const hyp = part === 'then' ? hypFor(THM, p) : null;
    const fails: number[] = [];
    for (let i = 0; i < steps.length - 1; i++) {
      if (!just(THM, steps[i]!, steps[i + 1]!, hyp)) fails.push(i);
    }
    console.log(`\n======== proof ${p} ${part} fails=${fails.length} ========`);
    for (const i of fails) {
      const L = steps[i]!;
      const R = steps[i + 1]!;
      const clf = classify(L, R);
      console.log(`\n-- ${i}->${i + 1} same=${clf.same} -A=${clf.onlyA.join('|')} +B=${clf.onlyB.join('|')}`);
      console.log('  L', fingerprint(L));
      console.log('  R', fingerprint(R));
      const t0 = Date.now();
      const mids = searchMids(L, R, hyp, { ms: 20000, maxExp: 5000 });
      const dt = Date.now() - t0;
      if (!mids) {
        console.log(`  NO PATH (${dt}ms)`);
      } else {
        console.log(`  PATH n=${mids.length} (${dt}ms)`);
        for (const m of mids) console.log('   MID', fingerprint(m));
        // verify
        const path = [L, ...mids, R];
        let ok = true;
        for (let k = 0; k < path.length - 1; k++) {
          const j = just(THM, path[k]!, path[k + 1]!, hyp);
          if (!j) {
            console.log('  VERIFY FAIL', k);
            ok = false;
            break;
          }
        }
        if (ok) console.log('  VERIFY OK');
      }
    }
  }
}
