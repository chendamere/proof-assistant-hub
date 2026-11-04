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

const { steps, cur: start } = JSON.parse(
  fs.readFileSync('engine/scripts/ch27-83-with-pne.json', 'utf8')
) as { steps: string[]; cur: string };

const GOAL = fp(
  ',IsCpo(i_1;r_10),IsCpo(j_1;r_10),IsCpo(i_1;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,i_1 \\Ps i_2,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),r_1 \\Pne r_2,'
);

let cur = start;
const out = [...steps];
const go = (n: string, label: string) => {
  const j = hop(cur, n);
  console.log(label, j ?? 'FAIL');
  if (!j) return false;
  cur = fp(n);
  out.push(cur);
  return true;
};

const extras = [
  'IsCpo(i_2;r_10)',
  'IsCpo(j_2;r_10)',
  'IsCpo(i_2;r_20)',
  'IsCpo(j_2;r_20)',
];

for (const is of extras) {
  const A = split(cur);
  const idx = A.findIndex((x) => kk(x) === kk(is));
  if (idx < 0) {
    console.log('already gone', is);
    continue;
  }
  const m = is.match(/^IsCpo\(([^;]+);([^)]+)\)$/)!;
  // soft to nPc
  const B = A.slice();
  B[idx] = `${m[1]} \\nPc ${m[2]}`;
  if (go(join(B), 'Is->nPc ' + is)) continue;
  // hard drop
  const C = A.slice();
  C.splice(idx, 1);
  if (go(join(C), 'drop ' + is)) continue;
  console.log('CANNOT remove', is);
}

// Soft drop leftover nPcs for i2/j2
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
  go(join(B), 'drop ' + npc);
}

console.log('at GOAL?', fp(cur) === GOAL);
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

// Try direct hop to GOAL if same multiset
if (hop(cur, GOAL)) {
  go(GOAL, 'reorder to GOAL');
}

console.log('final', split(cur).join(' | '));
console.log('n=', out.length);

fs.writeFileSync(
  'engine/scripts/ch27-83-full.json',
  JSON.stringify({ steps: out, cur }, null, 2)
);
