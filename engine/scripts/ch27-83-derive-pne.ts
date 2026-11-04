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
  order: 'mover-target' | 'target-mover' = 'target-mover'
): string {
  let c = cur;
  for (let g = 0; g < 120; g++) {
    const A = split(c);
    const iM = A.findIndex((x) => kk(x) === kk(mover));
    const iT = A.findIndex((x) => kk(x) === kk(target));
    if (iM < 0 || iT < 0) throw new Error(`missing ${mover} / ${target}`);
    if (iM + 1 === iT) {
      if (order === 'mover-target') return c;
      const n = trySwap(c, iM);
      if (!n) throw new Error('flip');
      c = n;
      out.push(c);
      return c;
    }
    if (iT + 1 === iM) {
      if (order === 'target-mover') return c;
      const n = trySwap(c, iT);
      if (!n) throw new Error('flip');
      c = n;
      out.push(c);
      return c;
    }
    const swapIdx = iM > iT ? iM - 1 : iM;
    let n = trySwap(c, swapIdx);
    if (n) {
      c = n;
      out.push(c);
      continue;
    }
    const swapIdx2 = iT > iM ? iT - 1 : iT;
    n = trySwap(c, swapIdx2);
    if (n) {
      c = n;
      out.push(c);
      continue;
    }
    const block = iM > iT ? iM - 1 : iM + 1;
    const u = tryUnfold(c, block);
    if (u) {
      c = u;
      out.push(c);
      continue;
    }
    const block2 = iT > iM ? iT - 1 : iT + 1;
    const u2 = tryUnfold(c, block2);
    if (u2) {
      c = u2;
      out.push(c);
      continue;
    }
    throw new Error(`stuck ${mover}↔${target} at ${A[block]} / ${A[block2]}`);
  }
  throw new Error('guard');
}

/** Fold IsCpo(i;r) from adjacent nPc+Pu (any order). */
function foldIs(cur: string, out: string[], i: string, r: string): string {
  const npc = `${i} \\nPc ${r}`,
    pu = `${r} \\Pu`,
    is = `IsCpo(${i};${r})`;
  let c = moveAdjacent(cur, out, npc, pu, 'mover-target');
  // allow either order
  {
    const A = split(c);
    const i1 = A.findIndex((x) => kk(x) === kk(npc));
    const i2 = A.findIndex((x) => kk(x) === kk(pu));
    if (Math.abs(i1 - i2) !== 1) {
      c = moveAdjacent(c, out, npc, pu, 'target-mover');
    }
  }
  const A = split(c);
  const idxs = A.map((x, idx) => (kk(x) === kk(npc) || kk(x) === kk(pu) ? idx : -1)).filter(
    (x) => x >= 0
  );
  // find adjacent npc-pu pair
  let lo = -1;
  for (let a = 0; a < A.length - 1; a++) {
    const k0 = kk(A[a]!),
      k1 = kk(A[a + 1]!);
    if (
      (k0 === kk(npc) && k1 === kk(pu)) ||
      (k0 === kk(pu) && k1 === kk(npc))
    ) {
      lo = a;
      break;
    }
  }
  if (lo < 0) throw new Error('no adjacent pair for ' + is);
  const B = A.slice();
  B.splice(lo, 2, is);
  if (!hop(c, join(B))) throw new Error('fold fail ' + is);
  c = fp(join(B));
  out.push(c);
  console.log('fold', is, 'ok');
  return c;
}

const { steps: prefix } = JSON.parse(
  fs.readFileSync('engine/scripts/ch27-83-prefix.json', 'utf8')
) as { steps: string[] };

let cur = prefix[prefix.length - 1]!;
const out = [...prefix];
const go = (n: string, label: string) => {
  const j = hop(cur, n);
  console.log(label, j ?? 'FAIL');
  if (!j) throw new Error(label);
  cur = fp(n);
  out.push(cur);
};

// Park Ps, unfold i1;r10, transfer Pu
cur = moveAdjacent(cur, out, 'r_1 \\Ps r_10', 'IsCpo(i_1;r_10)', 'target-mover');
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const B = A.slice();
  B.splice(i, 1, 'i_1 \\nPc r_10', 'r_10 \\Pu');
  go(join(B), 'unfold i1;r10');
}
cur = moveAdjacent(cur, out, 'r_10 \\Pu', 'r_1 \\Ps r_10', 'target-mover');
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const B = A.slice();
  B[iPu!] = 'r_1 \\Pu';
  go(join(B), '-> r1 Pu');
}

