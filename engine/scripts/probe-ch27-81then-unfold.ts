import { just, stepsFor, hypFor, fingerprint as fp, ensure, dumpFails } from './ch27-lab';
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
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');

const thm = 81;
const hyp = hypFor(thm, 0);
let steps = stepsFor(thm, 'then', 0).map(fp);

function clearFail(fi: number): boolean {
  const L = steps[fi]!,
    R = steps[fi + 1]!;
  if (just(thm, L, R, hyp)) return true;
  const path: string[] = [];
  let cur = L;
  const go = (next: string) => {
    const h = just(thm, cur, next, hyp);
    if (!h) return false;
    cur = fp(next);
    path.push(cur);
    return true;
  };

  // Prefer Pc-right until stuck at IsCpo
  for (let g = 0; g < 15; g++) {
    if (fp(cur) === fp(R)) break;
    const A = split(cur);
    const iPc = A.findIndex((x) => /\\Pc/.test(x) && !/nPc/.test(x));
    if (iPc < 0 || iPc + 1 >= A.length) break;
    const n = A.slice();
    [n[iPc], n[iPc + 1]] = [n[iPc + 1]!, n[iPc]!];
    if (!go(join(n))) break;
  }

  // If Pc immediately before IsCpo, unfold IsCpo
  {
    const A = split(cur);
    const iPc = A.findIndex((x) => /\\Pc/.test(x) && !/nPc/.test(x));
    const iIs = A.findIndex((x) => /^IsCpo\(/.test(x));
    if (iPc >= 0 && iIs === iPc + 1) {
      const m = A[iIs]!.match(/^IsCpo\(([^;]+);([^)]+)\)$/)!;
      const n = A.slice();
      n.splice(iIs, 1, `${m[1]} \\nPc ${m[2]}`, `${m[2]} \\Pu`);
      if (!go(join(n))) return false;
      // Pc right past nPc and r Pu
      for (let g = 0; g < 5; g++) {
        const B = split(cur);
        const ip = B.findIndex((x) => /\\Pc/.test(x) && !/nPc/.test(x));
        if (ip < 0 || ip + 1 >= B.length) break;
        // stop once Pc is after both unfolded tokens that belong to fold
        const n2 = B.slice();
        [n2[ip], n2[ip + 1]] = [n2[ip + 1]!, n2[ip]!];
        if (!go(join(n2))) break;
      }
      // fold nPc + r Pu back to IsCpo (left of Pc ideally)
      for (let g = 0; g < 20; g++) {
        const B = split(cur);
        const a = B.map(kk);
        const i1 = a.findIndex((x) => x === kk(`${m[1]} \\nPc ${m[2]}`));
        const i2 = a.findIndex((x) => x === kk(`${m[2]} \\Pu`));
        if (i1 < 0 || i2 < 0) break;
        if (Math.abs(i1 - i2) === 1) {
          const lo = Math.min(i1, i2);
          const n2 = B.slice();
          n2.splice(lo, 2, `IsCpo(${m[1]};${m[2]})`);
          if (!go(join(n2))) return false;
          break;
        }
        if (i1 < i2) {
          const n2 = B.slice();
          [n2[i1], n2[i1 + 1]] = [n2[i1 + 1]!, n2[i1]!];
          if (!go(join(n2))) return false;
        } else {
          const n2 = B.slice();
          [n2[i1 - 1], n2[i1]] = [n2[i1]!, n2[i1 - 1]!];
          if (!go(join(n2))) return false;
        }
      }
    }
  }

  // greedy finish
  for (let g = 0; g < 40 && fp(cur) !== fp(R); g++) {
    const A = split(cur);
    const B = split(R);
    const pos = new Map<string, number[]>();
    B.forEach((tok, i) => {
      const k = kk(tok);
      if (!pos.has(k)) pos.set(k, []);
      pos.get(k)!.push(i);
    });
    const used = new Map<string, number>();
    let swapped = false;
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
      if (!go(join(n))) continue;
      swapped = true;
      break;
    }
    if (!swapped) {
      if (just(thm, cur, R, hyp)) go(R);
      break;
    }
  }
  console.log('fail', fi, 'mids', path.length, 'atR', fp(cur) === fp(R));
  if (fp(cur) !== fp(R)) return false;
  steps.splice(fi + 1, 0, ...path.filter((p) => fp(p) !== fp(R)));
  return true;
}

clearFail(33);
// recompute fails
const fails: number[] = [];
for (let i = 0; i + 1 < steps.length; i++) {
  if (!just(thm, steps[i]!, steps[i + 1]!, hyp)) fails.push(i);
}
console.log('remaining fails', fails);
if (fails.length === 1 || fails.length === 2) {
  for (const f of [...fails].reverse()) clearFail(f);
}

// write
const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
const key = Object.keys(ind.proofs).find((k: string) =>
  k.startsWith('Recursive_Function_Rcpo::81::')
)!;
ind.proofs[key][0].then = steps;
fs.writeFileSync('public/induction-display.json', JSON.stringify(ind, null, 2));
console.log('final dump', dumpFails(thm, 'then', 0));
