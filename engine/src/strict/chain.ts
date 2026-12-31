/**
 * Multi-step justification. A step that no single rule covers is accepted only
 * when a chain of rule applications leads from one side to the other. The search
 * below only proposes chains; `justify` replays every link through the kernel.
 */

import { Directed, Hints, RuleSet, StrictRule, matchFlat, rewrites } from './kernel';
import { Atom, Branch, Item, Seq, atom, branch, created, eachAtom, eachItem, eq, isConst, names, parse, same, show, withArm } from './syntax';

export interface Link {
  s: Seq;
  id: string;
}
type Chain = Link[];

export interface ChainStep {
  ruleId: string;
  ruleLeft: string;
  ruleRight: string;
  /** The expression after this rule is applied. */
  result: string;
}

const isB = (x: Item | undefined): x is Branch => !!x && x.k === 'b';
const isA = (x: Item | undefined): x is Atom => !!x && x.k === 'a';
const reverse = (start: Seq, c: Chain): Chain => {
  const out: Chain = [];
  let prev = start;
  for (const l of c) {
    out.push({ s: prev, id: l.id });
    prev = l.s;
  }
  return out.reverse();
};

function bag(s: Seq, key: (x: Item) => string = (x) => x.s): Map<string, number> {
  const m = new Map<string, number>();
  for (const x of s) m.set(key(x), (m.get(key(x)) ?? 0) + 1);
  return m;
}
function bagDist(a: Map<string, number>, b: Map<string, number>): number {
  let d = 0;
  for (const [k, v] of a) d += Math.max(0, v - (b.get(k) ?? 0));
  for (const [k, v] of b) d += Math.max(0, v - (a.get(k) ?? 0));
  return d;
}
function minus(a: Seq, b: Seq, key: (x: Item) => string): Seq {
  const m = bag(b, key);
  return a.filter((x) => {
    const n = m.get(key(x)) ?? 0;
    if (n) m.set(key(x), n - 1);
    return !n;
  });
}

interface Fx {
  d: Directed;
  del: Atom[];
  add: Atom[];
  perm: boolean;
}

export class Prover {
  private flips = new Map<string, Directed>();
  private unfold = new Map<string, { d: Directed; back: Directed }>();
  private fx: Fx[] = [];
  private crossMemo = new Map<string, Chain | null>();
  private byAdd = new Map<string, Fx[]>();
  private byDel = new Map<string, Fx[]>();
  private perms: Fx[] = [];
  private alias: Directed[] = [];
  private memo = new Map<string, Chain | null>();
  private deadline = 0;
  private wide = false;

  constructor(readonly rs: RuleSet) {
    const push = (m: Map<string, Fx[]>, k: string, f: Fx) => {
      const l = m.get(k);
      if (!l) m.set(k, [f]);
      else if (l[l.length - 1] !== f) l.push(f);
    };
    for (const ds of rs.byId.values()) {
      for (const d of ds) {
        const a = d.A[0], b = d.B[0];
        if (d.A.length === 1 && d.B.length === 1 && isB(a) && isB(b) && a.kind === 'Blb' && b.kind === 'Blb' && a.c && b.c && a.c.op !== b.c.op && a.c.a.join() === b.c.a.join() && !a.t.length && !a.f.length && !b.t.length && !b.f.length) this.alias.push(d);
        if (!d.flat || d.swap) continue;
        const A = d.A as Atom[], B = d.B as Atom[];
        if (A.length === 1 && B.length === 1 && A[0]!.op === B[0]!.op && A[0]!.a.length === 2 && A[0]!.a[0] === B[0]!.a[1] && A[0]!.a[1] === B[0]!.a[0]) {
          this.flips.set(A[0]!.op, d);
          continue;
        }
        if (A.length === 1 && B.length >= 2 && B.length <= 3 && !d.freeV.length && A[0]!.op[0] !== '\\' && B.every((x) => /^\\n?P|^Is/.test(x.op) && x.op !== A[0]!.op) && !this.unfold.has(A[0]!.op)) {
          this.unfold.set(A[0]!.op, { d, back: ds.find((o) => o !== d)! });
        }
        const id = (x: Item) => x.s;
        const f: Fx = { d, del: minus(A, B, id) as Atom[], add: minus(B, A, id) as Atom[], perm: false };
        if (!f.del.length && !f.add.length) {
          f.perm = true;
          this.perms.push(f);
          continue;
        }
        this.fx.push(f);
        for (const x of f.add) push(this.byAdd, x.op, f);
        for (const x of f.del) push(this.byDel, x.op, f);
      }
    }
  }

