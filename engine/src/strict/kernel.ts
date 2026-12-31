/**
 * The inference kernel: one application of one rule, by commutativity and
 * substitution (A ⟺ B gives M A N ⟺ M B N).
 *
 * Following the book's introduction:
 * - distinct operand names in a rule stay distinct when the rule is applied;
 * - a substitution must not create a naming conflict;
 * - \Blb matches the start of both arms of a branch and \Brs the end of both arms.
 */

import { Atom, Branch, Item, Seq, atom, branch, conflicts, created, eachAtom, eachItem, eq, expandSides, holesOf, isConst, names, parse, same, show, withArm } from './syntax';

export interface StrictRule {
  id: string;
  leftSide: string;
  rightSide: string;
}

export interface Directed {
  rule: StrictRule;
  A: Seq;
  B: Seq;
  /** Operands and holes that occur only on side B. */
  freeV: string[];
  freeH: string[];
  /** Holes at the top level of A. */
  topH: number;
  flat: boolean;
  swap: boolean;
  /** Operators A needs. */
  need: string[];
  gives: string[];
  /** First fixed operator of A, used for indexing. */
  key: string | null;
  /** True when B adds items to A without removing any. */
  grows: boolean;
}

type Keep = { t: Seq; f: Seq };
type Env = { v: Map<string, string>; u: Set<string>; h: Map<string, Seq>; keep: Keep[] };
const newEnv = (): Env => ({ v: new Map(), u: new Set(), h: new Map(), keep: [] });
const clone = (e: Env): Env => ({ v: new Map(e.v), u: new Set(e.u), h: new Map(e.h), keep: e.keep.slice() });

const opsOf = (s: Seq): string[] => {
  const o = new Set<string>();
  eachAtom(s, (x) => o.add(x.op));
  return [...o];
};
const itemKey = (x: Item | undefined): string | null => (!x || x.k === 'h' ? null : x.k === 'a' ? x.op : '{');

const compiled = new Map<string, Directed[]>();
export function compile(rule: StrictRule): Directed[] {
  const ck = rule.id + '\n' + rule.leftSide + '\n' + rule.rightSide;
  const hit = compiled.get(ck);
  if (hit) return hit;
  const [l, r] = expandSides(rule.leftSide, rule.rightSide);
  const L = parse(l, true);
  const R = parse(r, true);
  const out: Directed[] = [];
  if (L && R && !same(L, R)) {
    for (const [A, B] of [[L, R], [R, L]] as [Seq, Seq][]) {
      const va = names(A);
      const ha = holesOf(A);
      const rest = B.map((x) => x.s);
      const grows = A.length > 0 && B.length > A.length && A.every((x) => {
        const i = rest.indexOf(x.s);
        if (i < 0) return false;
        rest.splice(i, 1);
        return true;
      });
      out.push({
        rule, A, B,
        freeV: [...names(B)].filter((v) => !va.has(v)),
        freeH: [...holesOf(B)].filter((h) => !ha.has(h)),
        topH: A.filter((x) => x.k === 'h').length,
        flat: !A.some((x) => x.k !== 'a') && !B.some((x) => x.k !== 'a'),
        swap: A.length === 2 && B.length === 2 && eq(A[0]!, B[1]!) && eq(A[1]!, B[0]!),
        need: opsOf(A),
        gives: opsOf(B),
        key: itemKey(A[0]),
        grows,
      });
    }
  }
  compiled.set(ck, out);
  return out;
}

function matchAtom(p: Atom, t: Item, e: Env): boolean {
  if (t.k !== 'a' || p.op !== t.op || p.a.length !== t.a.length) return false;
  for (let i = 0; i < p.a.length; i++) {
    const v = p.a[i]!;
    const w = t.a[i]!;
    if (isConst(v) || isConst(w)) {
      if (v !== w) return false;
      continue;
    }
    const b = e.v.get(v);
    if (b === undefined) {
      if (e.u.has(w)) return false;
      e.v.set(v, w);
      e.u.add(w);
    } else if (b !== w) return false;
  }
  return true;
}

