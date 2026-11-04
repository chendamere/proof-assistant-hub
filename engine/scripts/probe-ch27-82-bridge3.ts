/**
 * Finish 115→125 after dup133+greedy: diagnose adjacent swaps / unfold.
 */
import { just, hypFor, fingerprint as fp, ensure } from './ch27-lab';
import fs from 'fs';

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

const thm = 82;
const hyp = hypFor(thm, 0);
const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
const key = Object.keys(ind.proofs).find((k: string) => k.startsWith('Recursive_Function_Rcpo::82::'))!;
const s = ind.proofs[key][0].then.map(fp);
const L = s[115],
  R = s[125];

let cur = L;
function go(next: string, label: string) {
  const h = just(thm, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  return true;
}

// dup + greedy (same as bridge2)
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('r_1 \\Pne r_2'));
  const n = A.slice();
  n.splice(i + 1, 0, 'r_1 \\Pne r_2');
  go(join(n), 'dup133');
}
let guard = 0;
while (guard++ < 500 && fp(cur) !== fp(R)) {
  const A = split(cur);
  const B = split(R);
  const pos = new Map<string, number[]>();
  B.forEach((g, i) => {
    const k = kk(g);
    if (!pos.has(k)) pos.set(k, []);
    pos.get(k)!.push(i);
  });
  const used = new Map<string, number>();
  let swapped = false;
  for (let i = 0; i + 1 < A.length; i++) {
    const k0 = kk(A[i]!),
      k1 = kk(A[i + 1]!);
    const u0 = used.get(k0) || 0;
    const p0 = pos.get(k0)?.[u0];
    const p1 = pos.get(k1)?.[used.get(k1) || 0];
    used.set(k0, u0 + 1);
    if (p0 == null || p1 == null || p0 <= p1) continue;
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    if (!just(thm, cur, join(n), hyp)) continue;
    go(join(n), `g${i}`);
    swapped = true;
    break;
  }
  if (!swapped) break;
}
console.log('STUCK');
console.log('cur', split(cur).map(kk).join(' | '));
console.log('R  ', split(R).map(kk).join(' | '));

const A = split(cur);
const idx = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
console.log('IsCpo(i_1) at', idx, 'L=', A[idx - 1], 'L2=', A[idx - 2]);

// Test every adjacent swap around IsCpo
for (let i = Math.max(0, idx - 3); i < Math.min(A.length - 1, idx + 2); i++) {
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  const h = just(thm, cur, join(n), hyp);
  console.log(`swap ${i}<->${i + 1} (${kk(A[i]!)})<(>${kk(A[i + 1]!)})`, h ?? 'FAIL');
}

// Unfold IsCpo(i_1): IsCpo → Cpo, rOn, IsCpo? or IsCpo → IsCpo parts
// Try rcpo-8 reverse style: insert Cpo,rOn next to IsCpo then hop
{
  const n = A.slice();
  // IsCpo → Cpo(r), r On, IsCpo  (unfold via function-cpo?)
  n.splice(idx, 1, `Cpo(r_10)`, `r_10 \\On`, A[idx]!);
  console.log('unfold insert', just(thm, cur, join(n), hyp) ?? 'FAIL');
}
{
  // IsCpo alone → via soft? Try replace IsCpo with Cpo,rOn only (drop?)
  const n = A.slice();
  n.splice(idx, 1, `Cpo(r_10)`, `r_10 \\On`);
  console.log('IsCpo→Cpo,rOn', just(thm, cur, join(n), hyp) ?? 'FAIL');
}

// Move blockers right past IsCpo instead
{
  // r_1 Pc r_10 | IsCpo → IsCpo | r_1 Pc r_10
  const n = A.slice();
  const j = n.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (j >= 0 && kk(n[j + 1]!) === kk('IsCpo(i_1;r_10)')) {
    [n[j], n[j + 1]] = [n[j + 1]!, n[j]!];
    console.log('Pc past Is', just(thm, cur, join(n), hyp) ?? 'FAIL');
  }
}

