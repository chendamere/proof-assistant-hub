/**
 * Mid-path search for Function_Cpo theorem 38.
 * Justifications: derived Bb/reorder, or a pinned library rule. Never soft ebn.
 */
import fs from 'fs';
import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { ensure, indexFor } from './ch26-lab';
import { checkInferenceRules } from '../src/inferenceRules';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const PIN = [
  'function-cpo-2-porrnu',
  'function-cpo-5-r1sr2por',
  'function-cpo-20-msnpor',
  'function-cpo-21-mnsnpor',
  'function-cpo-22-mcrpor',
  'function-cpo-23-mncrpor',
  'function-cpo-24-mcnpor',
  'function-cpo-25-mncnpor',
  'rules-of-node-connectivity-194-incjins',
  'rules-of-node-connectivity-196-iujui',
  'rules-of-node-connectivity-197-iujui',
  'rules-of-node-connectivity-104-icjicj',
  'rules-of-node-connectivity-105-incjinc',
  'rules-of-node-connectivity-13-icjjci',
  'rules-of-node-connectivity-14-incjjnc',
  'theorems-of-operators-and-relationships-5-jujcj0',
  'theorems-of-operators-and-relationships-6-jnujcj0',
  'rules-of-node-connectivity-108-icjjncm',
  'rules-of-node-connectivity-122-icjini',
  'rules-of-node-connectivity-127-incjin',
  'theorems-of-node-null-comparison-56-iuiui',
  'theorems-of-node-null-comparison-57-inuinui',
  'theorems-of-node-null-comparison-62-iujui',
  'next-order-induction-35-nsiin',
  'next-order-induction-6-nsijn',
  'rules-of-number-equal-relationship-72-inejmn',
  'create-next-prev',
  'swap-next-next',
  'swap-next-prev',
  'theorems-of-identical-node-comparison-75-isjisj',
];

const byId = new Map([...axioms, ...definitions, ...theorems].map((r) => [r.id, r]));
const rules = PIN.map((id) => {
  const r = byId.get(id);
  if (!r) throw new Error('missing ' + id);
  return r;
});
const index = indexFor(38);
const fp = (s: string) => ensure(s).replace(/\s+/g, '');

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
      const t = s.slice(start, i).trim();
      if (t) items.push(t);
      start = i + 1;
    }
  }
  const tail = s.slice(start).trim();
  if (tail) items.push(tail);
  return items;
}
const join = (xs: string[]) => ',' + xs.join(',') + ',';
const kk = (s: string) => s.replace(/\s+/g, '');

function ok(a: string, b: string, hyp: { leftSide: string; rightSide: string } | null): string | null {
  if (fp(a) === fp(b)) return 'identity';
  if (matchesDerivedBbTransition(a, b)) return 'derived';
  if (hyp) {
    const r = checkInferenceRules(a, b, hyp.leftSide, hyp.rightSide, { dagCache: index.dagCache });
    if (r.match && (r.matchPosition?.instantiatedPatternLeft ?? 'x').trim()) return 'hyp';
  }
  for (const rule of rules) {
    const r = checkInferenceRules(a, b, rule.leftSide, rule.rightSide, { dagCache: index.dagCache });
    if (r.match && (r.matchPosition?.instantiatedPatternLeft ?? rule.leftSide).trim()) return rule.id;
  }
  return null;
}

