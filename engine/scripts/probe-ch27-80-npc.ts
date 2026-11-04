import { just, ensure, fingerprint as fp } from './ch27-lab';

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
const hop = (a: string, b: string) => just(80, a, b, null);

const L =
  ',r_1 \\Pc r_10,r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,IsCpo(r_1;r),r_1 \\nPc r,Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\nPu,r_1 \\On,Rcpo(r_1;r),';
const R =
  ',r_1 \\Pc r_10,r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,IsCpo(r_1;r),r_10 \\nPc r,Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\nPu,r_1 \\On,Rcpo(r_1;r),';

// Path: drop r1 nPc (sim reverse of rcpo-1), rcpo-7 IsCpo->r10, add r10 nPc, rcpo-7 back?
let cur = L;
function go(next: string, lab: string) {
  const j = hop(cur, next);
  console.log(lab, j ?? 'FAIL');
  if (!j) throw new Error(lab);
  cur = next;
}

// 1 drop r_1 nPc (IsCpo implies it)
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === 'r_1\\nPcr');
  const n = A.slice();
  n.splice(i, 1);
  go(join(n), 'drop r1 nPc');
}
// 2 rcpo-7 replace IsCpo(r1)->IsCpo(r10)
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === 'IsCpo(r_1;r)');
  const n = A.slice();
  n[i] = 'IsCpo(r_10;r)';
  go(join(n), 'rcpo-7');
}
// 3 add r10 nPc via rcpo-1
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === 'IsCpo(r_10;r)');
  const n = A.slice();
  n.splice(i + 1, 0, 'r_10 \\nPc r');
  go(join(n), 'add r10 nPc');
}
// 4 rcpo-7 reverse? IsCpo(r10)->IsCpo(r1) with Ps — need r10 Ps r1 or r1 Ps r10?
// Rule: i1 Ps i2, IsCpo(i1) => IsCpo(i2). So for reverse: i2 Ps i1, IsCpo(i2)=>IsCpo(i1)
// We have r1 Ps r10. Forward: IsCpo(r1)->IsCpo(r10). Reverse needs r10 Ps r1.
{
  const A = split(cur);
  // flip Ps?
  const iPs = A.findIndex((x) => kk(x) === 'r_1\\Psr_10');
  const n = A.slice();
  n[iPs] = 'r_10 \\Ps r_1';
  console.log('flip Ps', hop(cur, join(n)) ?? 'FAIL');
}
// try replace IsCpo(r10)->IsCpo(r1) directly
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === 'IsCpo(r_10;r)');
  const n = A.slice();
  n[i] = 'IsCpo(r_1;r)';
  console.log('IsCpo back', hop(cur, join(n)) ?? 'FAIL');
}

// Alt: keep IsCpo(r1), use connectivity to add r10 nPc from r1 nPc + Pc/Ps
cur = L;
{
  const A = split(cur);
  // add r10 nPc next to r1 nPc
  const i = A.findIndex((x) => kk(x) === 'r_1\\nPcr');
  const n = A.slice();
  n.splice(i + 1, 0, 'r_10 \\nPc r');
  console.log('\nadd r10 nPc keep both', hop(cur, join(n)) ?? 'FAIL');
}
{
  // replace via some rule with Pc adjacent to nPc
  const A = split(cur);
  // bubble r1 nPc next to Pc
  const n = A.slice();
  const i = n.findIndex((x) => kk(x) === 'r_1\\nPcr');
  n[i] = 'r_10 \\nPc r';
  console.log('replace with Pc present', hop(cur, join(n)) ?? 'FAIL');
}

// After drop nPc + rcpo-7 + add nPc, maybe fold IsCpo(r10) to nPc+Pu and restore differently
cur = L;
go(
  (() => {
    const A = split(cur);
    A.splice(
      A.findIndex((x) => kk(x) === 'r_1\\nPcr'),
      1
    );
    return join(A);
  })(),
  'drop2'
);
go(
  (() => {
    const A = split(cur);
    A[A.findIndex((x) => kk(x) === 'IsCpo(r_1;r)')] = 'IsCpo(r_10;r)';
    return join(A);
  })(),
  'rcpo7b'
);
go(
  (() => {
    const A = split(cur);
    const i = A.findIndex((x) => kk(x) === 'IsCpo(r_10;r)');
    A.splice(i + 1, 0, 'r_10 \\nPc r');
    return join(A);
  })(),
  'add nPc2'
);
// Unfold IsCpo(r10) -> r10 nPc, r Pu — but r10 nPc already there (dup)
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === 'IsCpo(r_10;r)');
  const n = A.slice();
  n.splice(i, 1, 'r_10 \\nPc r', 'r \\Pu');
  console.log('unfold IsCpo r10', hop(cur, join(n)) ?? 'FAIL');
}
// Add IsCpo(r1) back via rcpo-5? Need r1 nPc — we dropped it. Add via rcpo-1 reverse from... 
// Use rcpo-7 with flipped: first get r10 Ps r1
{
  const A = split(cur);
  // We have r1 Ps r10. Symmetry of Ps?
  const i = A.findIndex((x) => kk(x) === 'r_1\\Psr_10');
  const n = A.slice();
  n[i] = 'r_10 \\Ps r_1';
  console.log('Ps sym', hop(cur, join(n)) ?? 'FAIL');
  if (hop(cur, join(n))) {
    cur = join(n);
    const B = split(cur);
    B[B.findIndex((x) => kk(x) === 'IsCpo(r_10;r)')] = 'IsCpo(r_1;r)';
    console.log('rcpo7 back', hop(cur, join(B)) ?? 'FAIL');
    if (hop(cur, join(B))) {
      cur = join(B);
      // flip Ps back
      const C = split(cur);
      C[C.findIndex((x) => kk(x) === 'r_10\\Psr_1')] = 'r_1 \\Ps r_10';
      console.log('Ps sym back', hop(cur, join(C)) ?? 'FAIL');
      if (hop(cur, join(C))) {
        cur = join(C);
        console.log('match R', fp(cur) === fp(R), hop(cur, R));
        console.log('cur', split(cur).map(kk).join('|'));
        console.log('R  ', split(R).map(kk).join('|'));
      }
    }
  }
}
