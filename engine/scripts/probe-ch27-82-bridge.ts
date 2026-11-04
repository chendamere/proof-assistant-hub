/**
 * Bridge around Pu sandwich; fix fail 111 leftward IsCpo move.
 */
import { just, hypFor, fingerprint as fp, ensure, checkPath } from './ch27-lab';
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
const steps = ind.proofs[key][0].then.map(fp);

const L111 = steps[111],
  R111 = steps[112];
const L115 = steps[115],
  R124 = steps[125]; // after drop

function greedy(L: string, R: string, max = 300): string[] | null {
  let cur = L;
  const path: string[] = [];
  let guard = 0;
  while (fp(cur) !== fp(R) && guard++ < max) {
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
    // rcpo-8 both directions
    for (let i = 0; i + 2 < A.length; i++) {
      // IsCpo, Cpo, rOn -> Cpo, rOn, IsCpo
      const m = A[i]!.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
      if (m && (kk(A[i + 1]!) === kk(`Cpo(${m[2]})`) || kk(A[i + 1]!) === kk(`Cpo( ${m[2]})`)) && kk(A[i + 2]!) === kk(`${m[2]} \\On`)) {
        const u = used.get(kk(A[i]!)) ?? 0;
        const want = pos.get(kk(A[i]!))?.[u];
        if (want != null && want > i) {
          const n = A.slice();
          n.splice(i, 3, A[i + 1]!, A[i + 2]!, A[i]!);
          if (just(thm, cur, join(n), hyp)) {
            cur = fp(join(n));
            path.push(cur);
            swapped = true;
            break;
          }
        }
      }
      // Cpo, rOn, IsCpo -> IsCpo, Cpo, rOn (reverse)
      const m2 = A[i + 2]?.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
      if (m2 && (kk(A[i]!) === kk(`Cpo(${m2[2]})`) || kk(A[i]!) === kk(`Cpo( ${m2[2]})`)) && kk(A[i + 1]!) === kk(`${m2[2]} \\On`)) {
        const u = used.get(kk(A[i + 2]!)) ?? 0;
        const want = pos.get(kk(A[i + 2]!))?.[u];
        if (want != null && want < i + 2) {
          const n = A.slice();
          n.splice(i, 3, A[i + 2]!, A[i]!, A[i + 1]!);
          if (just(thm, cur, join(n), hyp)) {
            cur = fp(join(n));
            path.push(cur);
            swapped = true;
            break;
          }
        }
      }
    }
    if (swapped) continue;
    for (let i = 0; i + 1 < A.length; i++) {
      const k0 = kk(A[i]!),
        k1 = kk(A[i + 1]!);
      const u0 = used.get(k0) ?? 0;
      const p0 = pos.get(k0)?.[u0];
      const p1 = pos.get(k1)?.[used.get(k1) ?? 0];
      used.set(k0, u0 + 1);
      if (p0 == null || p1 == null || p0 <= p1) continue;
      const n = A.slice();
      [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
      if (!just(thm, cur, join(n), hyp)) continue;
      cur = fp(join(n));
      path.push(cur);
      swapped = true;
      break;
    }
    if (!swapped) return null;
  }
  return fp(cur) === fp(R) ? path : null;
}

function rcpoNullGreedy(L: string, R: string): string[] | null {
  const A = split(L);
  for (const rc of A.filter((x) => /^Rcpo/.test(x))) {
    const path: string[] = [];
    let cur = L;
    const n0 = A.slice();
    n0[n0.findIndex((x) => kk(x) === kk(rc))] = '\\sim';
    if (!just(thm, cur, join(n0), hyp)) continue;
    cur = fp(join(n0));
    path.push(cur);
    const Rt = join(split(R).map((x) => (kk(x) === kk(rc) ? '\\sim' : x)));
    const mid = greedy(cur, Rt, 400);
    if (!mid) continue;
    path.push(...mid);
    cur = fp(Rt);
    const n1 = split(cur);
    n1[n1.findIndex((x) => kk(x) === kk('\\sim'))] = rc;
    if (!just(thm, cur, join(n1), hyp)) continue;
    path.push(fp(join(n1)));
    cur = fp(join(n1));
    if (fp(cur) !== fp(R)) {
      const m2 = greedy(cur, R, 100);
      if (!m2) continue;
      path.push(...m2);
    }
    return path;
  }
  return null;
}

console.log('greedy 111', greedy(L111, R111)?.length ?? null);
console.log('null 111', rcpoNullGreedy(L111, R111)?.length ?? null);

// Unfold IsCpo(i_1) and move left
{
  let cur = L111;
  const path = [cur];
  const go = (n: string, lab: string) => {
    const h = just(thm, cur, n, hyp);
    console.log(lab, h ?? 'FAIL');
    if (!h) return false;
    cur = fp(n);
    path.push(cur);
    return true;
  };
  {
    const A = split(cur);
    const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    const n = A.slice();
    n.splice(i, 1, 'i_1 \\nPc r_10', 'r_10 \\Pu');
    go(join(n), 'unfold');
  }
  // bubble nPc+Pu left toward target (before r_10 nPc / after r_1 Pne)
  const targetAfter = kk('r_1 \\Pne r_2'); // IsCpo should end after this in R
  let guard = 0;
  while (guard++ < 40) {
    const A = split(cur);
    const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
    const iNpc = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_10'));
    // want both just after r_1 Pne r_2
    const iT = A.findIndex((x) => kk(x) === targetAfter);
    if (iPu === iT + 2 || iNpc === iT + 1) break;
    // move left
    if (iNpc > 0 && iNpc > iT + 1) {
      const n = A.slice();
      [n[iNpc - 1], n[iNpc]] = [n[iNpc]!, n[iNpc - 1]!];
      if (!go(join(n), `nPcL ${kk(A[iNpc - 1]!)}`)) break;
      continue;
    }
    if (iPu > 0 && iPu > iT + 2) {
      const n = A.slice();
      [n[iPu - 1], n[iPu]] = [n[iPu]!, n[iPu - 1]!];
      if (!go(join(n), `PuL ${kk(A[iPu - 1]!)}`)) break;
      continue;
    }
    break;
  }
  console.log('after bubble', split(cur).map(kk).join(' | '));
}

console.log('\nbridge 115->125 greedy', greedy(L115, R124)?.length ?? null);
console.log('bridge null', rcpoNullGreedy(L115, R124)?.length ?? null);

// Compare multisets 115 vs 125
{
  const ca = new Map<string, number>(),
    cb = new Map<string, number>();
  for (const x of split(L115)) ca.set(kk(x), (ca.get(kk(x)) ?? 0) + 1);
  for (const x of split(R124)) cb.set(kk(x), (cb.get(kk(x)) ?? 0) + 1);
  const drop: string[] = [],
    add: string[] = [];
  for (const [k, n] of ca) for (let i = 0; i < n - (cb.get(k) ?? 0); i++) drop.push(k);
  for (const [k, n] of cb) for (let i = 0; i < n - (ca.get(k) ?? 0); i++) add.push(k);
  console.log('115 vs 125 diff', { drop, add });
  console.log('L115', split(L115).map(kk).join(' | '));
  console.log('R124', split(R124).map(kk).join(' | '));
}
