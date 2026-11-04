/**
 * Mid-step search for ch20: given failing hop A->B (comma lists), find single-step mids
 * via weighted lazy A* over swap / insert / delete / rewrite moves validated by just().
 */
import { ensure, just, Hyp } from './ch23m-lab';

export function splitItems(expr: string): string[] {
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
export function joinItems(items: string[]): string {
  return ', ' + items.join(', ') + ',';
}
const fp = (x: string) => x.replace(/\s+/g, '');
/** alias for heuristic matching: In Ps x ~ In Pn x */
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
  state.forEach((s, si) => {
    const k = alias(s);
    const u = used.get(k) ?? 0;
    const l = gpos.get(k);
    if (l && u < l.length) {
      seq.push(l[u]!);
      used.set(k, u + 1);
    } else unmatched.push(si);
  });
  const ins = goal.length - seq.length;
  let inv = 0;
  for (let i = 0; i < seq.length; i++) for (let j = i + 1; j < seq.length; j++) if (seq[i]! > seq[j]!) inv++;
  let pen = 0;
  for (const i of unmatched) {
    const m = fp(state[i]!).match(/^(.+)\\On$/);
    if (!m) continue;
    for (const j of unmatched) if (fp(state[j]!) === m[1] + '\\Op') pen += Math.max(0, Math.abs(i - j) - 1);
  }
  if (goal.some((g) => fp(g) === '\\Or')) {
    const po = state.findIndex((s) => fp(s) === '\\Or');
    if (po >= 0) for (const i of unmatched) pen += Math.max(0, Math.abs(i - po) - 1);
  }
  return unmatched.length + ins + inv + pen;
}

export function searchMids(
  thm: number,
  A: string,
  B: string,
  hyp: Hyp,
  opts: { maxExp?: number; extra?: string[]; W?: number; ms?: number; wrap?: (items: string[]) => string } = {}
): string[] | null {
  const a = splitItems(A);
  const b = splitItems(B);
  const wrap = opts.wrap ?? joinItems;
  const goalKey = fp(joinItems(b));
  const maxExp = opts.maxExp ?? 1500;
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
  const delKeys = new Set([...toDelete, ...(opts.extra ?? [])].map(fp));

  type N = { st: string[]; g: number; f: number; parent: N | null };
  const open: N[] = [{ st: a, g: 0, f: W * heuristic(a, b), parent: null }];
  const seen = new Set<string>();
  const memo = new Map<string, boolean>();
  const edgeOk = (x: string[], y: string[]) => {
    const k = fp(joinItems(x)) + '=>' + fp(joinItems(y));
    let r = memo.get(k);
    if (r === undefined) {
      r = !!just(thm, wrap(x), wrap(y), hyp);
      memo.set(k, r);
    }
    return r;
  };
  let exp = 0;
  const deadline = Date.now() + (opts.ms ?? 40000);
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
      return path.slice(1, -1).map(wrap);
    }
    exp++;
    const push = (st: string[]) => {
      const k = fp(joinItems(st));
      if (seen.has(k)) return;
      open.push({ st, g: n.g + 1, f: n.g + 1 + W * heuristic(st, b), parent: n });
    };
    const st = n.st;
    for (let i = 0; i + 1 < st.length; i++) {
      if (fp(st[i]!) === fp(st[i + 1]!)) continue;
      const s = st.slice();
      [s[i], s[i + 1]] = [s[i + 1]!, s[i]!];
      push(s);
    }
    // single deletes
    for (let i = 0; i < st.length; i++) {
      if (delKeys.has(fp(st[i]!))) push([...st.slice(0, i), ...st.slice(i + 1)]);
    }
    // pair deletes x On, x Op (adjacent, either order)
    for (let i = 0; i + 1 < st.length; i++) {
      const m = fp(st[i]!).match(/^(.+)\\On$/);
      if (m && fp(st[i + 1]!) === m[1] + '\\Op' && delKeys.has(fp(st[i]!)) && delKeys.has(fp(st[i + 1]!)))
        push([...st.slice(0, i), ...st.slice(i + 2)]);
    }
    const cur = cnt(st);
    // pair insertion
    for (const x of insCands) {
      const m = x.match(/^(.+?) \\On$/);
      if (!m) continue;
      const op = m[1] + ' \\Op';
      if (!toInsert.some((y) => fp(y) === fp(op))) continue;
      if ((cur.get(fp(x)) ?? 0) >= (cb.get(fp(x)) ?? 0)) continue;
      for (let p = 0; p <= st.length; p++) push([...st.slice(0, p), x, op, ...st.slice(p)]);
    }
    for (const x of insCands) {
      const need = (cb.get(fp(x)) ?? 0) - (cur.get(fp(x)) ?? 0);
      if (need <= 0 && !(opts.extra ?? []).includes(x)) continue;
      for (let p = 0; p <= st.length; p++) push([...st.slice(0, p), x, ...st.slice(p)]);
    }
    // replace: swap one unmatched item for a candidate item (e.g. Pu/nPe rewrites)
    for (let i = 0; i < st.length; i++) {
      if (!delKeys.has(fp(st[i]!))) continue;
      for (const x of insCands) {
        if (fp(x) === fp(st[i]!)) continue;
        if ((cur.get(fp(x)) ?? 0) >= (cb.get(fp(x)) ?? 0) && !(opts.extra ?? []).includes(x)) continue;
        push([...st.slice(0, i), x, ...st.slice(i + 1)]);
      }
    }
    // next-order rewrite: In Ps x, x On <-> x On, In Pn x
    for (let i = 0; i + 1 < st.length; i++) {
      const m = fp(st[i]!).match(/^\\In\\Ps(.+)$/);
      if (m && fp(st[i + 1]!) === m[1] + '\\On') {
        const x = rep.get(fp(st[i]!))!.replace(/^\\In \\Ps /, '');
        push([...st.slice(0, i), st[i + 1]!, `\\In \\Pn ${x}`, ...st.slice(i + 2)]);
      }
      const m2 = fp(st[i + 1]!).match(/^\\In\\Pn(.+)$/);
      if (m2 && fp(st[i]!) === m2[1] + '\\On') {
        const x = st[i + 1]!.replace(/^\\In \\Pn /, '');
        push([...st.slice(0, i), `\\In \\Ps ${x}`, st[i]!, ...st.slice(i + 2)]);
      }
    }
  }
  return null;
}



