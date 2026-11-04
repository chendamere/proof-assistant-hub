/**
 * Probe how to add IsCpo / bridge first fails on thm 83 flat.
 */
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

const steps = stepsFor(83, 'flat').map(fp);
const L = steps[0]!;
const R = steps[1]!;
console.log('L len', split(L).length, 'R len', split(R).length);

const isTargets = [
  'IsCpo(i_1;r_10)',
  'IsCpo(j_1;r_10)',
  'IsCpo(i_1;r_20)',
  'IsCpo(j_1;r_20)',
  'IsCpo(i_2;r_10)',
  'IsCpo(j_2;r_10)',
  'IsCpo(i_2;r_20)',
  'IsCpo(j_2;r_20)',
];

// Try inserting each IsCpo at every position
for (const tok of isTargets) {
  const A = split(L);
  let found = 0;
  for (let pos = 0; pos <= A.length; pos++) {
    const n = A.slice();
    n.splice(pos, 0, tok);
    const j = hop(L, join(n));
    if (j) {
      console.log('ADD', tok, 'at', pos, 'via', j);
      found++;
      if (found >= 3) break;
    }
  }
  if (!found) console.log('ADD', tok, 'NO');
}

// Try fold: insert i nPc r, r Pu then fold
console.log('\\n--- fold probes ---');
for (const [i, r] of [
  ['i_1', 'r_10'],
  ['j_1', 'r_10'],
  ['i_2', 'r_20'],
] as const) {
  const A = split(L);
  for (let pos = 0; pos <= A.length; pos++) {
    const n = A.slice();
    n.splice(pos, 0, `${i} \\nPc ${r}`, `${r} \\Pu`);
    const mid = join(n);
    const j1 = hop(L, mid);
    if (!j1) continue;
    // fold
    const n2 = A.slice();
    n2.splice(pos, 0, `IsCpo(${i};${r})`);
    const j2 = hop(mid, join(n2));
    console.log('fold path', i, r, 'at', pos, j1, '->', j2);
    break;
  }
}

// Try rcpo-7 style: need IsCpo first. From L with IsCpo(i1;r10) added, transfer to i2
console.log('\\n--- after one IsCpo, try rcpo-7 ---');
{
  const A = split(L);
  A.splice(0, 0, 'IsCpo(i_1;r_10)');
  const mid = join(A);
  const j = hop(L, mid);
  console.log('add IsCpo(i1;r10) front', j);
  if (j) {
    // transfer along i1 Ps i2: replace IsCpo(i1) with IsCpo(i2)
    const B = split(mid);
    const idx = B.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    B[idx] = 'IsCpo(i_2;r_10)';
    console.log('rcpo-7 to i2', hop(mid, join(B)));
    // or duplicate: keep both?
    const C = split(mid);
    C.splice(idx + 1, 0, 'IsCpo(i_2;r_10)');
    console.log('add IsCpo(i2) beside', hop(mid, join(C)));
  }
}

// Check if statement-form (with 4 IsCpo) hops from L
console.log('\\n--- statement form ---');
const stmt = fp(
  ',IsCpo(i_1;r_10),IsCpo(j_1;r_10),IsCpo(i_1;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,i_1 \\Ps i_2,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),'
);
console.log('L->stmt', hop(L, stmt));
console.log('stmt->L', hop(stmt, L));
console.log('stmt==R?', fp(stmt) === fp(R));
console.log('stmt->R', hop(stmt, R));

// Adjacent swaps from L that work
console.log('\\n--- adjacent swaps from L ---');
{
  const A = split(L);
  let n = 0;
  for (let i = 0; i + 1 < A.length; i++) {
    const B = A.slice();
    [B[i], B[i + 1]] = [B[i + 1]!, B[i]!];
    const j = hop(L, join(B));
    if (j) {
      console.log('swap', i, A[i], '<->', A[i + 1], j);
      n++;
    }
  }
  console.log('total swaps', n);
}