// Try: first move r_1 Pc r_10 right past IsCpo by going the other way - bubble Pc right through everything after?
// Or move Pne and Pc right of the block that should stay left of IsCpo

// Target relative: IsCpo should be before r_1 Pne and r_1 Pc
// Also need r_10 nPc r_20 | i_1 nPc r_20 immediately after IsCpo
// Currently after IsCpo: r_10 nPc r_20 | i_1 nPc r_20 | r_2 Pc r_20 — good order for those
// So just need IsCpo left of the two r_1 formulas

// Try null BOTH Rcpos
for (const rc of ['Rcpo(i_1;r_10)', 'Rcpo(i_2;r_20)']) {
  const n = A.slice();
  const j = n.findIndex((x) => kk(x) === kk(rc));
  if (j < 0) continue;
  n[j] = '\\sim';
  console.log('null', rc, just(thm, cur, join(n), hyp) ?? 'FAIL');
}

// Try swap IsCpo past Rcpo first (pattern 4) — they're not adjacent
// Bubble IsCpo right to Rcpo? That would go wrong direction.

// Try dropping i_2 nPu via pattern 6 / f-cpo-37 after parking IsCpo next to it
{
  // IsCpo(i_2) is already left of i_2 nPu... wait IsCpo(i_2) then nPc then Pne then nPu
  // Park IsCpo(i_1) next to a Pu?
  // We don't have r_10 Pu currently
  console.log('has Pu?', A.filter((x) => /Pu/.test(x)).map(kk));
}

// Try unfold via known rules by searching what transitions work from cur involving IsCpo position change
// Scan: move IsCpo to target position in one jump?
{
  const want = A.slice();
  // Remove IsCpo from idx, insert after i_2 nPu (index of nPu)
  const npu = want.findIndex((x) => kk(x) === kk('i_2 \\nPu'));
  const is = want.splice(idx, 1)[0]!;
  want.splice(npu + 1, 0, is);
  // Also need to reorder r_1 formulas after i_1 nPc — do full target order for left part
  console.log('direct relocate', just(thm, cur, join(want), hyp) ?? 'FAIL');
  console.log('relocated', want.map(kk).join(' | '));
}

// Build exact R from cur by only reordering — checkPath via successive adjacent
{
  const target = split(R);
  // BFS short for reorder with just()
  type St = { expr: string; d: number };
  const q: St[] = [{ expr: cur, d: 0 }];
  const seen = new Set([fp(cur)]);
  let found = false;
  let explored = 0;
  while (q.length && explored < 5000) {
    const { expr, d } = q.shift()!;
    explored++;
    if (fp(expr) === fp(R)) {
      console.log('BFS found depth', d, 'explored', explored);
      found = true;
      break;
    }
    if (d >= 8) continue;
    const parts = split(expr);
    for (let i = 0; i + 1 < parts.length; i++) {
      const n = parts.slice();
      [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
      const next = join(n);
      const f = fp(next);
      if (seen.has(f)) continue;
      if (!just(thm, expr, next, hyp)) continue;
      seen.add(f);
      q.push({ expr: next, d: d + 1 });
    }
    // also try rcpo-8 hops
    for (let i = 0; i + 2 < parts.length; i++) {
      const m = parts[i]!.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
      if (
        m &&
        kk(parts[i + 1]!) === kk(`Cpo(${m[2]})`) &&
        kk(parts[i + 2]!) === kk(`${m[2]} \\On`)
      ) {
        const n = parts.slice();
        n.splice(i, 3, parts[i + 1]!, parts[i + 2]!, parts[i]!);
        const next = join(n);
        const f = fp(next);
        if (seen.has(f)) continue;
        if (!just(thm, expr, next, hyp)) continue;
        seen.add(f);
        q.push({ expr: next, d: d + 1 });
      }
    }
  }
  if (!found) console.log('BFS no path depth<=8 explored', explored, 'seen', seen.size);
}