  /** Find a chain from X to Y and confirm each link with the kernel. */
  prove(X: Seq, Y: Seq, ms = 1500, wide = false): Chain | null {
    if (same(X, Y)) return [];
    const key = show(X) + '>' + show(Y) + (wide ? '!' : '');
    const hit = this.memo.get(key);
    if (hit !== undefined) return hit;
    this.deadline = Date.now() + ms;
    this.wide = wide;
    const cert = certs[certKey(X, Y)];
    if (cert) {
      const c = cert.map(([id, s]) => ({ id, s: parse(s)! }));
      if (c.every((l) => l.s) && this.replay(X, Y, c)) return c;
    }
    let c = this.solve(X, Y, 0);
    if (c && !this.replay(X, Y, c)) c = null;
    if (this.memo.size > 5000) this.memo.clear();
    this.memo.set(key, c);
    return c;
  }

  replay(X: Seq, Y: Seq, c: Chain): boolean {
    let cur = X;
    for (const l of c) {
      if (!this.rs.check(l.id, cur, l.s)) return false;
      cur = l.s;
    }
    return same(cur, Y);
  }

  private late() {
    return Date.now() > this.deadline;
  }

  private one(X: Seq, Y: Seq): Chain | null {
    if (same(X, Y)) return [];
    const d = this.rs.single(X, Y);
    return d ? [{ s: Y, id: d.rule.id }] : null;
  }

  private solve(X: Seq, Y: Seq, depth: number): Chain | null {
    const direct = this.one(X, Y);
    if (direct) return direct;
    if (depth > 6 || this.late()) return null;
    return this.split(X, Y, depth) ?? this.aliased(X, Y, depth) ?? this.core(X, Y, depth);
  }

  /** Solve independent parts separately. */
  private split(X: Seq, Y: Seq, depth: number): Chain | null {
    if (!X.some(isB) && !Y.some(isB) && depth > 1) return null;
    let lo = 0;
    while (lo < X.length && lo < Y.length && eq(X[lo]!, Y[lo]!)) lo++;
    let k = 0;
    while (k < X.length - lo && k < Y.length - lo && eq(X[X.length - 1 - k]!, Y[Y.length - 1 - k]!)) k++;
    const mx = X.slice(lo, X.length - k), my = Y.slice(lo, Y.length - k);
    const pre = X.slice(0, lo), post = X.slice(X.length - k);
    const wrap = (c: Chain): Chain => c.map((l) => ({ s: [...pre, ...l.s, ...post], id: l.id }));
    if (mx.length && mx.length === my.length && mx.every((x, i) => eq(x, my[i]!) || (isB(x) && isB(my[i]) && x.c?.s === (my[i] as Branch).c?.s))) {
      const cur = mx.slice();
      const out: Chain = [];
      let ok = true;
      for (let i = 0; i < mx.length && ok; i++) {
        if (eq(cur[i]!, my[i]!)) continue;
        for (const arm of ['t', 'f'] as const) {
          const a = (cur[i] as Branch)[arm], b = (my[i] as Branch)[arm];
          if (same(a, b)) continue;
          const r = this.solve(a, b, depth + 1);
          if (!r) {
            ok = false;
            break;
          }
          for (const l of r) {
            cur[i] = withArm(cur[i] as Branch, arm, l.s);
            out.push({ s: cur.slice(), id: l.id });
          }
        }
      }
      if (ok) return wrap(out);
    }
    for (let a = 1; a < mx.length - 1; a++) {
      const b = my.findIndex((y, q) => q > 0 && q < my.length - 1 && eq(y, mx[a]!));
      if (b < 0) continue;
      const r1 = this.solve(mx.slice(0, a), my.slice(0, b), depth + 2);
      if (!r1) break;
      const r2 = this.solve(mx.slice(a + 1), my.slice(b + 1), depth + 2);
      if (!r2) break;
      return wrap([...r1.map((l) => ({ s: [...l.s, ...mx.slice(a)], id: l.id })), ...r2.map((l) => ({ s: [...my.slice(0, b + 1), ...l.s], id: l.id }))]);
    }
    return null;
  }

