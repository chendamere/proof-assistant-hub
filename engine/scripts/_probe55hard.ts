/**
 * Hand-probe hard hops for thm 55: IsCpo insert/drop, In Ps↔Pn, stubborn reorders.
 */
import { just, stepsFor, hypFor, fingerprint, ensure, Hyp } from './ch27-lab.ts';
import { theorems } from '../../src/data/theorems';
import { axioms } from '../../src/data/axioms';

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
const fp = fingerprint;

function tryAdjBubble(L: string, R: string, hyp: Hyp): string[] | null {
  // BFS adjacent swaps only
  const goal = fp(R).replace(/\s+/g, '');
  type N = { st: string[]; parent: N | null };
  const start = splitItems(L);
  const open: N[] = [{ st: start, parent: null }];
  const seen = new Set([fp(joinItems(start)).replace(/\s+/g, '')]);
  let exp = 0;
  while (open.length && exp < 8000) {
    const n = open.shift()!;
    exp++;
    const key = fp(joinItems(n.st)).replace(/\s+/g, '');
    if (key === goal) {
      const path: string[] = [];
      for (let p: N | null = n; p && p.parent; p = p.parent) path.unshift(joinItems(p.st));
      return path; // includes R? no - only intermediates; wait includes all from after start to R
    }
    for (let i = 0; i + 1 < n.st.length; i++) {
      const s = n.st.slice();
      [s[i], s[i + 1]] = [s[i + 1]!, s[i]!];
      const k = fp(joinItems(s)).replace(/\s+/g, '');
      if (seen.has(k)) continue;
      if (!just(THM, joinItems(n.st), joinItems(s), hyp)) continue;
      seen.add(k);
      open.push({ st: s, parent: n });
    }
  }
  return null;
}

function tryOneAtom(L: string, R: string, hyp: Hyp, atoms: string[]): string[] | null {
  // Try insert/delete/rewrite one atom at various positions then bubble
  const A = splitItems(L);
  const B = splitItems(R);
  const candidates: string[] = [];
  // deletes
  for (let i = 0; i < A.length; i++) {
    candidates.push(joinItems([...A.slice(0, i), ...A.slice(i + 1)]));
  }
  // inserts
  for (const at of atoms) {
    for (let pos = 0; pos <= A.length; pos++) {
      const s = A.slice();
      s.splice(pos, 0, at);
      candidates.push(joinItems(s));
    }
  }
  // In Ps/Pn rewrite in place
  for (let i = 0; i < A.length; i++) {
    if (/^\\In \\Ps /.test(A[i]!)) {
      const s = A.slice();
      s[i] = A[i]!.replace('\\Ps', '\\Pn');
      candidates.push(joinItems(s));
    }
    if (/^\\In \\Pn /.test(A[i]!)) {
      const s = A.slice();
      s[i] = A[i]!.replace('\\Pn', '\\Ps');
      candidates.push(joinItems(s));
    }
  }
  // IsCpo duplicate insert near existing
  for (let i = 0; i < A.length; i++) {
    if (/^IsCpo\(/.test(A[i]!)) {
      for (const delta of [-1, 0, 1, 2]) {
        const pos = Math.max(0, Math.min(A.length, i + delta));
        const s = A.slice();
        s.splice(pos, 0, A[i]!);
        candidates.push(joinItems(s));
      }
    }
  }

  const uniq = [...new Set(candidates.map((c) => fp(c)))];
  for (const midFp of uniq) {
    // find original candidate
    const mid = candidates.find((c) => fp(c) === midFp)!;
    if (fp(mid) === fp(L) || fp(mid) === fp(R)) continue;
    if (!just(THM, L, mid, hyp)) continue;
    if (just(THM, mid, R, hyp)) return [mid];
    // try bubble mid -> R
    const bub = tryAdjBubble(mid, R, hyp);
    if (bub) {
      // bub path from mid's children... tryAdjBubble returns intermediates including R?
      // Fix: returns states visited ending at R inclusive of R as last? Looking at code - when key===goal, path unshifts joinItems(p.st) for p with parent, so includes R and all mids except start.
      return [mid, ...bub.slice(0, -1)]; // drop R from bub
    }
  }
  return null;
}

// Show relevant library rules
const ids = [
  'create-copy',
  'function-cpo-1-porrdm',
  'function-cpo-5-r1sr2por',
  'function-cpo-6-icmpor',
  'next-order-induction-32-nsiin',
  'next-order-induction-33-nsiin',
  'next-order-induction-34-nsiin',
  'next-order-induction-35-nsiin',
  'rules-of-node-connectivity-194-incjins',
  'rules-of-node-connectivity-196-iujui',
  'rules-of-node-connectivity-199-idmmnsj',
];
for (const id of ids) {
  const r = [...axioms, ...theorems].find((x) => x.id === id);
  if (!r) {
    console.log('MISSING', id);
    continue;
  }
  console.log('\nRULE', id);
  console.log(' L', r.leftSide);
  console.log(' R', r.rightSide);
}

type Fail = { proof: number; part: 'base' | 'then'; i: number; L: string; R: string };
const hard: Fail[] = [];
for (let p = 0; p < 4; p++) {
  for (const part of ['base', 'then'] as const) {
    const steps = stepsFor(THM, part, p);
    const hyp = part === 'then' ? hypFor(THM, p) : null;
    for (let i = 0; i < steps.length - 1; i++) {
      if (!just(THM, steps[i]!, steps[i + 1]!, hyp)) {
        hard.push({ proof: p, part, i, L: steps[i]!, R: steps[i + 1]! });
      }
    }
  }
}

// Only re-probe the ones that are NOT pure-reorder-found in previous run.
// Actually probe ALL remaining with enhanced strategies focusing on hard patterns.
console.log('\n\n=== HARD PROBES ===');
for (const f of hard) {
  const hyp = f.part === 'then' ? hypFor(THM, f.proof) : null;
  const A = splitItems(f.L);
  const B = splitItems(f.R);
  // skip if pure swap bubble works quickly
  const bub = tryAdjBubble(f.L, f.R, hyp);
  if (bub) {
    console.log(`OK bubble p${f.proof} ${f.part} ${f.i} n=${bub.length - 1}`);
    continue;
  }
  const atoms = [...new Set([...A, ...B])];
  // also common inserts
  const extras = ['IsCpo(i;r)', 'IsCpo(i;r_1)', 'i \\On', 'r \\On', 'r_1 \\On', 'Cpo(r)', 'Cpo(r_1)', '\\In \\Pn i', '\\In \\Ps i'];
  const path = tryOneAtom(f.L, f.R, hyp, [...atoms, ...extras]);
  if (path) {
    console.log(`OK oneAtom p${f.proof} ${f.part} ${f.i} n=${path.length}`);
    for (const m of path) console.log('  MID', fp(m));
  } else {
    console.log(`FAIL p${f.proof} ${f.part} ${f.i}`);
    console.log('  L', fp(f.L));
    console.log('  R', fp(f.R));
  }
}
