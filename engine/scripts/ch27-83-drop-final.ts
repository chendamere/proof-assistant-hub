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
function trySwap(cur: string, i: number) {
  const A = split(cur);
  if (i < 0 || i + 1 >= A.length) return null;
  const B = A.slice();
  [B[i], B[i + 1]] = [B[i + 1]!, B[i]!];
  return hop(cur, join(B)) ? fp(join(B)) : null;
}

const { cur: start, steps } = JSON.parse(
  fs.readFileSync('engine/scripts/ch27-83-with-pne.json', 'utf8')
) as { cur: string; steps: string[] };

const GOAL = fp(
  ',IsCpo(i_1;r_10),IsCpo(j_1;r_10),IsCpo(i_1;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,i_1 \\Ps i_2,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),r_1 \\Pne r_2,'
);

let cur = start;
const out = [...steps];

function dropPair(i1: string, i2: string, r: string) {
  const is1 = `IsCpo(${i1};${r})`;
  const is2 = `IsCpo(${i2};${r})`;
  const npc2 = `${i2} \\nPc ${r}`;

  for (let g = 0; g < 80; g++) {
    const A = split(cur);
    const a = A.findIndex((x) => kk(x) === kk(is1));
    const b = A.findIndex((x) => kk(x) === kk(is2));
    if (b < 0) {
      console.log('gone', is2);
      return;
    }
    if (a + 1 === b) {
      const B = A.slice();
      B[b] = npc2;
      if (!hop(cur, join(B))) throw new Error('rev5');
      cur = fp(join(B));
      out.push(cur);
      console.log('dropped', is2);
      return;
    }

    // Try one-hop: permute so is1 right before is2 (keep other items)
    // First get them close with swaps
    if (Math.abs(a - b) === 1 && b + 1 === a) {
      // is2|is1 — need swap. If fails, unfold something else or 3-cycle with neighbor
      const n = trySwap(cur, b);
      if (n) {
        cur = n;
        out.push(cur);
        continue;
      }
      // 3-item: is2, is1, X -> is1, is2, X
      if (a + 1 < A.length) {
        const C = A.slice();
        C[b] = A[a]!;
        C[a] = A[b]!;
        // same as swap
      }
      // Try: is2, is1 -> is1, npc2 directly (rev5 with order is2 first) — known null
      // Move a third party between / use Ps: insert by moving Ps between then 3-hop
      throw new Error('cannot swap is2|is1');
    }

    // Move the farther one
    if (b < a - 1) {
      // move is2 right
      const n = trySwap(cur, b);
      if (n) {
        cur = n;
        out.push(cur);
        continue;
      }
      // one-hop jump is2 over next toward is1: replace positions
      // try hopping is2 with item at a-1
      const C = A.slice();
      const tmp = C[b]!;
      C.splice(b, 1);
      C.splice(a - 1, 0, tmp); // now before is1
      // adjust: want before is1 which shifted
      if (hop(cur, join(C))) {
        cur = fp(join(C));
        out.push(cur);
        console.log('jump is2 before is1');
        continue;
      }
      throw new Error('is2 blocked by ' + A[b + 1]);
    }
    if (b > a + 1) {
      const n = trySwap(cur, b - 1);
      if (n) {
        cur = n;
        out.push(cur);
        continue;
      }
      throw new Error('is2 left blocked by ' + A[b - 1]);
    }
    if (b === a - 1) {
      // handled above
      continue;
    }
  }
  throw new Error('guard ' + is2);
}

// Special-case initial: is2 | Ps | is1  — one hop to Ps | is1 | is2
{
  const A = split(cur);
  // Find pattern for i1/i2 r10
  const b = A.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_10)'));
  const a = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  if (b >= 0 && a === b + 2) {
    const C = A.slice();
    // rotate: [is2, mid, is1] -> [mid, is1, is2]
    const is2 = C[b]!;
    C.splice(b, 1);
    // is1 index decreased by 1
    const a2 = C.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    C.splice(a2 + 1, 0, is2);
    console.log('3hop', hop(cur, join(C)));
    if (hop(cur, join(C))) {
      cur = fp(join(C));
      out.push(cur);
    }
  }
}

dropPair('i_1', 'i_2', 'r_10');
dropPair('j_1', 'j_2', 'r_10');
dropPair('i_1', 'i_2', 'r_20');
dropPair('j_1', 'j_2', 'r_20');

console.log('state', split(cur).join(' | '));

// Soft-drop nPcs: use rcpo-1 with matching IsCpo - for i2 nPc need IsCpo(i2).
// Alternative: soft nPc ~ empty with IsCpo(i1) via reverse of soft add when soft1 matched wrong?
// Try drop via placing next to IsCpo(i1) - soft1 only same i
for (const npc of [
  'i_2 \\nPc r_10',
  'j_2 \\nPc r_10',
  'i_2 \\nPc r_20',
  'j_2 \\nPc r_20',
]) {
  const A = split(cur);
  const idx = A.findIndex((x) => kk(x) === kk(npc));
  if (idx < 0) continue;
  const B = A.slice();
  B.splice(idx, 1);
  console.log('drop', npc, hop(cur, join(B)));
  if (hop(cur, join(B))) {
    cur = fp(join(B));
    out.push(cur);
  }
}

console.log(
  'diff GOAL',
  (() => {
    const ca = new Map<string, number>(),
      cb = new Map<string, number>();
    split(cur).forEach((x) => ca.set(kk(x), (ca.get(kk(x)) ?? 0) + 1));
    split(GOAL).forEach((x) => cb.set(kk(x), (cb.get(kk(x)) ?? 0) + 1));
    const drop: string[] = [],
      add: string[] = [];
    for (const [k, n] of ca) for (let i = 0; i < n - (cb.get(k) ?? 0); i++) drop.push(k);
    for (const [k, n] of cb) for (let i = 0; i < n - (ca.get(k) ?? 0); i++) add.push(k);
    return { drop, add };
  })()
);

// If only nPcs extra: sync ending with extras for now and also try GOAL
if (hop(cur, GOAL)) {
  out.push(GOAL);
  cur = GOAL;
}

let fails = 0;
for (let i = 0; i < out.length - 1; i++) {
  if (!hop(out[i]!, out[i + 1]!)) fails++;
}
console.log('fails', fails, 'n', out.length, 'GOAL', fp(cur) === GOAL);

fs.writeFileSync(
  'engine/scripts/ch27-83-full.json',
  JSON.stringify({ steps: out, cur }, null, 2)
);
