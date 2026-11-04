import { just, fingerprint as fp, ensure } from './ch27-lab';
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
function hop(a: string, b: string) {
  return just(83, a, b) ?? null;
}

// Load state after 2 adds from a quick rebuild
// Re-run first two adds inline by reading prefix if partial...
// Instead: reconstruct from known success pattern for job3 alone starting from state with i2;r10 and j2;r10

const start = fp(
  ',IsCpo(i_1;r_10),IsCpo(j_1;r_10),IsCpo(i_1;r_20),IsCpo(j_1;r_20),IsCpo(i_2;r_10),IsCpo(j_2;r_10),r_10 \\nPc r_20,i_1 \\Ps i_2,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),'
);

let cur = start;
console.log('start items', split(cur).join('\\n'));

// Unfold IsCpo(i1;r10) blocker for adding IsCpo(i2;r20)
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const B = A.slice();
  B.splice(i, 1, 'i_1 \\nPc r_10', 'r_10 \\Pu');
  console.log('unfold', hop(cur, join(B)));
  cur = fp(join(B));
}

// Add i1 nPc r20 beside IsCpo(i1;r20)
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_20)'));
  console.log('IsCpo(i1;r20) at', i, 'neighbors', A[i - 1], A[i + 1]);
  const B = A.slice();
  B.splice(i + 1, 0, 'i_1 \\nPc r_20');
  console.log('add nPc20', hop(cur, join(B)));
  cur = fp(join(B));
}

// Show Ps and nPc20 positions; try all adjacent swaps involving Ps
{
  const A = split(cur);
  const iPs = A.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
  const iNpc = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_20'));
  console.log('Ps@', iPs, 'nPc20@', iNpc);
  console.log(
    'sequence:',
    A.map((x, i) => `${i}:${x}`).join(' | ')
  );

  // Try bubbling Ps toward nPc with fallback unfold of blockers
  let guard = 0;
  while (guard++ < 30) {
    const X = split(cur);
    const p = X.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
    const n = X.findIndex((x) => kk(x) === kk('i_1 \\nPc r_20'));
    console.log(`g=${guard} Ps@${p} nPc@${n} left=${X[p - 1]} right=${X[p + 1]}`);
    if (p + 1 === n || n + 1 === p) {
      console.log('adjacent');
      break;
    }
    const trySwap = (i: number) => {
      const Y = X.slice();
      [Y[i], Y[i + 1]] = [Y[i + 1]!, Y[i]!];
      return hop(cur, join(Y)) ? join(Y) : null;
    };
    let next: string | null = null;
    if (p > n) next = trySwap(p - 1);
    else next = trySwap(p);
    if (!next) {
      // unfold left blocker if IsCpo
      const blocker = p > n ? X[p - 1]! : X[p + 1]!;
      console.log('blocked by', blocker);
      const m = blocker.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
      if (m) {
        const idx = p > n ? p - 1 : p + 1;
        const Y = X.slice();
        Y.splice(idx, 1, `${m[1]} \\nPc ${m[2]}`, `${m[2]} \\Pu`);
        const j = hop(cur, join(Y));
        console.log('unfold blocker', j);
        if (j) {
          cur = fp(join(Y));
          continue;
        }
      }
      // try drop Rcpo null? 
      throw new Error('stuck');
    }
    cur = fp(next);
  }
}
console.log('ok', cur.slice(0, 200));