  /**
   * When a definition equates two branch conditions (\Pe and \Oe), unfold every
   * such condition, apply the rules written for the defined form, and fold back.
   */
  private aliased(X: Seq, Y: Seq, depth: number): Chain | null {
    if (depth > 3) return null;
    const conv = (S: Seq, from: string, to: string): { s: Seq; c: Chain } | null => {
      const c: Chain = [];
      let cur = S;
      const none: Hints = { fresh: [], any: [], frags: [] };
      const walk = (s: Seq, lift: (n: Seq) => Seq) => {
        for (let i = 0; i < s.length; i++) {
          const x = s[i]!;
          if (!isB(x)) continue;
          if (x.c?.op === from) {
            for (const d of this.alias) {
              if ((d.A[0] as Branch).c!.op !== from || (d.B[0] as Branch).c!.op !== to) continue;
              const r = rewrites(d, s, none, i, i, 1)[0];
              if (r) {
                s = r.s;
                c.push({ s: lift(s), id: d.rule.id });
                break;
              }
            }
          }
          for (const arm of ['t', 'f'] as const) {
            const here = s;
            const inner = walk((here[i] as Branch)[arm], (n) => {
              const o = here.slice();
              o[i] = withArm(here[i] as Branch, arm, n);
              return lift(o);
            });
            if (inner !== (here[i] as Branch)[arm]) {
              s = here.slice();
              s[i] = withArm(here[i] as Branch, arm, inner);
            }
          }
        }
        return s;
      };
      cur = walk(S, (n) => n);
      return c.length ? { s: cur, c } : null;
    };
    const tried = new Set<string>();
    for (const d of this.alias) {
      const from = (d.A[0] as Branch).c!.op, to = (d.B[0] as Branch).c!.op;
      if (tried.has(from + to) || to !== '\\Oe') continue;
      tried.add(from + to);
      const a = conv(X, from, to), b = conv(Y, from, to);
      if (!a || !b) continue;
      const mid = this.one(a.s, b.s) ?? this.split(a.s, b.s, 4) ?? this.beam(a.s, b.s, 250, 6);
      if (mid) return [...a.c, ...mid, ...reverse(Y, b.c)];
    }
    return null;
  }

  private core(X: Seq, Y: Seq, depth: number): Chain | null {
    const flat = !X.some(isB) && !Y.some(isB);
    if (flat) {
      for (const lvl of this.wide && depth < 3 ? [0, 1, 2] : [0, 1]) {
        const r = this.plan(X, Y, lvl);
        if (r) return r;
        const b = this.plan(Y, X, lvl);
        if (b) return reverse(Y, b);
      }
      return depth > 1 ? null : this.beam(X, Y, this.wide ? 1500 : 200, 6);
    }
    const f = this.factor(X, Y, depth);
    if (f) return f;
    const g = this.factor(Y, X, depth);
    if (g) return reverse(Y, g);
    const ms = this.wide ? 2500 : depth ? 250 : 500;
    const r = this.beam(X, Y, ms, this.wide ? 14 : 8);
    if (r) return r;
    const b = this.beam(Y, X, ms * 0.7, this.wide ? 10 : 6);
    return b ? reverse(Y, b) : null;
  }

  // ---------- flat planning ----------
  private flip(x: Item): Atom | null {
    if (!isA(x) || x.a.length !== 2 || x.a[0] === x.a[1]) return null;
    const d = this.flips.get(x.op);
    return d && matchFlat(d.A, [x], 0) ? atom(x.op, [x.a[1]!, x.a[0]!]) : null;
  }
  private ck = (x: Item): string => {
    const f = this.flip(x);
    return f && f.s < x.s ? f.s : x.s;
  };
  private expand(x: Item): { s: Seq; id: string; back: string } | null {
    if (!isA(x)) return null;
    const u = this.unfold.get(x.op);
    if (!u) return null;
    const r = rewrites(u.d, [x], { fresh: [], any: [], frags: [] }, 0, 0, 1)[0];
    return r ? { s: r.s, id: u.d.rule.id, back: u.back.rule.id } : null;
  }

  /** Exchange neighbours i and i+1 using only swap, symmetry and unfolding rules. */
  private cross(S: Seq, i: number, deep = 2): Chain | null {
    const x = S[i]!, y = S[i + 1]!;
    const key = x.s + ',' + y.s + deep;
    let r = this.crossMemo.get(key);
    if (r === undefined) {
      r = this.cross2([x, y], 0, deep);
      if (this.crossMemo.size > 50000) this.crossMemo.clear();
      this.crossMemo.set(key, r);
    }
    if (r) return r.map((l) => ({ s: [...S.slice(0, i), ...l.s, ...S.slice(i + 2)], id: l.id }));
    return this.guarded(S, i);
  }

  private guarded(S: Seq, i: number): Chain | null {
    for (const f of this.perms) {
      const n = f.d.A.length;
      if (n < 3 || i + 2 < n) continue;
      const A = f.d.A, B = f.d.B;
      if (!eq(A[n - 1]!, B[n - 2]!) || !eq(A[n - 2]!, B[n - 1]!) || !same(A.slice(0, n - 2), B.slice(0, n - 2))) continue;
      if (matchFlat(A, S, i + 2 - n)) {
        const o = S.slice();
        [o[i], o[i + 1]] = [S[i + 1]!, S[i]!];
        return [{ s: o, id: f.d.rule.id }];
      }
    }
    return null;
  }

