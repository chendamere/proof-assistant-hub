/**
 * Find mid-path justifications for cluster 23-35 failing hops.
 */
import { just, stepsFor, fingerprint, ensure } from './ch24-lab.ts';
import { searchMids, splitItems, joinItems } from './ch23m-mid.ts';
import fs from 'fs';

// Patch: ch23m-mid imports just from ch23m-lab. Re-implement thin search here using ch24 just.
function fp(x: string) {
  return x.replace(/\s+/g, '');
}

function searchCh24(
  thm: number,
  A: string,
  B: string,
  opts: { maxExp?: number; extra?: string[]; ms?: number } = {}
): string[] | null {
  // monkey: temporarily we call searchMids but its just() is ch23 — wrong chapter cutoffs.
  // Implement local A* using ch24 just instead.
  const a = splitItems(A);
  const b = splitItems(B);
  const goalKey = fp(joinItems(b));
  const maxExp = opts.maxExp ?? 2000;
  const W = 2;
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

  const heuristic = (state: string[], goal: string[]): number => {
    const gpos = new Map<string, number[]>();
    goal.forEach((g, i) => {
      const k = fp(g);
      if (!gpos.has(k)) gpos.set(k, []);
      gpos.get(k)!.push(i);
    });
    const used = new Map<string, number>();
    const seq: number[] = [];
    const unmatched: number[] = [];
    state.forEach((s) => {
      const k = fp(s);
      const u = used.get(k) ?? 0;
      const l = gpos.get(k);
      if (l && u < l.length) {
        seq.push(l[u]!);
        used.set(k, u + 1);
      } else unmatched.push(0);
    });
    let inv = 0;
    for (let i = 0; i < seq.length; i++) for (let j = i + 1; j < seq.length; j++) if (seq[i]! > seq[j]!) inv++;
    return unmatched.length + (goal.length - seq.length) + inv;
  };

  type N = { st: string[]; g: number; f: number; parent: N | null };
  const open: N[] = [{ st: a, g: 0, f: W * heuristic(a, b), parent: null }];
  const seen = new Set<string>();
  const memo = new Map<string, boolean>();
  const edgeOk = (x: string[], y: string[]) => {
    const k = fp(joinItems(x)) + '=>' + fp(joinItems(y));
    let r = memo.get(k);
    if (r === undefined) {
      r = !!just(thm, joinItems(x), joinItems(y));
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
    for (let i = 0; i + 1 < st.length; i++) {
      if (fp(st[i]!) === fp(st[i + 1]!)) continue;
      const s = st.slice();
      [s[i], s[i + 1]] = [s[i + 1]!, s[i]!];
      push(s);
    }
    for (let i = 0; i < st.length; i++) {
      if (delKeys.has(fp(st[i]!))) push([...st.slice(0, i), ...st.slice(i + 1)]);
    }
    const cur = cnt(st);
    for (const x of insCands) {
      const need = (cb.get(fp(x)) ?? 0) - (cur.get(fp(x)) ?? 0);
      if (need <= 0 && !(opts.extra ?? []).includes(x)) continue;
      for (let p = 0; p <= st.length; p++) push([...st.slice(0, p), x, ...st.slice(p)]);
    }
    for (let i = 0; i < st.length; i++) {
      if (!delKeys.has(fp(st[i]!))) continue;
      for (const x of insCands) {
        if (fp(x) === fp(st[i]!)) continue;
        if ((cur.get(fp(x)) ?? 0) >= (cb.get(fp(x)) ?? 0) && !(opts.extra ?? []).includes(x)) continue;
        push([...st.slice(0, i), x, ...st.slice(i + 1)]);
      }
    }
    // In Ps / On <-> On / In Pn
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

type Fail = { thm: number; part: string; step: number; L: string; R: string };

function collectFails(): Fail[] {
  const out: Fail[] = [];
  const table = JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8')) as Record<string, string[]>;
  const targets = new Set([23, 24, 25, 27, 28, 29, 31, 32, 35]);
  for (const k of Object.keys(table)) {
    const m = k.match(/^Theorems_of_Delete_Node_Function::(\d+)::/);
    if (!m) continue;
    const thm = parseInt(m[1]!, 10);
    if (!targets.has(thm)) continue;
    const steps = table[k]!;
    for (let i = 0; i < steps.length - 1; i++) {
      if (!just(thm, steps[i]!, steps[i + 1]!)) {
        out.push({ thm, part: k, step: i, L: steps[i]!, R: steps[i + 1]! });
      }
    }
  }
  return out;
}

const extrasByThm: Record<number, string[]> = {
  23: ['m \\nPs k', 'k \\nPs j', 'j \\nPu', 'j \\Pnm k', 'k \\Ps j', 'm \\nPs j'],
  31: ['j \\Ps k'],
  32: ['i \\Pu', 'i \\On', '\\In \\Ps i', '\\In \\Pn i'],
  35: ['m_0 \\Pu', 'n_0 \\Pu'],
};

const fails = collectFails();
console.log('total fails', fails.length);
const results: any[] = [];

for (const f of fails) {
  console.log(`\n=== ${f.thm} @${f.step} ===`);
  console.log('L', fingerprint(f.L));
  console.log('R', fingerprint(f.R));
  // quick adjacent-only probe for reorder
  const La = splitItems(f.L);
  const Ra = splitItems(f.R);
  if (fp(joinItems([...La].sort())) === fp(joinItems([...Ra].sort())) && La.length === Ra.length) {
    // try bubble path of adjacent swaps
    const path: string[] = [];
    let cur = [...La];
    const goal = Ra.map(fp);
    let ok = true;
    for (let guard = 0; guard < 40; guard++) {
      let moved = false;
      for (let i = 0; i + 1 < cur.length; i++) {
        // find item that should be later
        const wantPos = (() => {
          const used = new Array(goal.length).fill(false);
          // map current to goal positions greedily
          return cur.map((x) => {
            const kx = fp(x);
            for (let j = 0; j < goal.length; j++)
              if (!used[j] && goal[j] === kx) {
                used[j] = true;
                return j;
              }
            return -1;
          });
        })();
        if (wantPos[i]! > wantPos[i + 1]! && wantPos[i]! >= 0 && wantPos[i + 1]! >= 0) {
          const next = cur.slice();
          [next[i], next[i + 1]] = [next[i + 1]!, next[i]!];
          const j = just(f.thm, joinItems(cur), joinItems(next));
          if (j) {
            cur = next;
            path.push(joinItems(cur));
            moved = true;
            break;
          }
        }
      }
      if (fp(joinItems(cur)) === fp(joinItems(Ra))) break;
      if (!moved) {
        ok = false;
        break;
      }
    }
    if (ok && fp(joinItems(cur)) === fp(joinItems(Ra))) {
      console.log('BUBBLE mids', path.length - 1);
      for (const m of path.slice(0, -1)) console.log('  mid', fingerprint(m));
      results.push({ ...f, kind: 'bubble', mids: path.slice(0, -1).map(fingerprint) });
      continue;
    }
  }

  const mids = searchCh24(f.thm, f.L, f.R, {
    maxExp: 2500,
    ms: 20000,
    extra: extrasByThm[f.thm] ?? [],
  });
  if (mids) {
    console.log('SEARCH mids', mids.length);
    for (const m of mids) console.log('  mid', fingerprint(m));
    results.push({ ...f, kind: 'search', mids: mids.map(fingerprint) });
  } else {
    console.log('NO MID');
    results.push({ ...f, kind: 'none', mids: [] });
  }
}

fs.writeFileSync('engine/scripts/out/ch24-cluster-mids.json', JSON.stringify(results, null, 1));
console.log('\nWrote', results.length, 'results');