function align(A: string[], B: string[]): number[] {
  const used = new Array(B.length).fill(false);
  return A.map((x) => {
    const j = B.findIndex((y, t) => !used[t] && kk(y) === kk(x));
    if (j < 0) return 9999;
    used[j] = true;
    return j;
  });
}
function invCount(pos: number[]) {
  let n = 0;
  for (let i = 0; i < pos.length; i++)
    for (let j = i + 1; j < pos.length; j++) if (pos[i]! > pos[j]! && pos[i]! < 9000 && pos[j]! < 9000) n++;
  return n;
}
function swapAt(xs: string[], i: number) {
  const n = xs.slice();
  const t = n[i]!;
  n[i] = n[i + 1]!;
  n[i + 1] = t;
  return n;
}
function bag(xs: string[]) {
  const m = new Map<string, number>();
  for (const x of xs) m.set(kk(x), (m.get(kk(x)) ?? 0) + 1);
  return m;
}
function dist(a: string, b: string) {
  const A = splitTop(a);
  const B = splitTop(b);
  const ba = bag(A);
  const bb = bag(B);
  let d = 0;
  for (const k of new Set([...ba.keys(), ...bb.keys()])) d += Math.abs((ba.get(k) ?? 0) - (bb.get(k) ?? 0));
  if (d === 0 && A.length === B.length) d += invCount(align(A, B)) * 0.01;
  return d;
}

