import { just, hypFor, fingerprint as fp, stepsFor, ensure } from './ch27-lab';

const hyp = hypFor(81, 1);
const all = stepsFor(81, 'then', 1).map(fp);
const tgt = all[133]!;
const start = all[132]!;

function split(expr: string): string[] {
  const str = ensure(expr);
  const items: string[] = [];
  let depth = 0,
    start = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === '{') depth++;
    else if (str[i] === '}') depth--;
    else if (str[i] === ',' && depth === 0) {
      const p = str.slice(start, i).trim();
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

function neighbors(cur: string): string[] {
  const A = split(cur);
  const out: string[] = [];
  const seen = new Set<string>();
  const add = (n: string[]) => {
    const e = fp(join(n));
    if (seen.has(e) || e === fp(cur)) return;
    if (just(81, cur, join(n), hyp)) {
      seen.add(e);
      out.push(join(n));
    }
  };
  // adjacent swaps
  for (let i = 0; i + 1 < A.length; i++) {
    const n = [...A];
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    add(n);
  }
  // unfold IsCpo(X;Y) → i_x nPc y, y Pu  (only i;r and i;r10 and r1;r patterns we care)
  for (let i = 0; i < A.length; i++) {
    const m = A[i]!.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
    if (!m) continue;
    const [, a, b] = m;
    const n = [...A];
    n.splice(i, 1, `${a} \\nPc ${b}`, `${b} \\Pu`);
    add(n);
  }
  // fold i nPc r, r Pu → IsCpo(i;r)
  for (let i = 0; i + 1 < A.length; i++) {
    const m1 = A[i]!.match(/^(.+) \\nPc (.+)$/);
    const m2 = A[i + 1]!.match(/^(.+) \\Pu$/);
    if (m1 && m2 && kk(m1[2]!) === kk(m2[1]!)) {
      const n = [...A];
      n.splice(i, 2, `IsCpo(${m1[1]};${m1[2]})`);
      add(n);
    }
  }
  // rcpo-3 drop/add: IsCpo(i;r10), r10 Pu, Rcpo(i;r10) ↔ IsCpo(i;r10), Rcpo(i;r10)
  for (let i = 0; i + 2 < A.length; i++) {
    if (
      kk(A[i]!) === kk('IsCpo(i;r_10)') &&
      kk(A[i + 1]!) === kk('r_10 \\Pu') &&
      kk(A[i + 2]!) === kk('Rcpo(i;r_10)')
    ) {
      const n = [...A];
      n.splice(i + 1, 1);
      add(n);
    }
  }
  for (let i = 0; i + 1 < A.length; i++) {
    if (kk(A[i]!) === kk('IsCpo(i;r_10)') && kk(A[i + 1]!) === kk('Rcpo(i;r_10)')) {
      const n = [...A];
      n.splice(i + 1, 0, 'r_10 \\Pu');
      add(n);
    }
  }
  // thm-R-i-null: X Pu, Rcpo(i;r10) ↔ X Pu  (drop/add Rcpo)
  for (let i = 0; i + 1 < A.length; i++) {
    if (A[i]!.endsWith('\\Pu') && kk(A[i + 1]!) === kk('Rcpo(i;r_10)')) {
      const n = [...A];
      n.splice(i + 1, 1);
      add(n);
    }
  }
  for (let i = 0; i < A.length; i++) {
    if (A[i]!.endsWith('\\Pu')) {
      const n = [...A];
      n.splice(i + 1, 0, 'Rcpo(i;r_10)');
      add(n);
    }
  }
  // thm-Rcpo-null: IsCpo(i;r10), i Pu, Rcpo ↔ IsCpo, i Pu
  for (let i = 0; i + 2 < A.length; i++) {
    if (
      kk(A[i]!) === kk('IsCpo(i;r_10)') &&
      kk(A[i + 1]!) === kk('i \\Pu') &&
      kk(A[i + 2]!) === kk('Rcpo(i;r_10)')
    ) {
      const n = [...A];
      n.splice(i + 2, 1);
      add(n);
    }
  }
  return out;
}

// Seed known prefix
let cur = start;
const seedPath: string[] = [cur];
{
  const ops = [
    (s: string) => s.replace('IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),', 'IsCpo(i;r_10),Rcpo(i;r_10),'),
  ];
  for (const op of ops) {
    const n = op(cur);
    if (!just(81, cur, n, hyp)) throw new Error('seed');
    cur = fp(n);
    seedPath.push(cur);
  }
  // Rcpo past Pc, Is(r1) past Rcpo
  for (let k = 0; k < 2; k++) {
    const A = split(cur);
    const i = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
    const n = [...A];
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const nxt = join(n);
    if (!just(81, cur, nxt, hyp)) throw new Error('seed swap ' + k);
    cur = fp(nxt);
    seedPath.push(cur);
  }
}
console.log('seeded', seedPath.length, split(cur).map(kk).join(' | '));
console.log('tgt   ', split(tgt).map(kk).join(' | '));

const goal = fp(tgt);
const visited = new Set<string>(seedPath.map(fp));
const queue: { e: string; path: string[] }[] = [{ e: cur, path: seedPath }];
const maxDepth = 25;
const maxNodes = 8000;
let nodes = 0;
let found: string[] | null = null;

while (queue.length && nodes < maxNodes) {
  const { e, path } = queue.shift()!;
  if (path.length > maxDepth) continue;
  if (fp(e) === goal) {
    found = path;
    break;
  }
  const neigh = neighbors(e);
  nodes++;
  if (nodes % 200 === 0) {
    console.log('nodes', nodes, 'q', queue.length, 'd', path.length, 'ex', split(e).map(kk).slice(0, 8).join('|'));
  }
  for (const n of neigh) {
    const f = fp(n);
    if (visited.has(f)) continue;
    visited.add(f);
    queue.push({ e: n, path: [...path, n] });
  }
}
console.log('visited', visited.size, 'nodes', nodes);
if (found) {
  console.log('FOUND path len', found.length);
  for (let i = 0; i < found.length; i++) {
    console.log(i, split(found[i]!).map(kk).join(' | '));
  }
} else {
  console.log('not found; closest by goal-item inversions:');
  // report best by kendall toward goal
  let best = cur;
  let bestInv = 999;
  for (const e of visited) {
    const A = split(e).map(kk);
    const G = split(tgt).map(kk);
    if (A.length !== G.length) continue;
    let inv = 0;
    for (let i = 0; i < A.length; i++) if (A[i] !== G[i]) inv++;
    if (inv < bestInv) {
      bestInv = inv;
      best = e;
    }
  }
  console.log('best hamming', bestInv, split(best).map(kk).join(' | '));
}