  private cross2(S: Seq, i: number, deep: number): Chain | null {
    const x = S[i]!, y = S[i + 1]!;
    const put = (mid: Seq) => [...S.slice(0, i), ...mid, ...S.slice(i + 2)];
    const d = this.rs.swapRule(x, y);
    if (d) return [{ s: put([y, x]), id: d.rule.id }];
    const fx = this.flip(x), fy = this.flip(y);
    for (const [a, b] of [[fx, y], [x, fy], [fx, fy]] as [Item | null, Item | null][]) {
      if (!a || !b) continue;
      const e = this.rs.swapRule(a, b);
      if (!e) continue;
      const out: Chain = [];
      const fid = (z: Item) => this.flips.get((z as Atom).op)!.rule.id;
      if (a !== x) out.push({ s: put([a, y]), id: fid(x) });
      if (b !== y) out.push({ s: put([a, b]), id: fid(y) });
      out.push({ s: put([b, a]), id: e.rule.id });
      if (b !== y) out.push({ s: put([y, a]), id: fid(y) });
      if (a !== x) out.push({ s: put([y, x]), id: fid(x) });
      return out;
    }
    if (!deep) return null;
    for (const side of [0, 1]) {
      const z = side ? y : x, o = side ? x : y;
      const ex = this.expand(z);
      if (!ex) continue;
      let cur = put(side ? [o, ...ex.s] : [...ex.s, o]);
      const out: Chain = [{ s: cur, id: ex.id }];
      let ok = true;
      for (let k = 0; k < ex.s.length && ok; k++) {
        const r = this.cross(cur, side ? i + k : i + ex.s.length - 1 - k, deep - 1);
        if (!r) ok = false;
        else {
          out.push(...r);
          cur = r[r.length - 1]!.s;
        }
      }
      if (ok) return [...out, { s: put([y, x]), id: ex.back }];
    }
    return null;
  }

  private move(S: Seq, from: number, to: number, out: Chain): Seq | null {
    let cur = S;
    for (let i = from; i !== to; i += from < to ? 1 : -1) {
      if (this.late()) return null;
      const r = this.cross(cur, from < to ? i : i - 1);
      if (!r) return null;
      out.push(...r);
      cur = r[r.length - 1]!.s;
    }
    return cur;
  }

  private reorder(X: Seq, Y: Seq, inner = false): Chain | null {
    if (X.length !== Y.length) return null;
    const out: Chain = [];
    let cur = X.slice();
    const need = bag(Y), have = bag(X);
    for (let i = 0; i < cur.length; i++) {
      const x = cur[i]!;
      if ((have.get(x.s) ?? 0) <= (need.get(x.s) ?? 0)) continue;
      const f = this.flip(x);
      if (!f || (need.get(f.s) ?? 0) <= (have.get(f.s) ?? 0)) return null;
      have.set(x.s, have.get(x.s)! - 1);
      have.set(f.s, (have.get(f.s) ?? 0) + 1);
      cur = cur.slice();
      cur[i] = f;
      out.push({ s: cur, id: this.flips.get(f.op)!.rule.id });
    }
    if (same(cur, Y)) return out;
    for (const back of [false, true]) {
      let s: Seq | null = cur;
      const path: Chain = [];
      for (let n = 0; n < Y.length && s; n++) {
        const k = back ? Y.length - 1 - n : n;
        if (eq(s[k]!, Y[k]!)) continue;
        let j = k;
        while (j >= 0 && j < s.length && !eq(s[j]!, Y[k]!)) j += back ? -1 : 1;
        s = this.move(s, j, k, path);
      }
      if (s) return [...out, ...path];
    }
    if (inner) return null;
    // Unfold every defined condition, reorder the parts, and fold again.
    const open = (S: Seq): { s: Seq; c: Chain } => {
      let s = S;
      const c: Chain = [];
      for (let i = 0; i < s.length; i++) {
        const ex = this.expand(s[i]!);
        if (!ex) continue;
        s = [...s.slice(0, i), ...ex.s, ...s.slice(i + 1)];
        c.push({ s, id: ex.id });
        i--;
      }
      return { s, c };
    };
    const ox = open(cur), oy = open(Y);
    if (ox.c.length && oy.c.length) {
      const r = this.reorder(ox.s, oy.s, true);
      if (r) return [...out, ...ox.c, ...r, ...reverse(Y, oy.c)];
    }
    // A permutation rule may carry a group across.
    const score = (s: Seq) => {
      const pos = new Map<string, number[]>();
      Y.forEach((y, i) => pos.set(this.ck(y), [...(pos.get(this.ck(y)) ?? []), i]));
      const m = s.map((x) => pos.get(this.ck(x))?.shift() ?? 0);
      let v = 0;
      for (let i = 0; i < m.length; i++) for (let j = i + 1; j < m.length; j++) if (m[i]! > m[j]!) v += this.rs.swapRule(s[j]!, s[i]!) || this.rs.swapRule(s[i]!, s[j]!) ? 1 : 100;
      return v;
    };
    let best = score(cur);
    for (let it = 0; it < 4 && !this.late(); it++) {
      let pick: { c: Chain; v: number } | null = null;
      for (const f of this.perms) {
        if (this.late()) break;
        if (f.d.A.length < 3 || f.d.A.length > cur.length) continue;
        for (const m of this.matches(cur, f.d.A as Atom[], new Map(), 4)) {
          const c = this.apply(cur, f, m);
          if (!c?.length) continue;
          const v = score(c[c.length - 1]!.s);
          if (v < (pick?.v ?? best)) pick = { c, v };
        }
      }
      if (!pick) return null;
      out.push(...pick.c);
      cur = pick.c[pick.c.length - 1]!.s;
      best = pick.v;
      const r = this.reorder(cur, Y, true);
      if (r) return [...out, ...r];
    }
    return null;
  }