function moves(cur: string, goal: string, hyp: { leftSide: string; rightSide: string } | null): string[] {
  const A = splitTop(cur);
  const B = splitTop(goal);
  const out: string[] = [];
  const seen = new Set<string>();
  const add = (xs: string[]) => {
    const e = join(xs);
    if (seen.has(fp(e)) || fp(e) === fp(cur)) return;
    seen.add(fp(e));
    out.push(e);
  };
  const pos = align(A, B);
  // Adjacent inversions.
  for (let i = 0; i < A.length - 1; i++) {
    if (pos[i]! > pos[i + 1]! && pos[i]! < 9000) add(swapAt(A, i));
  }
  // Batch of derived-only bubble, offered as one candidate.
  let bub = A.slice();
  for (let g = 0; g < 60; g++) {
    const p = align(bub, B);
    let found = -1;
    for (let i = 0; i < bub.length - 1; i++) {
      if (p[i]! <= p[i + 1]! || p[i]! > 9000) continue;
      const nxt = swapAt(bub, i);
      if (matchesDerivedBbTransition(join(bub), join(nxt))) {
        found = i;
        break;
      }
    }
    if (found < 0) break;
    bub = swapAt(bub, found);
  }
  if (kk(join(bub)) !== kk(join(A)) && matchesDerivedBbTransition(join(A), join(bub))) add(bub);

  const ba = bag(A);
  const bb = bag(B);
  const extra: string[] = [];
  const miss: string[] = [];
  for (const x of A) if ((ba.get(kk(x)) ?? 0) > (bb.get(kk(x)) ?? 0)) extra.push(x);
  for (const x of B) if ((bb.get(kk(x)) ?? 0) > (ba.get(kk(x)) ?? 0)) miss.push(x);
  const uniq = (xs: string[]) => {
    const s = new Set<string>();
    return xs.filter((x) => (s.has(kk(x)) ? false : (s.add(kk(x)), true)));
  };
  for (const x of uniq(extra)) {
    const i = A.findIndex((t) => kk(t) === kk(x));
    add([...A.slice(0, i), ...A.slice(i + 1)]);
  }
  for (const x of uniq(miss)) {
    let anchor = -1;
    const j = B.findIndex((t) => kk(t) === kk(x));
    for (let t = j - 1; t >= 0; t--) {
      const hit = A.findIndex((z) => kk(z) === kk(B[t]!));
      if (hit >= 0) {
        anchor = hit;
        break;
      }
    }
    const n = A.slice();
    n.splice(anchor + 1, 0, x);
    add(n);
  }
  for (const a of uniq(extra).slice(0, 4)) {
    for (const b of uniq(miss).slice(0, 4)) {
      const i = A.findIndex((t) => kk(t) === kk(a));
      const n = A.slice();
      n[i] = b;
      add(n);
    }
  }
  // Duplicate an atom the goal has more of.
  for (const x of uniq(miss)) {
    const i = A.findIndex((t) => kk(t) === kk(x));
    if (i >= 0) {
      const n = A.slice();
      n.splice(i + 1, 0, A[i]!);
      add(n);
    }
  }
  // create-next-prev: insert v On, v Op together.
  const on = /^([A-Za-z][A-Za-z0-9_]*) \\On$/;
  for (const x of B) {
    const m = x.match(on);
    if (!m) continue;
    const v = m[1]!;
    const has = (xs: string[], op: string) => xs.some((t) => kk(t) === kk(`${v} ${op}`));
    if (has(A, '\\On') || !has(B, '\\On') || has(A, '\\Op') || !has(B, '\\Op')) continue;
    const n = A.slice();
    const j = B.findIndex((t) => kk(t) === kk(`${v} \\On`));
    let anchor = 0;
    for (let t = j - 1; t >= 0; t--) {
      const hit = A.findIndex((z) => kk(z) === kk(B[t]!));
      if (hit >= 0) {
        anchor = hit + 1;
        break;
      }
    }
    n.splice(anchor, 0, `${v} \\On`, `${v} \\Op`);
    add(n);
  }
  // Copy-null transfer: j Pu, j Oc k  ↔  j Oc k, k Pu   (and the nPu twin).
  const oc = /^([A-Za-z][A-Za-z0-9_]*) \\Oc ([A-Za-z][A-Za-z0-9_]*)$/;
  const pu = /^([A-Za-z][A-Za-z0-9_]*) \\(n?Pu)$/;
  for (let i = 0; i < A.length - 1; i++) {
    const leftPu = A[i]!.match(pu);
    const rightOc = A[i + 1]!.match(oc);
    if (leftPu && rightOc && leftPu[1] === rightOc[1]) {
      const n = A.slice();
      n.splice(i, 2, A[i + 1]!, `${rightOc[2]} \\${leftPu[2]}`);
      add(n);
    }
    const leftOc = A[i]!.match(oc);
    const rightPu = A[i + 1]!.match(pu);
    if (leftOc && rightPu && rightPu[1] === leftOc[2]) {
      const n = A.slice();
      n.splice(i, 2, `${leftOc[1]} \\${rightPu[2]}`, A[i]!);
      add(n);
    }
  }
  // Drop an adjacent On, Op pair the goal no longer has.
  for (let i = 0; i < A.length - 1; i++) {
    const m = A[i]!.match(/^([A-Za-z][A-Za-z0-9_]*) \\On$/);
    if (!m) continue;
    if (kk(A[i + 1]!) !== kk(`${m[1]} \\Op`)) continue;
    if (B.some((t) => kk(t) === kk(A[i]!)) && B.some((t) => kk(t) === kk(A[i + 1]!))) continue;
    add([...A.slice(0, i), ...A.slice(i + 2)]);
  }
  // Slide \In \Ps v up to just before v \On, so nsiin can fire.
  for (let i = 0; i < A.length; i++) {
    const m = A[i]!.match(/^\\In \\Ps ([A-Za-z][A-Za-z0-9_]*)$/);
    if (!m) continue;
    const j = A.findIndex((t, k) => k > i + 1 && kk(t) === kk(`${m[1]} \\On`));
    if (j < 0) continue;
    const n = A.slice();
    const atom = n.splice(i, 1)[0]!;
    n.splice(j - 1, 0, atom);
    add(n);
  }
  for (let i = 0; i < A.length - 1; i++) {
    const m = A[i]!.match(/^\\In \\Ps ([A-Za-z][A-Za-z0-9_]*)$/);
    if (m && kk(A[i + 1]!) === kk(`${m[1]} \\On`)) {
      const n = A.slice();
      n.splice(i, 2, `${m[1]} \\On`, `\\In \\Pn ${m[1]}`);
      add(n);
    }
    const n2 = A[i]!.match(/^([A-Za-z][A-Za-z0-9_]*) \\On$/);
    if (n2 && kk(A[i + 1]!) === kk(`\\In \\Pn ${n2[1]}`)) {
      const n = A.slice();
      n.splice(i, 2, `\\In \\Ps ${n2[1]}`, `${n2[1]} \\On`);
      add(n);
    }
  }
  // Duplex the second of an adjacent Pu pair when the goal wants a Pe between them.
  for (let i = 0; i < A.length - 1; i++) {
    const a = A[i]!.match(/^([A-Za-z][A-Za-z0-9_]*) \\Pu$/);
    const b = A[i + 1]!.match(/^([A-Za-z][A-Za-z0-9_]*) \\Pu$/);
    if (!a || !b) continue;
    if (!B.some((t) => kk(t) === kk(`${a[1]} \\Pe ${b[1]}`))) continue;
    const n = A.slice();
    n.splice(i + 2, 0, A[i + 1]!);
    add(n);
  }
  return out;
}

