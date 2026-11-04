import { just, fingerprint as fp, ensure, stepsFor } from './ch27-lab';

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
function hop(a: string, b: string) {
  return just(83, a, b) ?? null;
}

const STMT = fp(
  ',IsCpo(i_1;r_10),IsCpo(j_1;r_10),IsCpo(i_1;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,i_1 \\Ps i_2,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),'
);
const GOAL = fp(
  ',IsCpo(i_1;r_10),IsCpo(j_1;r_10),IsCpo(i_1;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,i_1 \\Ps i_2,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),r_1 \\Pne r_2,'
);

console.log('STMT -> GOAL soft?', hop(STMT, GOAL));
console.log(
  'add Pne alone',
  hop(fp(',Rcpo(i_1;r_10),'), fp(',Rcpo(i_1;r_10),r_1 \\Pne r_2,'))
);

// From 8 IsCpos
import fs from 'fs';
const { cur, steps } = JSON.parse(
  fs.readFileSync('engine/scripts/ch27-83-prefix.json', 'utf8')
) as { cur: string; steps: string[] };

const flat1 = fp(stepsFor(83, 'flat')[1]!);
console.log('cur multiset==flat1', fp(cur) !== flat1);
// try reorder cur to flat1 with unfolds
function greedyReorder(start: string, target: string, max = 500): string[] | null {
  if (fp(start) === fp(target)) return [];
  let cur = start;
  const path: string[] = [];
  let guard = 0;
  while (fp(cur) !== fp(target) && guard++ < max) {
    const A = split(cur);
    const B = split(target);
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
      const u0 = used.get(k0) ?? 0;
      const p0 = pos.get(k0)?.[u0];
      const p1 = pos.get(k1)?.[used.get(k1) ?? 0];
      used.set(k0, u0 + 1);
      if (p0 == null || p1 == null || p0 <= p1) continue;
      const n = A.slice();
      [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
      if (!hop(cur, join(n))) continue;
      cur = fp(join(n));
      path.push(cur);
      swapped = true;
      break;
    }
    if (!swapped) {
      // try unfold any IsCpo that blocks
      let unfolded = false;
      for (let i = 0; i + 1 < A.length; i++) {
        const k0 = kk(A[i]!),
          k1 = kk(A[i + 1]!);
        const u0 = used.get(k0) ?? 0;
        // recompute used properly
      }
      // simpler: unfold first IsCpo that shouldn't be next
      for (let i = 0; i < A.length; i++) {
        const m = A[i]!.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
        if (!m) continue;
        // only unfold if adjacent swap with next fails and target wants different order
        if (i + 1 >= A.length) continue;
        const n = A.slice();
        [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
        if (hop(cur, join(n))) continue; // can swap, not the issue
        const B2 = A.slice();
        B2.splice(i, 1, `${m[1]} \\nPc ${m[2]}`, `${m[2]} \\Pu`);
        if (hop(cur, join(B2))) {
          cur = fp(join(B2));
          path.push(cur);
          unfolded = true;
          break;
        }
      }
      if (unfolded) continue;
      if (hop(cur, target)) {
        path.push(fp(target));
        return path;
      }
      return null;
    }
  }
  return fp(cur) === fp(target) ? path : null;
}

const re = greedyReorder(cur, flat1);
console.log('reorder to flat1', re?.length ?? null);
if (re) {
  let c = cur;
  for (const s of re) {
    if (!hop(c, s) && fp(c) !== fp(s)) {
      console.log('bad hop in reorder');
      break;
    }
    c = s;
  }
  console.log('at flat1', fp(c) === flat1);
}

// Soft add Pne from cur
{
  const A = split(cur);
  A.push('r_1 \\Pne r_2');
  console.log('cur add Pne', hop(cur, join(A)));
}
{
  const A = split(STMT);
  A.push('r_1 \\Pne r_2');
  console.log('STMT add Pne', hop(STMT, join(A)));
}

// What's the theorem right side?
const flat = stepsFor(83, 'flat').map(fp);
console.log('last step', flat[flat.length - 1]);
console.log('GOAL==last?', GOAL === flat[flat.length - 1]);