  private bind(p: Atom, t: Item, env: Map<string, string>): Map<string, string> | null {
    if (!isA(t) || p.op !== t.op || p.a.length !== t.a.length) return null;
    let e = env;
    for (let i = 0; i < p.a.length; i++) {
      const v = p.a[i]!, w = t.a[i]!;
      if (isConst(v) || isConst(w)) {
        if (v !== w) return null;
        continue;
      }
      const b = e.get(v);
      if (b === w) continue;
      if (b !== undefined) return null;
      for (const u of e.values()) if (u === w) return null;
      if (e === env) e = new Map(env);
      e.set(v, w);
    }
    return e;
  }

  private matches(S: Seq, A: Atom[], env0: Map<string, string>, limit: number): { idx: number[]; fl: boolean[]; env: Map<string, string> }[] {
    const out: { idx: number[]; fl: boolean[]; env: Map<string, string> }[] = [];
    const idx: number[] = [], fl: boolean[] = [];
    const seen = new Set<string>();
    let budget = 300;
    const go = (k: number, env: Map<string, string>) => {
      if (out.length >= limit || budget-- < 0) return;
      if (k === A.length) {
        const key = idx.map((i) => S[i]!.s).join();
        if (!seen.has(key)) {
          seen.add(key);
          out.push({ idx: idx.slice(), fl: fl.slice(), env });
        }
        return;
      }
      for (let i = 0; i < S.length; i++) {
        const t = S[i]!;
        if (!isA(t) || t.op !== A[k]!.op || idx.slice(0, k).includes(i)) continue;
        let e = this.bind(A[k]!, t, env);
        idx[k] = i;
        if (e) {
          fl[k] = false;
          go(k + 1, e);
        }
        const f = this.flip(t);
        if (f && (e = this.bind(A[k]!, f, env))) {
          fl[k] = true;
          go(k + 1, e);
        }
      }
    };
    go(0, env0);
    return out;
  }

  private instA(p: Atom, env: Map<string, string>): Atom {
    return atom(p.op, p.a.map((v) => (isConst(v) ? v : env.get(v)!)));
  }

  private apply(S: Seq, f: Fx, m: { idx: number[]; fl: boolean[]; env: Map<string, string> }, at = S.length): Chain | null {
    const B = (f.d.B as Atom[]).map((b) => this.instA(b, m.env));
    const n = m.idx.length;
    if (!n) return [{ s: [...S.slice(0, at), ...B, ...S.slice(at)], id: f.d.rule.id }];
    const base: Chain = [];
    const s0 = S.slice();
    m.idx.forEach((i, k) => {
      if (!m.fl[k]) return;
      s0[i] = this.flip(s0[i]!)!;
      base.push({ s: s0.slice(), id: this.flips.get((s0[i] as Atom).op)!.rule.id });
    });
    const anchors = [...new Set([n - 1, 0, Math.floor(n / 2)])];
    for (const an of anchors) {
      const out = base.slice();
      let cur: Seq | null = s0;
      const ids = s0.map((_, i) => i);
      const mv = (id: number, to: number) => {
        const from = ids.indexOf(id);
        if (from === to) return true;
        const r = this.move(cur!, from, to, out);
        if (!r) return false;
        cur = r;
        ids.splice(from, 1);
        ids.splice(to, 0, id);
        return true;
      };
      let ok = true;
      for (let k = an - 1; k >= 0 && ok; k--) {
        const i = ids.indexOf(m.idx[k]!), j = ids.indexOf(m.idx[k + 1]!);
        ok = mv(m.idx[k]!, i < j ? j - 1 : j);
      }
      for (let k = an + 1; k < n && ok; k++) {
        const i = ids.indexOf(m.idx[k]!), j = ids.indexOf(m.idx[k - 1]!);
        ok = mv(m.idx[k]!, i < j ? j : j + 1);
      }
      if (!ok) continue;
      const st = ids.indexOf(m.idx[0]!);
      out.push({ s: [...cur!.slice(0, st), ...B, ...cur!.slice(st + n)], id: f.d.rule.id });
      return out;
    }
    return null;
  }

