/**
 * For thm55 then proofs 1..3: insert adjacent-swap mids for reorder-only fails;
 * print remaining hard fails for handcraft.
 */
import { just, hypFor, fingerprint, ensure, stepsFor, Hyp } from './ch27-lab.ts';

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

function bub(L: string, R: string, hyp: Hyp, max = 8000): string[] | null {
  const goal = fp(R);
  type N = { st: string[]; parent: N | null };
  const start = splitItems(L);
  const open: N[] = [{ st: start, parent: null }];
  const seen = new Set([fp(joinItems(start))]);
  let exp = 0;
  while (open.length && exp < max) {
    const n = open.shift()!;
    exp++;
    if (fp(joinItems(n.st)) === goal) {
      const path: string[] = [];
      for (let p: N | null = n; p; p = p.parent) path.unshift(joinItems(p.st));
      return path; // L..R
    }
    for (let i = 0; i + 1 < n.st.length; i++) {
      const s = n.st.slice();
      [s[i], s[i + 1]] = [s[i + 1]!, s[i]!];
      const k = fp(joinItems(s));
      if (seen.has(k)) continue;
      if (!just(THM, joinItems(n.st), joinItems(s), hyp)) continue;
      seen.add(k);
      open.push({ st: s, parent: n });
    }
  }
  return null;
}

function sameMulti(A: string, B: string) {
  const ca = new Map<string, number>();
  const cb = new Map<string, number>();
  splitItems(A).forEach((x) => ca.set(fp(x), (ca.get(fp(x)) ?? 0) + 1));
  splitItems(B).forEach((x) => cb.set(fp(x), (cb.get(fp(x)) ?? 0) + 1));
  if (ca.size !== cb.size) return false;
  for (const [k, n] of ca) if (cb.get(k) !== n) return false;
  return true;
}

for (const p of [1, 2, 3]) {
  const hyp = hypFor(THM, p);
  let steps = stepsFor(THM, 'then', p);
  console.log(`\n======== proof ${p} n=${steps.length} ========`);
  const out: string[] = [steps[0]!];
  let hard = 0;
  for (let i = 0; i < steps.length - 1; i++) {
    const L = out[out.length - 1]!;
    const R = steps[i + 1]!;
    if (fp(L) === fp(R)) continue;
    if (just(THM, L, R, hyp)) {
      out.push(R);
      continue;
    }
    if (sameMulti(L, R)) {
      const b = bub(L, R, hyp);
      if (b && b.length >= 2) {
        console.log(`  bub ${i}: +${b.length - 2} mids`);
        for (const m of b.slice(1)) out.push(m);
        continue;
      }
    }
    hard++;
    console.log(`  HARD ${i}->${i + 1} same=${sameMulti(L, R)}`);
    console.log('   L', fingerprint(L));
    console.log('   R', fingerprint(R));
    out.push(R); // keep going to catalog all hards
  }
  // verify out path
  let fails = 0;
  for (let i = 0; i < out.length - 1; i++) {
    if (!just(THM, out[i]!, out[i + 1]!, hyp)) fails++;
  }
  console.log(`proof ${p}: hard=${hard} rebuilt_fails=${fails} n=${out.length}`);
}
