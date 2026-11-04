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

console.log(
  'is2 past Ps',
  hop(fp(',IsCpo(i_2;r_10),r_1 \\Ps r_10,'), fp(',r_1 \\Ps r_10,IsCpo(i_2;r_10),'))
);
console.log(
  'is2 past Ps to after is1',
  hop(
    fp(',IsCpo(i_2;r_10),r_1 \\Ps r_10,IsCpo(i_1;r_10),'),
    fp(',r_1 \\Ps r_10,IsCpo(i_1;r_10),IsCpo(i_2;r_10),')
  )
);
console.log(
  'rev5',
  hop(
    fp(',r_1 \\Ps r_10,IsCpo(i_1;r_10),IsCpo(i_2;r_10),'),
    fp(',r_1 \\Ps r_10,IsCpo(i_1;r_10),i_2 \\nPc r_10,')
  )
);

const { cur: start, steps } = JSON.parse(
  fs.readFileSync('engine/scripts/ch27-83-with-pne.json', 'utf8')
) as { cur: string; steps: string[] };

let cur = start;
const out = [...steps];

function dropPair(i1: string, i2: string, r: string) {
  const is1 = `IsCpo(${i1};${r})`;
  const is2 = `IsCpo(${i2};${r})`;
  const npc2 = `${i2} \\nPc ${r}`;
  // Move is2 right until just after is1
  for (let g = 0; g < 60; g++) {
    const A = split(cur);
    const a = A.findIndex((x) => kk(x) === kk(is1));
    const b = A.findIndex((x) => kk(x) === kk(is2));
    if (b < 0) {
      console.log('gone', is2);
      return;
    }
    if (a + 1 === b) break;
    // move is2 toward after is1
    if (b < a) {
      const n = trySwap(cur, b);
      if (!n) throw new Error('is2 right past ' + A[b + 1]);
      cur = n;
      out.push(cur);
    } else {
      // b > a+1: move is2 left
      const n = trySwap(cur, b - 1);
      if (!n) throw new Error('is2 left past ' + A[b - 1]);
      cur = n;
      out.push(cur);
    }
  }
  const A = split(cur);
  const b = A.findIndex((x) => kk(x) === kk(is2));
  const B = A.slice();
  B[b!] = npc2;
  if (!hop(cur, join(B))) throw new Error('rev5 ' + is2);
  cur = fp(join(B));
  out.push(cur);
  console.log('ok', is2);
}

dropPair('i_1', 'i_2', 'r_10');
dropPair('j_1', 'j_2', 'r_10');
dropPair('i_1', 'i_2', 'r_20');
dropPair('j_1', 'j_2', 'r_20');

console.log('after drops', split(cur).join(' | '));

// Drop nPcs via soft: convert to IsCpo then soft-null? Or absorb
// Try soft drop each nPc when we create IsCpo temporarily from soft1 then use rcpo soft with Rcpo to Pus and drop
for (const npc of [...split(cur)].filter((x) => /\\nPc/.test(x) && !kk(x).includes('r_10\\nPcr_20'))) {
  // keep r10 nPc r20
  if (kk(npc) === kk('r_10 \\nPc r_20')) continue;
  const A = split(cur);
  const idx = A.findIndex((x) => kk(x) === kk(npc));
  if (idx < 0) continue;
  const B = A.slice();
  B.splice(idx, 1);
  const j = hop(cur, join(B));
  console.log('drop', npc, j);
  if (j) {
    cur = fp(join(B));
    out.push(cur);
  }
}

const GOAL = fp(
  ',IsCpo(i_1;r_10),IsCpo(j_1;r_10),IsCpo(i_1;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,i_1 \\Ps i_2,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),r_1 \\Pne r_2,'
);
console.log('->GOAL', hop(cur, GOAL));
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

fs.writeFileSync(
  'engine/scripts/ch27-83-full.json',
  JSON.stringify({ steps: out, cur }, null, 2)
);
console.log('n', out.length);