function solve(
  L: string,
  R: string,
  hyp: { leftSide: string; rightSide: string } | null
): { path: string[]; why: string[] } | null {
  if (fp(L) === fp(R)) return { path: [L], why: [] };
  const direct = ok(L, R, hyp);
  if (direct) return { path: [L, R], why: [direct] };
  let cur = L;
  const path = [L];
  const why: string[] = [];
  const seen = new Set([fp(L)]);
  for (let step = 0; step < 24; step++) {
    const curD = dist(cur, R);
    let best: { e: string; w: string; d: number } | null = null;
    for (const e of moves(cur, R, hyp)) {
      if (seen.has(fp(e))) continue;
      const d = dist(e, R);
      if (d > curD + 0.5 && fp(e) !== fp(R)) continue;
      const w = ok(cur, e, hyp);
      if (!w) continue;
      if (!best || d < best.d) best = { e, w, d };
      if (fp(e) === fp(R) || d < curD - 0.5) break;
    }
    if (!best) {
      let looked = 0;
      for (const e of moves(cur, R, hyp)) {
        if (seen.has(fp(e)) || looked++ > 20) break;
        const w = ok(cur, e, hyp);
        if (!w) continue;
        const d = dist(e, R);
        if (d > curD + 2) continue;
        for (const e2 of moves(e, R, hyp).slice(0, 12)) {
          const w2 = ok(e, e2, hyp);
          if (w2 && dist(e2, R) < curD - 0.05) {
            best = { e, w, d };
            break;
          }
        }
        if (best) break;
      }
    }
    if (!best) return null;
    seen.add(fp(best.e));
    path.push(best.e);
    why.push(best.w);
    if (fp(best.e) === fp(R)) return { path, why };
    const fin = ok(best.e, R, hyp);
    if (fin) return { path: [...path, R], why: [...why, fin] };
    cur = best.e;
  }
  return null;
}

const data = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8')) as {
  proofs: Record<string, { base: string[]; then: string[]; hypothesis: { left: string; right: string } | null }[]>;
};
const key = Object.keys(data.proofs).find((k) => k.startsWith('Function_Cpo::38::'))!;
const proof = data.proofs[key]![0]!;
const hyp = proof.hypothesis ? { leftSide: proof.hypothesis.left, rightSide: proof.hypothesis.right } : null;
const known: Record<string, number[]> = {
  base: [],
  then: [4, 8, 24, 29, 30, 41, 53, 54, 55],
};
const saved: Record<string, { index: number; mids: string[] }[]> = { base: [], then: [] };
for (const part of ['base', 'then'] as const) {
  const steps = part === 'base' ? proof.base : proof.then;
  const h = part === 'then' ? hyp : null;
  console.log(`\n=== ${part} ===`);
  for (const i of known[part]!) {
    const t0 = performance.now();
    const got = solve(steps[i]!, steps[i + 1]!, h);
    const ms = (performance.now() - t0).toFixed(0);
    if (!got) {
      console.log(`UNSOLVED ${part} ${i} ${ms}ms`);
      continue;
    }
    const mids = got.path.slice(1, -1);
    console.log(`OK ${part} ${i} mids=${mids.length} ${ms}ms ${got.why.join(',')}`);
    if (mids.length) saved[part]!.push({ index: i, mids });
  }
}
fs.writeFileSync('out/ch26-38-mids.json', JSON.stringify(saved, null, 2));
console.log('wrote out/ch26-38-mids.json');
