/**
 * Bounded BFS for 81 thenp1 fail 49->50.
 * Neighbors: adjacent legal swaps + unfold/fold IsCpo(i;r) + unfold/fold IsCpo(r_1;r)
 * + rcpo25 fold/expand for Rcpo(i;r).
 */
import { just, stepsFor, hypFor, fingerprint as fp, ensure } from './ch27-lab';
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
const hyp = hypFor(thm, 1);
const steps = stepsFor(thm, 'then', 1).map(fp);
const start = steps[49]!;
const goal = fp(steps[50]!);

function neighbors(cur: string): string[] {
  const out: string[] = [];
  const A = split(cur);
  // adjacent swaps
  for (let i = 0; i + 1 < A.length; i++) {
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const nxt = join(n);
    if (just(thm, cur, nxt, hyp)) out.push(fp(nxt));
  }
  // unfold each IsCpo
  for (let i = 0; i < A.length; i++) {
    const m = A[i]!.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
    if (!m) continue;
    const n = A.slice();
    n.splice(i, 1, `${m[1]} \\nPc ${m[2]}`, `${m[2]} \\Pu`);
    const nxt = join(n);
    if (just(thm, cur, nxt, hyp)) out.push(fp(nxt));
  }
  // fold nPc|Pu or Pu|nPc for matching pairs
  for (let i = 0; i + 1 < A.length; i++) {
    for (const [a, b] of [
      [A[i], A[i + 1]],
      [A[i + 1], A[i]],
    ] as const) {
      const m1 = a!.match(/^(.+) \\nPc (.+)$/);
      const m2 = b!.match(/^(.+) \\Pu$/);
      if (!m1 || !m2 || m1[2] !== m2[1]) continue;
      const n = A.slice();
      n.splice(i, 2, `IsCpo(${m1[1]};${m1[2]})`);
      const nxt = join(n);
      if (just(thm, cur, nxt, hyp)) out.push(fp(nxt));
    }
  }
  // rcpo25 fold: nPu, Cpo, r On, i On, Rcpo(i;r)
  {
    const a = A.map(kk);
    const iN = a.indexOf(kk('i \\nPu'));
    if (
      iN >= 0 &&
      a[iN + 1] === kk('Cpo(r)') &&
      a[iN + 2] === kk('r \\On') &&
      a[iN + 3] === kk('i \\On') &&
      a[iN + 4] === kk('Rcpo(i;r)')
    ) {
      const n = A.slice();
      n.splice(iN + 1, 4, 'Rcpo(i;r)');
      const nxt = join(n);
      if (just(thm, cur, nxt, hyp)) out.push(fp(nxt));
    }
  }
  // rcpo25 expand
  {
    const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
    const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r)'));
    if (iN >= 0 && iRc === iN + 1 && !A.some((x) => kk(x) === kk('Cpo(r)'))) {
      const n = A.slice();
      n.splice(iRc, 1, 'Cpo(r)', 'r \\On', 'i \\On', 'Rcpo(i;r)');
      const nxt = join(n);
      if (just(thm, cur, nxt, hyp)) out.push(fp(nxt));
    }
  }
  return [...new Set(out)];
}

const prev = new Map<string, string | null>();
prev.set(fp(start), null);
const q: string[] = [fp(start)];
let qi = 0;
const t0 = Date.now();
const LIMIT = 80000;
let found: string | null = null;

while (qi < q.length && q.length < LIMIT) {
  const cur = q[qi++]!;
  if (cur === goal) {
    found = cur;
    break;
  }
  if (qi % 2000 === 0) {
    console.log('q', q.length, 'qi', qi, 'sec', ((Date.now() - t0) / 1000).toFixed(1));
  }
  for (const nxt of neighbors(cur)) {
    if (prev.has(nxt)) continue;
    prev.set(nxt, cur);
    q.push(nxt);
  }
}
console.log('done q', q.length, 'found', !!found, 'sec', ((Date.now() - t0) / 1000).toFixed(1));

if (!found) {
  console.log('NO PATH');
  process.exit(1);
}

const path: string[] = [];
for (let x: string | null = goal; x; x = prev.get(x) ?? null) path.push(x);
path.reverse();
console.log('path len', path.length - 1);
// verify
for (let i = 0; i + 1 < path.length; i++) {
  if (!just(thm, path[i]!, path[i + 1]!, hyp)) {
    console.log('verify fail', i);
    process.exit(1);
  }
}
console.log('verified OK');
fs.writeFileSync(
  'engine/scripts/ch27-81-then1-bfs49-path.json',
  JSON.stringify(path, null, 2)
);
