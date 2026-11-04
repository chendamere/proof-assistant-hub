import { just, hypFor, fingerprint as fp, ensure } from './ch27-lab.ts';
const T = 55;
const hyp = hypFor(T, 2);
console.log('hyp L', hyp?.leftSide);
console.log('hyp R', hyp?.rightSide);

type Atom = string;
function atoms(s: string): Atom[] {
  return ensure(s)
    .slice(1, -1)
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean);
}
function join(a: Atom[]): string {
  return ',' + a.join(',') + ',';
}

// BFS one-atom adjacent swaps + known ops from start toward fold-ready
const start =
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),';
const goalFold =
  ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(j;r),';
const afterFold =
  ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Rcpo(i;r),Rcpo(j;r),';
const finalWant =
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),';

function neighbors(s: string): string[] {
  const a = atoms(s);
  const out: string[] = [];
  // adjacent swaps
  for (let i = 0; i < a.length - 1; i++) {
    const b = a.slice();
    [b[i], b[i + 1]] = [b[i + 1]!, b[i]!];
    out.push(join(b));
  }
  return out;
}

function bfs(from: string, to: string, maxD = 12): string[] | null {
  const q: Array<{ s: string; path: string[] }> = [{ s: from, path: [from] }];
  const seen = new Set([fp(from)]);
  while (q.length) {
    const { s, path } = q.shift()!;
    if (fp(s) === fp(to)) return path;
    if (path.length > maxD) continue;
    for (const n of neighbors(s)) {
      const f = fp(n);
      if (seen.has(f)) continue;
      const j = just(T, s, n, hyp);
      if (!j) continue;
      seen.add(f);
      q.push({ s: n, path: [...path, n] });
    }
  }
  return null;
}

console.log('--- bfs start -> goalFold ---');
const p1 = bfs(start, goalFold, 14);
console.log(p1 ? `found len=${p1.length}` : 'NONE');
if (p1) {
  for (let i = 0; i < p1.length - 1; i++) {
    console.log(i, just(T, p1[i]!, p1[i + 1]!, hyp), fp(p1[i + 1]!));
  }
}

console.log('--- fold check ---');
console.log(just(T, goalFold, afterFold, hyp));

console.log('--- bfs afterFold -> final with Rcpo(i) then swap ---');
const midAfter =
  ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Rcpo(j;r),Rcpo(i;r),';
const p2 = bfs(afterFold, midAfter, 6);
console.log('swap Rcpo after fold', p2 ? `len=${p2.length}` : 'NONE');

const p3 = bfs(midAfter, finalWant, 10);
console.log('to final', p3 ? `len=${p3.length}` : 'NONE');
if (p3) {
  for (let i = 0; i < p3.length - 1; i++) {
    console.log(i, just(T, p3[i]!, p3[i + 1]!, hyp), fp(p3[i + 1]!));
  }
}

// Also try: swap Rcpo first at start, then bubble IsCpo
const startSwapped =
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),';
console.log('--- swap at start ---');
console.log('direct swap', just(T, start, startSwapped, hyp));
const p0 = bfs(start, startSwapped, 8);
console.log('bfs swap', p0 ? `len=${p0.length}` : 'NONE');
if (p0) {
  for (let i = 0; i < p0.length - 1; i++) {
    console.log(i, just(T, p0[i]!, p0[i + 1]!, hyp), fp(p0[i + 1]!));
  }
}

const p4 = bfs(startSwapped, goalFold, 12);
console.log('swapped -> goalFold', p4 ? `len=${p4.length}` : 'NONE');
if (p4) {
  for (let i = 0; i < p4.length - 1; i++) {
    console.log(i, just(T, p4[i]!, p4[i + 1]!, hyp), fp(p4[i + 1]!));
  }
}