  private plan(X: Seq, Y: Seq, lvl: number): Chain | null {
    const T = bag(Y, this.ck);
    const d0 = bagDist(bag(X, this.ck), T);
    if (d0 === 0) return this.reorder(X, Y);
    const xs = names(X), ys = names(Y);
    const fresh = [...ys].filter((v) => !xs.has(v));
    const madeY = new Set<string>();
    eachAtom([...X, ...Y], (x) => {
      const c = created(x);
      if (c) madeY.add(c);
    });
    const old = [...ys].filter((v) => !madeY.has(v));
    const stop = Math.min(this.deadline, Date.now() + [300, 500, 2500][lvl]!);
    const width = [5, 10, 14][lvl]!;
    const sig = (s: Seq) => s.map(this.ck).sort().join();
    const seen = new Set([sig(X)]);
    let beam = [{ s: X, c: [] as Chain, d: d0 }];
    for (let depth = 0; depth < d0 + 6 && beam.length && Date.now() < stop; depth++) {
      const next: typeof beam = [];
      for (const node of beam) {
        if (Date.now() > stop) break;
        const S = node.s;
        const add = minus(Y, S, this.ck), del = minus(S, Y, this.ck);
        const ops = new Set(S.map((x) => (x as Atom).op));
        const cands: { f: Fx; m: { idx: number[]; fl: boolean[]; env: Map<string, string> }; d: number; at: number }[] = [];
        const tried = new Set<string>();
        const consider = (f: Fx, env0: Map<string, string>) => {
          if (cands.length > 400 || f.d.freeV.length > 3 || !f.d.need.every((o) => ops.has(o))) return;
          const ms = f.d.A.length ? this.matches(S, f.d.A as Atom[], env0, 8) : [{ idx: [], fl: [], env: env0 }];
          for (const m of ms) {
            let envs = [m.env];
            for (const v of f.d.freeV) {
              if (m.env.has(v)) continue;
              const made = (f.d.B as Atom[]).some((b) => created(b) === v);
              const pool = made ? fresh : old;
              const nx: Map<string, string>[] = [];
              for (const e of envs) for (const w of pool) if (![...e.values()].includes(w)) nx.push(new Map(e).set(v, w));
              envs = nx.slice(0, 12);
            }
            for (const env of envs) {
              const B = (f.d.B as Atom[]).map((b) => this.instA(b, env));
              const key = m.idx.map((i) => S[i]!.s).join() + '>' + show(B);
              if (tried.has(key)) continue;
              tried.add(key);
              const Z = [...S.filter((_, i) => !m.idx.includes(i)), ...B];
              const d = bagDist(bag(Z, this.ck), T);
              if (d > node.d + (lvl ? lvl : -1)) continue;
              let at = S.length;
              if (!m.idx.length) {
                const yi = Y.findIndex((y) => this.ck(y) === this.ck(B[0]!));
                at = 0;
                for (let q = yi - 1; q >= 0; q--) {
                  const k = S.findIndex((x) => this.ck(x) === this.ck(Y[q]!));
                  if (k >= 0) {
                    at = k + 1;
                    break;
                  }
                }
              }
              cands.push({ f, m: { ...m, env }, d, at });
            }
          }
        };
        for (const y of add) for (const f of this.byAdd.get((y as Atom).op) ?? []) for (const p of f.add) {
          if (p.op !== (y as Atom).op) continue;
          const e = this.bind(p, y, new Map());
          if (e) consider(f, e);
          const fy = this.flip(y);
          const e2 = fy && this.bind(p, fy, new Map());
          if (e2) consider(f, e2);
        }
        for (const x of del) for (const f of this.byDel.get((x as Atom).op) ?? []) for (const p of f.del) {
          if (p.op !== (x as Atom).op) continue;
          const e = this.bind(p, x, new Map());
          if (e) consider(f, e);
        }
        if (lvl > 1) for (const f of this.fx) if (f.d.A.length && f.d.A.length <= 3 && !f.d.freeV.length) consider(f, new Map());
        cands.sort((a, b) => a.d - b.d || a.f.d.A.length + a.f.d.B.length - b.f.d.A.length - b.f.d.B.length);
        let taken = 0;
        for (const cd of cands) {
          if (taken >= width || Date.now() > stop) break;
          const c = this.apply(S, cd.f, cd.m, cd.at);
          if (!c) continue;
          const Z = c[c.length - 1]!.s;
          const g = sig(Z);
          if (seen.has(g)) continue;
          seen.add(g);
          taken++;
          const path = [...node.c, ...c];
          if (cd.d === 0) {
            const r = this.reorder(Z, Y);
            if (r) return [...path, ...r];
            continue;
          }
          next.push({ s: Z, c: path, d: cd.d });
        }
      }
      next.sort((a, b) => a.d - b.d || a.c.length - b.c.length);
      beam = next.slice(0, width);
    }
    return null;
  }

