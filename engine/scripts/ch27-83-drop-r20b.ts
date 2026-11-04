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

let cur = start;
const out = [...steps];

function rev5(is1: string, is2: string, npc2: string) {
  const A = split(cur);
  const a = A.findIndex((x) => kk(x) === kk(is1));
  const b = A.findIndex((x) => kk(x) === kk(is2));
  if (b < 0) return;
  if (a + 1 !== b) throw new Error(`not adj ${a} ${b}`);
  const B = A.slice();
  B[b] = npc2;
  if (!hop(cur, join(B))) throw new Error('rev5');
  cur = fp(join(B));
  out.push(cur);
  console.log('dropped', is2);
}

// --- r10 drops (known working) ---
{
  const A = split(cur);
  const b = A.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_10)'));
  const C = A.slice();
  const is2 = C[b]!;
  C.splice(b, 1);
  const a2 = C.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  C.splice(a2 + 1, 0, is2);
  if (!hop(cur, join(C))) throw new Error('3hop i');
  cur = fp(join(C));
  out.push(cur);
  rev5('IsCpo(i_1;r_10)', 'IsCpo(i_2;r_10)', 'i_2 \\nPc r_10');
}
// j2 r10: move next to j1
{
  for (let g = 0; g < 40; g++) {
    const A = split(cur);
    const a = A.findIndex((x) => kk(x) === kk('IsCpo(j_1;r_10)'));
    const b = A.findIndex((x) => kk(x) === kk('IsCpo(j_2;r_10)'));
    if (a + 1 === b) break;
    if (b < 0) break;
    if (b === a - 1) {
      const n = trySwap(cur, b);
      if (!n) throw new Error('j swap');
      cur = n;
      out.push(cur);
      continue;
    }
    const si = b > a ? b - 1 : b;
    const n = trySwap(cur, si);
    if (!n) throw new Error('j move ' + A[si + (b > a ? 0 : 1)]);
    cur = n;
    out.push(cur);
  }
  rev5('IsCpo(j_1;r_10)', 'IsCpo(j_2;r_10)', 'j_2 \\nPc r_10');
}

console.log('after r10', split(cur).join(' | '));

// --- r20: park r2 Ps away from between is1 and is2 ---
// Move r2 Ps r20 to the far right (before Rcpos)
{
  for (let g = 0; g < 40; g++) {
    const A = split(cur);
    const iPs = A.findIndex((x) => kk(x) === kk('r_2 \\Ps r_20'));
    const iRc = A.findIndex((x) => x.startsWith('Rcpo'));
    if (iPs < 0) break;
    if (iRc >= 0 && iPs + 1 === iRc) break;
    if (iPs + 1 >= A.length) break;
    const n = trySwap(cur, iPs);
    if (!n) {
      console.log('Ps stuck at', A[iPs + 1]);
      // unfold?
      break;
    }
    cur = n;
    out.push(cur);
  }
}
console.log('after park Ps', split(cur).join(' | '));

// Now splice is2 after is1 for r20
{
  const A = split(cur);
  const b = A.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_20)'));
  const C = A.slice();
  const is2 = C[b]!;
  C.splice(b, 1);
  const a2 = C.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_20)'));
  C.splice(a2 + 1, 0, is2);
  console.log('splice i2 r20', hop(cur, join(C)));
  if (!hop(cur, join(C))) throw new Error('splice i2 r20');
  cur = fp(join(C));
  out.push(cur);
  rev5('IsCpo(i_1;r_20)', 'IsCpo(i_2;r_20)', 'i_2 \\nPc r_20');
}
{
  const A = split(cur);
  const b = A.findIndex((x) => kk(x) === kk('IsCpo(j_2;r_20)'));
  const C = A.slice();
  const is2 = C[b]!;
  C.splice(b, 1);
  const a2 = C.findIndex((x) => kk(x) === kk('IsCpo(j_1;r_20)'));
  C.splice(a2 + 1, 0, is2);
  console.log('splice j2 r20', hop(cur, join(C)));
  if (!hop(cur, join(C))) {
    // stepwise
    for (let g = 0; g < 40; g++) {
      const X = split(cur);
      const a = X.findIndex((x) => kk(x) === kk('IsCpo(j_1;r_20)'));
      const bb = X.findIndex((x) => kk(x) === kk('IsCpo(j_2;r_20)'));
      if (a + 1 === bb) break;
      const si = bb > a ? bb - 1 : bb;
      const n = trySwap(cur, si);
      if (!n) throw new Error('j2 r20 move');
      cur = n;
      out.push(cur);
    }
  } else {
    cur = fp(join(C));
    out.push(cur);
  }
  rev5('IsCpo(j_1;r_20)', 'IsCpo(j_2;r_20)', 'j_2 \\nPc r_20');
}