/** Fast path for flat patterns. */
export function matchFlat(A: Seq, X: Seq, at: number, e: Env = newEnv()): Env | null {
  if (at + A.length > X.length) return null;
  for (let i = 0; i < A.length; i++) if (!matchAtom(A[i] as Atom, X[at + i]!, e)) return null;
  return e;
}

type K = (e: Env, end: number) => boolean;

/** Match pattern P[i..] against X[j..]. `done` receives the end index. Returns true to stop. */
function matchSeq(P: Seq, i: number, X: Seq, j: number, e: Env, full: boolean, done: K, budget: { n: number }): boolean {
  if (budget.n-- < 0) return true;
  if (i === P.length) return full && j !== X.length ? false : done(e, j);
  const p = P[i]!;
  if (p.k === 'h') {
    const b = e.h.get(p.n);
    if (b) {
      for (let k = 0; k < b.length; k++) if (!X[j + k] || !eq(b[k]!, X[j + k]!)) return false;
      return matchSeq(P, i + 1, X, j + b.length, e, full, done, budget);
    }
    let fixed = 0;
    for (let k = i + 1; k < P.length; k++) if (P[k]!.k !== 'h') fixed++;
    const max = X.length - j - fixed;
    const min = full && i === P.length - 1 ? max : 0;
    for (let n = min; n <= max; n++) {
      const e2 = clone(e);
      e2.h.set(p.n, X.slice(j, j + n));
      if (matchSeq(P, i + 1, X, j + n, e2, full, done, budget)) return true;
    }
    return false;
  }
  const t = X[j];
  if (!t) return false;
  const next: K = (e2) => matchSeq(P, i + 1, X, j + 1, e2, full, done, budget);
  if (p.k === 'a') {
    if (t.k !== 'a' || p.op !== t.op) return false;
    const e2 = clone(e);
    return matchAtom(p, t, e2) && next(e2, 0);
  }
  if (t.k !== 'b' || t.kind !== 'Bb') return false;
  return matchBranch(p, t, e, next, budget);
}

function matchBranch(p: Branch, t: Branch, e: Env, next: K, budget: { n: number }): boolean {
  let e1 = e;
  if (p.kind !== 'Brb') {
    if (!p.c !== !t.c) return false;
    if (p.c) {
      e1 = clone(e);
      if (!matchAtom(p.c, t.c!, e1)) return false;
    }
  }
  if (p.kind === 'Bb') {
    return matchSeq(p.t, 0, t.t, 0, e1, true, (e2) => matchSeq(p.f, 0, t.f, 0, e2, true, next, budget), budget);
  }
  const slot = e1.keep.length;
  e1 = clone(e1);
  e1.keep.push({ t: [], f: [] });
  const arm = (P: Seq, X: Seq, env: Env, k: (e: Env, kept: Seq) => boolean): boolean => {
    if (p.kind === 'Blb') return matchSeq(P, 0, X, 0, env, false, (e2, end) => k(e2, X.slice(end)), budget);
    for (let s = X.length; s >= 0; s--) if (matchSeq(P, 0, X.slice(s), 0, env, true, (e2) => k(e2, X.slice(0, s)), budget)) return true;
    return false;
  };
  return arm(p.t, t.t, e1, (e2, kt) =>
    arm(p.f, t.f, e2, (e3, kf) => {
      const e4 = clone(e3);
      e4.keep[slot] = { t: kt, f: kf };
      return next(e4, 0);
    })
  );
}

function instAtom(p: Atom, e: Env): Atom | null {
  const a: string[] = [];
  for (const v of p.a) {
    if (isConst(v)) a.push(v);
    else {
      const w = e.v.get(v);
      if (w === undefined) return null;
      a.push(w);
    }
  }
  return atom(p.op, a);
}