  // ---------- branches ----------
  /** Move items one at a time into both arms of a following branch. */
  private factor(X: Seq, Y: Seq, depth: number): Chain | null {
    for (let i = 0; i < X.length; i++) {
      const b = X[i]!;
      if (!isB(b)) continue;
      for (let j = 0; j < Y.length; j++) {
        const g = Y[j]!;
        if (!isB(g) || g.c?.s !== b.c?.s || eq(b, g)) continue;
        const id = (x: Item) => x.s;
        const gone = minus(X.slice(0, i), Y.slice(0, j), id);
        const into = minus(g.t, b.t, id);
        const enter = gone.filter((x) => into.some((y) => eq(x, y)));
        if (!enter.length) continue;
        let cur = X;
        const out: Chain = [];
        let at = i;
        for (const x of [...enter].reverse()) {
          const k = cur.slice(0, at).map(id).lastIndexOf(x.s);
          if (k < 0) return null;
          const moved = this.move(cur, k, at - 1, out);
          if (!moved) return null;
          cur = moved;
          const r = this.enter(cur, at - 1, x);
          if (!r) return null;
          out.push(...r);
          cur = r[r.length - 1]!.s;
          at--;
        }
        const rest = this.solve(cur, Y, depth + 2);
        return rest ? [...out, ...rest] : null;
      }
    }
    return null;
  }

  /** Move item k into both arms of the branch after it, flipping symmetric relations if needed. */
  private enter(S: Seq, k: number, x: Item): Chain | null {
    const b = S[k + 1] as Branch;
    const put = (mid: Seq) => [...S.slice(0, k), ...mid, ...S.slice(k + 2)];
    const fc = b.c ? this.flip(b.c) : null;
    for (const c of [b.c, ...(fc ? [fc] : [])]) for (const y of [x, ...(this.flip(x) ? [this.flip(x)!] : [])]) {
      const pre: Chain = [];
      let cur = S;
      const turn = (from: Seq, to: Seq) => {
        const r = this.one(from, to) ?? this.aliased(from, to, 0);
        if (r) {
          pre.push(...r);
          cur = to;
        }
        return !!r;
      };
      if (y !== x && !turn(cur, put([y, b]))) continue;
      if (c !== b.c && !turn(cur, put([y, branch('Bb', c, b.t, b.f)]))) continue;
      const inner = branch('Bb', c, [y, ...b.t], [y, ...b.f]);
      const r = this.one(cur, put([inner]));
      if (!r) continue;
      pre.push(...r);
      cur = put([inner]);
      if (c !== b.c && !turn(cur, put([branch('Bb', b.c, inner.t, inner.f)]))) continue;
      if (y !== x) {
        if (!turn(cur, put([branch('Bb', b.c, [x, ...b.t], inner.f)]))) continue;
        if (!turn(cur, put([branch('Bb', b.c, [x, ...b.t], [x, ...b.f])]))) continue;
      }
      return pre;
    }
    return null;
  }

  private feats(s: Seq, path = '', m = new Map<string, number>()): Map<string, number> {
    const inc = (k: string, w: number) => m.set(k, (m.get(k) ?? 0) + w);
    let prev = '^';
    for (const x of s) {
      let k = x.s;
      if (isB(x)) {
        k = '[' + (x.c?.s ?? '') + ']';
        this.feats(x.t, path + k + 't/', m);
        this.feats(x.f, path + k + 'f/', m);
      }
      inc(path + k, 1);
      inc('~' + k, 0.5);
      inc(path + prev + '>' + k, 0.15);
      prev = k;
    }
    return m;
  }

