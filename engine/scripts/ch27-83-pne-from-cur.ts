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

const { cur } = JSON.parse(
  fs.readFileSync('engine/scripts/ch27-83-prefix.json', 'utf8')
) as { cur: string };

// Needed cluster for r2 Pne i1: i1 Ps i2, r2 Ps r20, IsCpo(i2;r20), Rcpo(i2;r20)
const need = [
  'i_1 \\Ps i_2',
  'r_2 \\Ps r_20',
  'IsCpo(i_2;r_20)',
  'Rcpo(i_2;r_20)',
];
console.log(
  'cluster alone',
  hop(fp(join(need)), fp(join([...need, 'r_2 \\Pne i_1'])))
);

// With full cur
{
  const A = split(cur);
  const B = [...A, 'r_2 \\Pne i_1'];
  console.log('full cur', hop(cur, join(B)));
}

// Bubble the 4 together then soft-add
let c = cur;
const path: string[] = [c];
function trySwap(i: number) {
  const A = split(c);
  if (i < 0 || i + 1 >= A.length) return false;
  const B = A.slice();
  [B[i], B[i + 1]] = [B[i + 1]!, B[i]!];
  if (!hop(c, join(B))) return false;
  c = fp(join(B));
  path.push(c);
  return true;
}
// Move the 4 keys to the front
const keys = need.map(kk);
for (let pass = 0; pass < 80; pass++) {
  const A = split(c);
  const idxs = keys.map((k) => A.findIndex((x) => kk(x) === k));
  if (idxs.every((x, i) => x === i)) break;
  // find first key not in position, bubble left
  let moved = false;
  for (let t = 0; t < 4; t++) {
    const want = keys[t]!;
    const at = A.findIndex((x) => kk(x) === want);
    if (at === t) continue;
    if (at > t) {
      if (trySwap(at - 1)) {
        moved = true;
        break;
      }
      // unfold blocker
      const m = A[at - 1]!.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
      if (m && !keys.includes(kk(A[at - 1]!))) {
        const B = A.slice();
        B.splice(at - 1, 1, `${m[1]} \\nPc ${m[2]}`, `${m[2]} \\Pu`);
        if (hop(c, join(B))) {
          c = fp(join(B));
          path.push(c);
          moved = true;
          break;
        }
      }
    }
  }
  if (!moved) {
    console.log('cannot cluster', split(c).slice(0, 10));
    break;
  }
}
console.log(
  'clustered?',
  split(c)
    .slice(0, 4)
    .map((x) => kk(x))
);
{
  const A = split(c);
  const B = [...A, 'r_2 \\Pne i_1'];
  // also try insert after the cluster
  const C = A.slice();
  C.splice(4, 0, 'r_2 \\Pne i_1');
  console.log('add at end', hop(c, join(B)));
  console.log('add after cluster', hop(c, join(C)));
}

// Ps reverse?
console.log(
  'Ps reverse',
  hop(fp(',i_1 \\Ps i_2,'), fp(',i_2 \\Ps i_1,'))
);

// For r1 Pne r2: need Rcpo(i2;r10)? Can we get it?
// Or use j chain: j1 Ps j2, r1 Ps r10, IsCpo(j2;r10), Rcpo(j2;r10) — no Rcpo(j2;r10)
// We have Rcpo(j1;r10), IsCpo(j1;r10). Need x Ps j1, r1 Ps r10.
console.log(
  'j1 cluster -> r1 Pne x',
  hop(
    fp(',x \\Ps j_1,r_1 \\Ps r_10,IsCpo(j_1;r_10),Rcpo(j_1;r_10),'),
    fp(',x \\Ps j_1,r_1 \\Ps r_10,IsCpo(j_1;r_10),Rcpo(j_1;r_10),r_1 \\Pne x,')
  )
);