function inst(B: Seq, e: Env, slot = { n: 0 }): Seq | null {
  const out: Seq = [];
  for (const p of B) {
    if (p.k === 'h') {
      const b = e.h.get(p.n);
      if (!b) return null;
      out.push(...b);
    } else if (p.k === 'a') {
      const x = instAtom(p, e);
      if (!x) return null;
      out.push(x);
    } else {
      const c = p.c ? instAtom(p.c, e) : null;
      if (p.c && !c) return null;
      const keep = p.kind === 'Bb' ? null : e.keep[slot.n++];
      if (keep === undefined) return null;
      const t = inst(p.t, e, slot);
      const f = inst(p.f, e, slot);
      if (!t || !f) return null;
      if (!keep) out.push(branch('Bb', c, t, f));
      else if (p.kind === 'Blb') out.push(branch('Bb', c, [...t, ...keep.t], [...f, ...keep.f]));
      else out.push(branch('Bb', c, [...keep.t, ...t], [...keep.f, ...f]));
    }
  }
  return out;
}

/** \Brs keeps the host condition; recover it from the matched window. */
function withHosts(A: Seq, W: Seq, B: Seq, R: Seq): Seq {
  if (!A.some((x) => x.k === 'b' && x.kind === 'Brb')) return R;
  const host = W.find((x): x is Branch => x.k === 'b');
  const at = B.findIndex((x) => x.k === 'b' && x.kind === 'Brb');
  if (!host || at < 0) return R;
  // Count items before the host in the output.
  let idx = R.findIndex((x) => x.k === 'b');
  if (B.slice(0, at).some((x) => x.k === 'h')) idx = R.length - 1 - [...R].reverse().findIndex((x) => x.k === 'b');
  const r = R[idx] as Branch;
  const out = R.slice();
  out[idx] = branch('Bb', host.c, r.t, r.f);
  return out;
}

function build(d: Directed, W: Seq, e: Env): Seq | null {
  const R = inst(d.B, e);
  return R && withHosts(d.A, W, d.B, R);
}

/**
 * A name that occurs on only one side of the rule is introduced by the rule.
 * If that side creates it, it must not be live in the surrounding context.
 */
function freshOk(fresh: string[], R: Seq, outer: Set<string> | null): boolean {
  if (!fresh.length || !outer) return true;
  const made = new Set<string>();
  eachAtom(R, (x) => {
    const c = created(x);
    if (c) made.add(c);
  });
  return !fresh.some((v) => made.has(v) && outer.has(v));
}

/** True when going from X to Y introduces no naming conflict. */
export function noNewConflict(X: Seq, Y: Seq): boolean {
  const cy = conflicts(Y);
  if (!cy.size) return true;
  const cx = conflicts(X);
  for (const c of cy) if (!cx.has(c)) return false;
  return true;
}

export interface Site {
  /** The sequence holding the change, with the changed window [lo, hiX) / [lo, hiY). */
  X: Seq;
  Y: Seq;
  lo: number;
  hiX: number;
  hiY: number;
  outer: Set<string>;
  rebuild: (s: Seq) => Seq;
  /** The enclosing sites, outermost first. */
  up?: Site;
}

/** Innermost sequence containing every difference between X and Y. */
export function diffSite(X: Seq, Y: Seq, outer = new Set<string>(), rebuild: (s: Seq) => Seq = (s) => s, up?: Site): Site {
  let lo = 0;
  while (lo < X.length && lo < Y.length && eq(X[lo]!, Y[lo]!)) lo++;
  let k = 0;
  while (k < X.length - lo && k < Y.length - lo && eq(X[X.length - 1 - k]!, Y[Y.length - 1 - k]!)) k++;
  const hiX = X.length - k;
  const hiY = Y.length - k;
  if (hiX - lo === 1 && hiY - lo === 1) {
    const a = X[lo]!;
    const b = Y[lo]!;
    if (a.k === 'b' && b.k === 'b' && a.kind === b.kind && a.c?.s === b.c?.s) {
      const dt = !same(a.t, b.t);
      const df = !same(a.f, b.f);
      if (dt !== df) {
        const arm = dt ? 't' : 'f';
        const o = new Set(outer);
        for (const v of names([...X.slice(0, lo), ...X.slice(lo + 1)])) o.add(v);
        if (a.c) for (const v of a.c.a) o.add(v);
        return diffSite(a[arm], b[arm], o, (s) => {
          const n = X.slice();
          n[lo] = withArm(a, arm, s);
          return rebuild(n);
        }, { X, Y, lo, hiX, hiY, outer, rebuild, up });
      }
    }
  }
  return { X, Y, lo, hiX, hiY, outer, rebuild, up };
}

