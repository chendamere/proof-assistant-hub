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
  const B = A.slice();
  [B[i], B[i + 1]] = [B[i + 1]!, B[i]!];
  return hop(cur, join(B)) ? fp(join(B)) : null;
}

// Replay drops for r10 then handle r20 with 3hop
const { cur: start, steps } = JSON.parse(
  fs.readFileSync('engine/scripts/ch27-83-with-pne.json', 'utf8')
) as { cur: string; steps: string[] };

let cur = start;
const out = [...steps];

function apply3hopThenRev5(is1: string, is2: string, npc2: string) {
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
  // Build target order: move is2 to right after is1 via splice hop
  const C = A.slice();
  const tok = C[b]!;
  C.splice(b, 1);
  const a2 = C.findIndex((x) => kk(x) === kk(is1));
  C.splice(a2 + 1, 0, tok);
  console.log('splice hop', is2, hop(cur, join(C)));
  if (!hop(cur, join(C))) {
    // try stepwise: move is1 right toward is2 instead
    let c = cur;
    for (let g = 0; g < 40; g++) {
      const X = split(c);
      const ia = X.findIndex((x) => kk(x) === kk(is1));
      const ib = X.findIndex((x) => kk(x) === kk(is2));
      if (ia + 1 === ib) {
        cur = c;
        break;
      }
      if (ia < ib) {
        const n = trySwap(c, ia);
        if (!n) throw new Error('is1 right past ' + X[ia + 1]);
        c = n;
        out.push(c);
      } else {
        const n = trySwap(c, ib);
        if (!n) throw new Error('is2 right');
        c = n;
        out.push(c);
      }
    }
  } else {
    cur = fp(join(C));
    out.push(cur);
  }
  const D = split(cur);
  const ib = D.findIndex((x) => kk(x) === kk(is2));
  const E = D.slice();
  E[ib!] = npc2;
  if (!hop(cur, join(E))) throw new Error('rev5 after hop');
  cur = fp(join(E));
  out.push(cur);
  console.log('dropped', is2);
}

// r10: existing 3hop pattern
{
  const A = split(cur);
  const b = A.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_10)'));
  const a = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  if (a === b + 2) {
    const C = A.slice();
    const is2 = C[b]!;
    C.splice(b, 1);
    const a2 = C.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    C.splice(a2 + 1, 0, is2);
    cur = fp(join(C));
    out.push(cur);
  }
}
apply3hopThenRev5('IsCpo(i_1;r_10)', 'IsCpo(i_2;r_10)', 'i_2 \\nPc r_10');
apply3hopThenRev5('IsCpo(j_1;r_10)', 'IsCpo(j_2;r_10)', 'j_2 \\nPc r_10');
apply3hopThenRev5('IsCpo(i_1;r_20)', 'IsCpo(i_2;r_20)', 'i_2 \\nPc r_20');
apply3hopThenRev5('IsCpo(j_1;r_20)', 'IsCpo(j_2;r_20)', 'j_2 \\nPc r_20');

console.log(split(cur).join(' | '));

const GOAL = fp(
  ',IsCpo(i_1;r_10),IsCpo(j_1;r_10),IsCpo(i_1;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,i_1 \\Ps i_2,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),r_1 \\Pne r_2,'
);

// Drop orphan nPcs — soft convert to IsCpo then reverse-rcpo5 is circular.
// Soft drop: IsCpo ~ nPc means IsCpo(i2) absent; try null-comparison undup
// Or soft-drop nPc using connectivity with Ps: i1 Ps i2, i2 nPc -> i1 nPc (111) then we have i1 nPc duplicate?

for (const npc of [
  'i_2 \\nPc r_10',
  'j_2 \\nPc r_10',
  'i_2 \\nPc r_20',
  'j_2 \\nPc r_20',
]) {
  // 111fwd: i1 Ps i2, i2 nPc -> i1 nPc — replaces i2 nPc with i1 nPc
  const A = split(cur);
  if (!A.some((x) => kk(x) === kk(npc))) continue;
  const isI = npc.startsWith('i_2');
  const ps = isI ? 'i_1 \\Ps i_2' : 'j_1 \\Ps j_2';
  const npc1 = isI
    ? npc.replace('i_2', 'i_1')
    : npc.replace('j_2', 'j_1');
  // need Ps before npc
  const iPs = A.findIndex((x) => kk(x) === kk(ps));
  const iN = A.findIndex((x) => kk(x) === kk(npc));
  let c = cur;
  // bubble
  for (let g = 0; g < 40 && Math.abs(iPs - iN) !== 1; g++) {
    const X = split(c);
    const p = X.findIndex((x) => kk(x) === kk(ps));
    const n = X.findIndex((x) => kk(x) === kk(npc));
    if (p + 1 === n || n + 1 === p) break;
    const si = n > p ? n - 1 : n;
    const Y = X.slice();
    [Y[si], Y[si + 1]] = [Y[si + 1]!, Y[si]!];
    if (!hop(c, join(Y))) {
      console.log('cannot bubble', npc, 'past', X[si]);
      break;
    }
    c = fp(join(Y));
    out.push(c);
  }
  {
    const X = split(c);
    const p = X.findIndex((x) => kk(x) === kk(ps));
    const n = X.findIndex((x) => kk(x) === kk(npc));
    if (n + 1 === p) {
      const Y = X.slice();
      [Y[n], Y[p]] = [Y[p]!, Y[n]!];
      if (hop(c, join(Y))) {
        c = fp(join(Y));
        out.push(c);
      }
    }
  }
  {
    const X = split(c);
    const n = X.findIndex((x) => kk(x) === kk(npc));
    const Y = X.slice();
    Y[n!] = npc1;
    const j = hop(c, join(Y));
    console.log('111fwd', npc, '->', npc1, j);
    if (j) {
      cur = fp(join(Y));
      out.push(cur);
      // now soft-drop npc1 if IsCpo(i1) present (rcpo-1 absorb)
      const Z = split(cur);
      const iNpc = Z.findIndex((x) => kk(x) === kk(npc1));
      const is = `IsCpo(${isI ? 'i_1' : 'j_1'};${npc.includes('r_10') ? 'r_10' : 'r_20'})`;
      // bring Is before nPc and soft drop nPc
      const W = Z.slice();
      W.splice(iNpc, 1);
      console.log('drop absorbed nPc', hop(cur, join(W)));
      if (hop(cur, join(W))) {
        cur = fp(join(W));
        out.push(cur);
      }
    } else cur = c;
  }
}

console.log('final', split(cur).join(' | '));
console.log(
  'diff',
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

if (hop(cur, GOAL)) {
  out.push(GOAL);
  cur = GOAL;
  console.log('at GOAL');
}

let fails = 0;
for (let i = 0; i < out.length - 1; i++) {
  if (!hop(out[i]!, out[i + 1]!)) fails++;
}
console.log('fails', fails, 'n', out.length);

fs.writeFileSync(
  'engine/scripts/ch27-83-full.json',
  JSON.stringify({ steps: out, cur }, null, 2)
);