  private beam(X: Seq, Y: Seq, ms: number, width: number): Chain | null {
    const stop = Math.min(this.deadline, Date.now() + ms);
    const vx = names(X), vy = names(Y);
    const frags: Seq[] = [[]];
    const coll = (s: Seq) => s.forEach((x, i) => {
      if (frags.length < 16) frags.push(s.slice(i));
      if (isB(x)) {
        coll(x.t);
        coll(x.f);
      }
    });
    coll(Y);
    const hints: Hints = { fresh: [...vy].filter((v) => !vx.has(v)), any: [...vy], frags };
    const ops = new Set<string>(['\\Or', '\\Oe']);
    eachAtom([...X, ...Y], (x) => ops.add(x.op));
    if (this.wide) for (const o of ['\\Ps', '\\nPs', '\\Pu', '\\nPu', '\\Os', '\\Oc', '\\Pe', '\\nPe']) ops.add(o);
    const usable = new Set(this.rs.all.filter((d) => d.freeV.length <= 3 && d.freeH.length <= 1 && d.gives.every((o) => ops.has(o))));
    const keep = new Set<string>();
    const inY = new Set<string>();
    eachItem(Y, (x) => isB(x) && inY.add(x.s));
    eachItem(X, (x) => isB(x) && inY.has(x.s) && keep.add(x.s));
    const T = this.feats(Y);
    const goal = show(Y);
    const gen = (S: Seq, lift: (s: Seq) => Seq, out: Chain) => {
      const have = new Set<string>();
      eachAtom(S, (x) => have.add(x.op));
      const run = (l: Directed[] | undefined, i: number) => {
        if (!l) return;
        for (const d of l) {
          if (!usable.has(d) || !d.need.every((o) => have.has(o))) continue;
          if (!d.A.length && !hints.fresh.length) continue;
          for (const r of rewrites(d, S, hints, i, i, 8)) out.push({ s: lift(r.s), id: d.rule.id });
        }
      };
      for (let i = 0; i <= S.length && Date.now() < stop; i++) {
        const x = S[i];
        if (x) run(this.rs.byKey.get(isA(x) ? x.op : '{'), i);
        run(this.rs.unkeyed, i);
        if (isB(x) && !keep.has(x.s)) for (const arm of ['t', 'f'] as const) gen(x[arm], (n) => {
          const o = S.slice();
          o[i] = withArm(x, arm, n);
          return lift(o);
        }, out);
      }
    };
    const seen = new Set([show(X)]);
    let beam = [{ s: X, c: [] as Chain, d: bagDist(this.feats(X), T) }];
    for (let depth = 0; depth < 16 && beam.length && Date.now() < stop; depth++) {
      const next: typeof beam = [];
      for (const n of beam) {
        if (Date.now() > stop) break;
        const out: Chain = [];
        gen(n.s, (s) => s, out);
        for (const l of out) {
          const k = show(l.s);
          if (k === goal) return [...n.c, l];
          if (seen.has(k)) continue;
          seen.add(k);
          next.push({ s: l.s, c: [...n.c, l], d: bagDist(this.feats(l.s), T) });
        }
      }
      next.sort((a, b) => a.d - b.d);
      beam = next.slice(0, width);
    }
    return null;
  }
}

/** Recorded chains, keyed by the two sides. They are replayed, never trusted. */
export type Certificates = Record<string, [string, string][]>;
export const certKey = (X: Seq, Y: Seq) => {
  const s = show(X) + '>' + show(Y);
  let a = 0x811c9dc5, b = 5381;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    a = Math.imul(a ^ c, 0x01000193) >>> 0;
    b = (Math.imul(b, 33) + c) >>> 0;
  }
  return a.toString(36) + b.toString(36);
};
let certs: Certificates = {};
export function setCertificates(c: Certificates): void {
  certs = c;
}

export interface Justification {
  ok: boolean;
  steps: ChainStep[];
  reason?: string;
}

const provers = new Map<string, Prover>();
export function proverFor(rules: StrictRule[]): Prover {
  const key = rules.length + ':' + rules.map((r) => r.id).join(',') + (rules[0]?.id.startsWith('hyp') ? rules[0].leftSide + rules[0].rightSide : '');
  let p = provers.get(key);
  if (!p) {
    if (provers.size > 8) provers.clear();
    p = new Prover(new RuleSet(rules));
    provers.set(key, p);
  }
  return p;
}

/**
 * Justify left ⟺ right from `rules` alone: one application of one rule, or a
 * chain of such applications. The caller passes only rules that may be used.
 */
export function justify(left: string, right: string, rules: StrictRule[] | Prover, ms = 1500, wide = false): Justification {
  const X = parse(left), Y = parse(right);
  if (!X || !Y) return { ok: false, steps: [], reason: `Cannot read ${!X ? left : right}` };
  const p = rules instanceof Prover ? rules : proverFor(rules);
  const c = p.prove(X, Y, ms, wide);
  if (!c) return { ok: false, steps: [], reason: 'No chain of earlier rules leads from one side to the other' };
  return {
    ok: true,
    steps: c.map((l) => {
      const r = p.rs.byId.get(l.id)![0]!.rule;
      return { ruleId: r.id, ruleLeft: r.leftSide, ruleRight: r.rightSide, result: show(l.s) };
    }),
  };
}

/** One application of one rule, in the shape the older single-rule callers expect. */
export function checkOneRule(targetLeft: string, targetRight: string, ruleLeft: string, ruleRight: string): {
  match: boolean;
  inferenceRule?: string;
  matchPosition?: { side: 'left' | 'right' | 'both'; description: string };
} {
  const X = parse(targetLeft), Y = parse(targetRight);
  if (!X || !Y || same(X, Y)) return { match: false };
  const hit = new RuleSet([{ id: 'rule', leftSide: ruleLeft, rightSide: ruleRight }]).single(X, Y);
  return hit ? { match: true, inferenceRule: 'Equivalent Substitution', matchPosition: { side: 'both', description: 'One application of this rule' } } : { match: false };
}