/** Does one application of d turn site.X into site.Y? */
export function applies(d: Directed, site: Site): boolean {
  const { X, Y, lo, hiX, hiY } = site;
  const delta = Y.length - X.length;
  const span = hiX - lo;
  const fixedA = d.A.length - d.topH;
  const topHB = d.B.some((x) => x.k === 'h');
  if (!d.topH && !topHB && (d.B.length - d.A.length !== delta || d.A.length < span)) return false;
  if (d.topH && !topHB && d.B.length - delta < Math.max(span, fixedA)) return false;
  const from = d.topH ? 0 : Math.max(0, hiX - d.A.length);
  const context = (s: number, n: number) => {
    const o = new Set(site.outer);
    for (const v of names([...X.slice(0, s), ...X.slice(s + n)])) o.add(v);
    return o;
  };
  for (let s = from; s <= lo && s + fixedA <= X.length; s++) {
    if (d.flat) {
      const e = matchFlat(d.A, X, s);
      if (!e) continue;
      const B = d.B as Atom[];
      if (!matchFlat(B, Y, s, e)) continue;
      if (d.freeV.length && !freshOk(d.freeV.map((v) => e.v.get(v)!), Y.slice(s, s + B.length), context(s, d.A.length))) continue;
      return true;
    }
    let found = false;
    const budget = { n: 4000 };
    matchSeq(d.A, 0, X, s, newEnv(), false, (e, end) => {
      if (end < hiX) return false;
      const len = end - s + delta;
      if (len < 0 || s + len > Y.length) return false;
      const target = Y.slice(s, s + len);
      let e2 = e;
      if (d.freeV.length || d.freeH.length) {
        let bound: Env | null = null;
        const e3 = clone(e);
        e3.keep = [];
        matchSeq(d.B, 0, target, 0, e3, true, (m) => {
          m.keep = e.keep;
          bound = m;
          return true;
        }, { n: 500 });
        if (!bound) return false;
        e2 = bound;
      }
      const R = build(d, X.slice(s, end), e2);
      if (!R || !same(R, target)) return false;
      if (d.freeV.length && !freshOk(d.freeV.map((v) => e2.v.get(v)!), R, context(s, end - s))) return false;
      found = true;
      return true;
    }, budget);
    if (found) return true;
  }
  return false;
}

/** Candidate bindings for names and holes that only side B mentions. */
export interface Hints {
  fresh: string[];
  any: string[];
  frags: Seq[];
}

export interface Rewrite {
  s: Seq;
  d: Directed;
}