console.log('after all drops', split(cur).join(' | '));

const GOAL = fp(
  ',IsCpo(i_1;r_10),IsCpo(j_1;r_10),IsCpo(i_1;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,i_1 \\Ps i_2,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),r_1 \\Pne r_2,'
);

// 111fwd nPcs to i1/j1 then soft-drop
for (const [npc2, ps, npc1] of [
  ['i_2 \\nPc r_10', 'i_1 \\Ps i_2', 'i_1 \\nPc r_10'],
  ['j_2 \\nPc r_10', 'j_1 \\Ps j_2', 'j_1 \\nPc r_10'],
  ['i_2 \\nPc r_20', 'i_1 \\Ps i_2', 'i_1 \\nPc r_20'],
  ['j_2 \\nPc r_20', 'j_1 \\Ps j_2', 'j_1 \\nPc r_20'],
] as const) {
  if (!split(cur).some((x) => kk(x) === kk(npc2))) continue;
  // bring Ps before npc2
  for (let g = 0; g < 50; g++) {
    const A = split(cur);
    const iPs = A.findIndex((x) => kk(x) === kk(ps));
    const iN = A.findIndex((x) => kk(x) === kk(npc2));
    if (iPs + 1 === iN) break;
    if (iN + 1 === iPs) {
      const n = trySwap(cur, iN);
      if (!n) throw new Error('swap ps');
      cur = n;
      out.push(cur);
      break;
    }
    const si = iN > iPs ? iN - 1 : iPs;
    const n = trySwap(cur, iN > iPs ? iN - 1 : iPs);
    if (!n) {
      // move Ps
      const n2 = trySwap(cur, iPs > iN ? iPs - 1 : iPs);
      if (!n2) throw new Error('111 bubble ' + npc2);
      cur = n2;
      out.push(cur);
      continue;
    }
    cur = n;
    out.push(cur);
  }
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk(npc2));
  const B = A.slice();
  B[iN!] = npc1;
  console.log('111', npc2, hop(cur, join(B)));
  if (!hop(cur, join(B))) continue;
  cur = fp(join(B));
  out.push(cur);
  // soft drop npc1 beside IsCpo same
  const is = `IsCpo(${npc1.split(' ')[0]};${npc1.includes('r_10') ? 'r_10' : 'r_20'})`;
  // Actually npc1 is "i_1 \nPc r_10" — soft drop with IsCpo(i1;r10)
  for (let g = 0; g < 30; g++) {
    const X = split(cur);
    const iIs = X.findIndex((x) => kk(x) === kk(is));
    const iNpc = X.findIndex((x) => kk(x) === kk(npc1));
    if (iIs < 0 || iNpc < 0) break;
    if (iIs + 1 === iNpc || iNpc + 1 === iIs) {
      const Y = X.slice();
      Y.splice(iNpc, 1);
      console.log('soft drop', npc1, hop(cur, join(Y)));
      if (hop(cur, join(Y))) {
        cur = fp(join(Y));
        out.push(cur);
      }
      break;
    }
    const si = iNpc > iIs ? iNpc - 1 : iNpc;
    const n = trySwap(cur, si);
    if (!n) break;
    cur = n;
    out.push(cur);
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
}
let fails = 0;
for (let i = 0; i < out.length - 1; i++) if (!hop(out[i]!, out[i + 1]!)) fails++;
console.log('fails', fails, 'n', out.length, 'GOAL', fp(cur) === GOAL);
fs.writeFileSync(
  'engine/scripts/ch27-83-full.json',
  JSON.stringify({ steps: out, cur }, null, 2)
);
