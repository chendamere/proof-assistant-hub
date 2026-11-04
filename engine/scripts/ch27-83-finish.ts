import { just, fingerprint as fp, ensure, dumpFails } from './ch27-lab';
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

const { steps, cur: start } = JSON.parse(
  fs.readFileSync('engine/scripts/ch27-83-with-pne.json', 'utf8')
) as { steps: string[]; cur: string };

const GOAL = fp(
  ',IsCpo(i_1;r_10),IsCpo(j_1;r_10),IsCpo(i_1;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,i_1 \\Ps i_2,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),r_1 \\Pne r_2,'
);

let cur = start;
const out = [...steps];

console.log('cur->GOAL direct', hop(cur, GOAL));
console.log(
  'minimal rev5',
  hop(
    fp(',IsCpo(i_1;r_10),IsCpo(i_2;r_10),'),
    fp(',IsCpo(i_1;r_10),i_2 \\nPc r_10,')
  )
);
console.log(
  'rev5 either order',
  hop(
    fp(',IsCpo(i_2;r_10),IsCpo(i_1;r_10),'),
    fp(',i_2 \\nPc r_10,IsCpo(i_1;r_10),')
  )
);

// Drop each extra IsCpo via rev rcpo-5 when is1 before is2
function dropIs2(i1: string, i2: string, r: string) {
  const is1 = `IsCpo(${i1};${r})`;
  const is2 = `IsCpo(${i2};${r})`;
  const npc2 = `${i2} \\nPc ${r}`;
  // Bubble until is1 and is2 adjacent with is1 first
  for (let g = 0; g < 80; g++) {
    const A = split(cur);
    const a = A.findIndex((x) => kk(x) === kk(is1));
    const b = A.findIndex((x) => kk(x) === kk(is2));
    if (a < 0) throw new Error('no ' + is1);
    if (b < 0) {
      console.log('already dropped', is2);
      return;
    }
    if (a + 1 === b) break;
    if (b + 1 === a) {
      const n = trySwap(cur, b);
      if (n) {
        cur = n;
        out.push(cur);
        continue;
      }
      // can't swap — unfold between? they're adjacent. Try replace is2 anyway
      break;
    }
    // move is2 toward is1
    const si = b > a ? b - 1 : b;
    const n = trySwap(cur, si);
    if (n) {
      cur = n;
      out.push(cur);
      continue;
    }
    // move is1 toward is2
    const si2 = a > b ? a - 1 : a;
    const n2 = trySwap(cur, si2);
    if (n2) {
      cur = n2;
      out.push(cur);
      continue;
    }
    throw new Error('cannot adj ' + is1 + ' ' + is2);
  }
  const A = split(cur);
  const b = A.findIndex((x) => kk(x) === kk(is2));
  const B = A.slice();
  B[b!] = npc2;
  if (!hop(cur, join(B))) {
    // try with is2 before is1
    console.log('rev5 fail order', split(cur).filter((x) => x.startsWith('IsCpo')).join(', '));
    throw new Error('rev5 ' + is2);
  }
  cur = fp(join(B));
  out.push(cur);
  console.log('dropped', is2);
}

for (const [a, b, r] of [
  ['i_1', 'i_2', 'r_10'],
  ['j_1', 'j_2', 'r_10'],
  ['i_1', 'i_2', 'r_20'],
  ['j_1', 'j_2', 'r_20'],
] as const) {
  dropIs2(a, b, r);
}

// Drop nPcs: soft absorb if we soft-add matching IsCpo then... 
// Try IsCpo(i2) soft from nPc, then soft-drop both? 
// Soft drop nPc with IsCpo(same): IsCpo(i2)+i2 nPc → IsCpo via soft absorb of nPc
// We don't have IsCpo(i2). Soft from nPc to IsCpo first, then soft IsCpo to nothing?

for (const npc of [
  'i_2 \\nPc r_10',
  'j_2 \\nPc r_10',
  'i_2 \\nPc r_20',
  'j_2 \\nPc r_20',
]) {
  const A = split(cur);
  const idx = A.findIndex((x) => kk(x) === kk(npc));
  if (idx < 0) continue;
  const m = npc.match(/^(.+) \\nPc (.+)$/)!;
  const is = `IsCpo(${m[1]!.trim()};${m[2]!.trim()})`;
  // soft nPc -> IsCpo
  const B = A.slice();
  B[idx] = is;
  if (hop(cur, join(B))) {
    cur = fp(join(B));
    out.push(cur);
    console.log('nPc->Is', is);
    // now soft drop Is entirely?
    const C = split(cur);
    const i = C.findIndex((x) => kk(x) === kk(is));
    const D = C.slice();
    D.splice(i, 1);
    if (hop(cur, join(D))) {
      cur = fp(join(D));
      out.push(cur);
      console.log('drop Is', is);
      continue;
    }
    // soft Is -> nPc then we're stuck again; try drop with Rcpo soft to Pus then drop
    console.log('cannot drop Is after restore', is);
  } else {
    // just drop nPc
    const C = A.slice();
    C.splice(idx, 1);
    if (hop(cur, join(C))) {
      cur = fp(join(C));
      out.push(cur);
      console.log('drop nPc', npc);
    } else console.log('stuck nPc', npc);
  }
}

console.log('->GOAL', hop(cur, GOAL));
if (hop(cur, GOAL)) {
  cur = GOAL;
  out.push(cur);
}

// Same multiset reorder
function msEq(a: string, b: string) {
  const ca = new Map<string, number>(),
    cb = new Map<string, number>();
  split(a).forEach((x) => ca.set(kk(x), (ca.get(kk(x)) ?? 0) + 1));
  split(b).forEach((x) => cb.set(kk(x), (cb.get(kk(x)) ?? 0) + 1));
  if (ca.size !== cb.size) return false;
  for (const [k, n] of ca) if (cb.get(k) !== n) return false;
  return true;
}
console.log('same ms as GOAL', msEq(cur, GOAL));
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

let fails = 0;
for (let i = 0; i < out.length - 1; i++) {
  if (!hop(out[i]!, out[i + 1]!)) fails++;
}
console.log('path fails', fails, 'n', out.length, 'atGOAL', fp(cur) === GOAL);

fs.writeFileSync(
  'engine/scripts/ch27-83-full.json',
  JSON.stringify({ steps: out, cur }, null, 2)
);
void dumpFails;