/** Every result of applying d once at this level of X, starting in [lo, hi]. */
export function rewrites(d: Directed, X: Seq, hints: Hints, lo = 0, hi = X.length, limit = 24): Rewrite[] {
  const out: Rewrite[] = [];
  const emit = (e: Env, s: number, end: number) => {
    let envs = [e];
    for (const v of d.freeV) {
      const made = isMade(d.B, v);
      const cands = made ? hints.fresh : hints.any;
      const nx: Env[] = [];
      for (const c of envs) for (const w of cands) {
        if (c.u.has(w)) continue;
        const c2 = clone(c);
        c2.v.set(v, w);
        c2.u.add(w);
        nx.push(c2);
      }
      envs = nx.slice(0, 12);
      if (!envs.length) return;
    }
    for (const h of d.freeH) {
      const nx: Env[] = [];
      for (const c of envs) for (const fr of hints.frags) {
        const c2 = clone(c);
        c2.h.set(h, fr);
        nx.push(c2);
      }
      envs = nx.slice(0, 16);
    }
    for (const c of envs) {
      const R = build(d, X.slice(s, end), c);
      if (R) out.push({ s: [...X.slice(0, s), ...R, ...X.slice(end)], d });
    }
  };
  for (let s = lo; s <= hi && out.length < limit; s++) {
    if (d.flat) {
      const e = matchFlat(d.A, X, s);
      if (e) emit(e, s, s + d.A.length);
    } else {
      matchSeq(d.A, 0, X, s, newEnv(), false, (e, end) => {
        emit(e, s, end);
        return out.length >= limit;
      }, { n: 600 });
    }
  }
  return out;
}

const madeCache = new WeakMap<Seq, Set<string>>();
function isMade(B: Seq, v: string): boolean {
  let m = madeCache.get(B);
  if (!m) {
    m = new Set();
    const set = m;
    eachAtom(B, (x) => {
      const c = created(x);
      if (c) set.add(c);
    });
    madeCache.set(B, m);
  }
  return m.has(v);
}

export class RuleSet {
  readonly all: Directed[] = [];
  readonly byKey = new Map<string, Directed[]>();
  readonly unkeyed: Directed[] = [];
  readonly swaps = new Map<string, Directed[]>();
  readonly byId = new Map<string, Directed[]>();
  constructor(rules: StrictRule[]) {
    for (const r of rules) {
      const ds = compile(r);
      this.byId.set(r.id, ds);
      for (const d of ds) {
        this.all.push(d);
        if (d.key === null) this.unkeyed.push(d);
        else {
          const l = this.byKey.get(d.key);
          if (l) l.push(d);
          else this.byKey.set(d.key, [d]);
        }
        if (d.swap && d.flat) {
          const k = (d.A[0] as Atom).op + ' ' + (d.A[1] as Atom).op;
          const l = this.swaps.get(k);
          if (l) l.push(d);
          else this.swaps.set(k, [d]);
        }
      }
    }
  }

  /** The rule that justifies X ⟺ Y in one application, if any. */
  single(X: Seq, Y: Seq): Directed | null {
    for (let site: Site | undefined = diffSite(X, Y); site; site = site.up) {
      const hit = this.at(site);
      if (hit) return noNewConflict(X, Y) ? hit : null;
    }
    return null;
  }

  private at(site: Site): Directed | null {
    if (site.lo === site.hiX && site.lo === site.hiY) return null;
    const seen = new Set<string>();
    const tryList = (l: Directed[] | undefined) => {
      if (!l) return null;
      for (const d of l) if (applies(d, site)) return d;
      return null;
    };
    let hit: Directed | null = null;
    for (let i = 0; i <= site.lo && i < site.X.length && !hit; i++) {
      const k = itemKey(site.X[i])!;
      if (seen.has(k)) continue;
      seen.add(k);
      hit = tryList(this.byKey.get(k));
    }
    if (!hit) hit = tryList(this.unkeyed);
    return hit;
  }

  /** Confirm that rule `id` alone justifies X ⟺ Y. */
  check(id: string, X: Seq, Y: Seq): boolean {
    const ds = this.byId.get(id) ?? [];
    for (let site: Site | undefined = diffSite(X, Y); site; site = site.up) {
      const s = site;
      if (ds.some((d) => applies(d, s))) return noNewConflict(X, Y);
    }
    return false;
  }

  swapRule(x: Item, y: Item): Directed | null {
    if (x.k !== 'a' || y.k !== 'a') return null;
    for (const d of this.swaps.get(x.op + ' ' + y.op) ?? []) if (matchFlat(d.A, [x, y], 0)) return d;
    return null;
  }
}

export { show };
