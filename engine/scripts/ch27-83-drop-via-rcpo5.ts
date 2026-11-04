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
function tryUnfold(cur: string, idx: number) {
  const A = split(cur);
  const m = A[idx]?.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
  if (!m) return null;
  const B = A.slice();
  B.splice(idx, 1, `${m[1]} \\nPc ${m[2]}`, `${m[2]} \\Pu`);
  return hop(cur, join(B)) ? fp(join(B)) : null;
}
function moveAdjacent(
  cur: string,
  out: string[],
  mover: string,
  target: string,
  order: 'mover-target' | 'target-mover'
): string {
  let c = cur;
  for (let g = 0; g < 80; g++) {
    const A = split(c);
    const iM = A.findIndex((x) => kk(x) === kk(mover));
    const iT = A.findIndex((x) => kk(x) === kk(target));
    if (iM < 0 || iT < 0) throw new Error('missing');
    if (iM + 1 === iT) {
      if (order === 'mover-target') return c;
      const n = trySwap(c, iM);
      if (!n) throw new Error('flip');
      out.push(n);
      return n;
    }
    if (iT + 1 === iM) {
      if (order === 'target-mover') return c;
      const n = trySwap(c, iT);
      if (!n) throw new Error('flip');
      out.push(n);
      return n;
    }
    const si = iM > iT ? iM - 1 : iM;
    let n = trySwap(c, si);
    if (n) {
      c = n;
      out.push(c);
      continue;
    }
    const si2 = iT > iM ? iT - 1 : iT;
    n = trySwap(c, si2);
    if (n) {
      c = n;
      out.push(c);
      continue;
    }
    const b = iM > iT ? iM - 1 : iM + 1;
    const u = tryUnfold(c, b);
    if (u) {
      c = u;
      out.push(c);
      continue;
    }
    throw new Error('stuck ' + A[b]);
  }
  throw new Error('guard');
}

const { steps, cur: start } = JSON.parse(
  fs.readFileSync('engine/scripts/ch27-83-with-pne.json', 'utf8')
) as { steps: string[]; cur: string };

const GOAL = fp(
  ',IsCpo(i_1;r_10),IsCpo(j_1;r_10),IsCpo(i_1;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,i_1 \\Ps i_2,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),r_1 \\Pne r_2,'
);

let cur = start;
const out = [...steps];

function revRcpo5(i1: string, i2: string, r: string) {
  const is1 = `IsCpo(${i1};${r})`;
  const is2 = `IsCpo(${i2};${r})`;
  const npc2 = `${i2} \\nPc ${r}`;
  // need is1 adjacent before is2
  cur = moveAdjacent(cur, out, is2, is1, 'target-mover');
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk(is2));
  const B = A.slice();
  B[i!] = npc2;
  if (!hop(cur, join(B))) throw new Error('rev rcpo5 ' + is2);
  cur = fp(join(B));
  out.push(cur);
  console.log('rev5', is2, '->', npc2);
}

// Drop i2/j2 IsCpos via reverse rcpo-5
revRcpo5('i_1', 'i_2', 'r_10');
revRcpo5('j_1', 'j_2', 'r_10');
revRcpo5('i_1', 'i_2', 'r_20');
revRcpo5('j_1', 'j_2', 'r_20');

// Soft drop nPcs: need IsCpo(i1) before nPc for soft1 drop? or beside IsCpo same i?
// Actually reverse of soft add nPc beside IsCpo - drop nPc when IsCpo present
for (const [i, r] of [
  ['i_2', 'r_10'],
  ['j_2', 'r_10'],
  ['i_2', 'r_20'],
  ['j_2', 'r_20'],
] as const) {
  const npc = `${i} \\nPc ${r}`;
  const is1 = i.startsWith('i') ? `IsCpo(i_1;${r})` : `IsCpo(j_1;${r})`;
  // soft drop: IsCpo(i1), i2 nPc → IsCpo(i1)  via reverse of soft? 
  // Or: place IsCpo before nPc and soft-drop nPc (rcpo-1 from IsCpo ~ nPc of SAME i - different i)
  // Try hard/soft drop nPc alone
  const A = split(cur);
  const idx = A.findIndex((x) => kk(x) === kk(npc));
  if (idx < 0) continue;
  // Bring matching IsCpo(i1) before nPc — for soft1 the nPc must match IsCpo's i
  // For dropping j2 nPc: use soft drop via IsCpo(j2) ~ nPc but we already converted
  // Try: IsCpo(j1) adjacent before j2 nPc, then... reverse rcpo-5 already did that.
  // Soft drop nPc: hop with IsCpo(j1) present?
  const B = A.slice();
  B.splice(idx, 1);
  if (hop(cur, join(B))) {
    cur = fp(join(B));
    out.push(cur);
    console.log('drop', npc);
    continue;
  }
  // Place is1 before npc then soft-drop npc using soft1 if same identity... won't work for different i
  // soft1 IsCpo(j1) ~ j1 nPc, not j2 nPc
  // Try undup if duplicate nPc
  console.log('cannot drop', npc, 'neighbors', A[idx - 1], A[idx + 1]);
  // Bring IsCpo(i1/j1) immediately before and try again
  cur = moveAdjacent(cur, out, npc, is1, 'target-mover');
  {
    const X = split(cur);
    const iN = X.findIndex((x) => kk(x) === kk(npc));
    const Y = X.slice();
    Y.splice(iN, 1);
    if (hop(cur, join(Y))) {
      cur = fp(join(Y));
      out.push(cur);
      console.log('drop after adj', npc);
    } else console.log('still cannot', npc);
  }
}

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
console.log('at GOAL', fp(cur) === GOAL);
console.log(split(cur).join(' | '));

let fails = 0;
for (let i = 0; i < out.length - 1; i++) {
  if (!hop(out[i]!, out[i + 1]!)) fails++;
}
console.log('fails', fails, 'n', out.length);

fs.writeFileSync(
  'engine/scripts/ch27-83-full.json',
  JSON.stringify({ steps: out, cur }, null, 2)
);