cur = moveAdjacent(cur, out, 'r_2 \\Ps r_20', 'IsCpo(i_2;r_20)', 'target-mover');
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_20)'));
  const B = A.slice();
  B.splice(i, 1, 'i_2 \\nPc r_20', 'r_20 \\Pu');
  go(join(B), 'unfold i2;r20');
}
cur = moveAdjacent(cur, out, 'r_20 \\Pu', 'r_2 \\Ps r_20', 'target-mover');
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_20 \\Pu'));
  const B = A.slice();
  B[iPu!] = 'r_2 \\Pu';
  go(join(B), '-> r2 Pu');
}

cur = moveAdjacent(cur, out, 'r_1 \\Pu', 'r_2 \\Pu', 'mover-target');
{
  const A = split(cur);
  const i2 = A.findIndex((x) => kk(x) === kk('r_2 \\Pu'));
  const B = A.slice();
  B.splice(i2 + 1, 0, 'r_1 \\Pne r_2');
  go(join(B), 'add Pne');
}
console.log('PNE OK');

// Fold stray j IsCpos first (from unfolds during parking)
for (const [i, r] of [
  ['j_1', 'r_10'],
  ['j_2', 'r_10'],
  ['j_1', 'r_20'],
  ['j_2', 'r_20'],
] as const) {
  const npc = `${i} \\nPc ${r}`;
  const pu = `${r} \\Pu`;
  if (split(cur).some((x) => kk(x) === kk(npc)) && split(cur).some((x) => kk(x) === kk(pu))) {
    try {
      cur = foldIs(cur, out, i, r);
    } catch (e) {
      console.log('skip fold', i, r, (e as Error).message);
    }
  }
}

// Restore i1: r1 Pu -> r10 Pu, fold
cur = moveAdjacent(cur, out, 'r_1 \\Pu', 'r_1 \\Ps r_10', 'target-mover');
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_1 \\Pu'));
  const B = A.slice();
  B[iPu!] = 'r_10 \\Pu';
  go(join(B), 'r1->r10 Pu');
}
cur = foldIs(cur, out, 'i_1', 'r_10');

cur = moveAdjacent(cur, out, 'r_2 \\Pu', 'r_2 \\Ps r_20', 'target-mover');
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_2 \\Pu'));
  const B = A.slice();
  B[iPu!] = 'r_20 \\Pu';
  go(join(B), 'r2->r20 Pu');
}
cur = foldIs(cur, out, 'i_2', 'r_20');

const GOAL = fp(
  ',IsCpo(i_1;r_10),IsCpo(j_1;r_10),IsCpo(i_1;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,i_1 \\Ps i_2,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),r_1 \\Pne r_2,'
);

function msDiff(A: string[], B: string[]) {
  const ca = new Map<string, number>(),
    cb = new Map<string, number>(),
    ta = new Map<string, string>(),
    tb = new Map<string, string>();
  for (const x of A) {
    ca.set(kk(x), (ca.get(kk(x)) ?? 0) + 1);
    ta.set(kk(x), x);
  }
  for (const x of B) {
    cb.set(kk(x), (cb.get(kk(x)) ?? 0) + 1);
    tb.set(kk(x), x);
  }
  const drop: string[] = [],
    add: string[] = [];
  for (const [k, n] of ca) for (let i = 0; i < n - (cb.get(k) ?? 0); i++) drop.push(ta.get(k)!);
  for (const [k, n] of cb) for (let i = 0; i < n - (ca.get(k) ?? 0); i++) add.push(tb.get(k)!);
  return { drop, add };
}

console.log('diff GOAL', msDiff(split(cur), split(GOAL)));
console.log('final', split(cur).join(' | '));

let fails = 0;
for (let i = 0; i < out.length - 1; i++) {
  if (!hop(out[i]!, out[i + 1]!)) {
    console.log('FAIL', i);
    fails++;
  }
}
console.log('internal fails', fails, 'n=', out.length);

fs.writeFileSync(
  'engine/scripts/ch27-83-with-pne.json',
  JSON.stringify({ steps: out, cur }, null, 2)
);
