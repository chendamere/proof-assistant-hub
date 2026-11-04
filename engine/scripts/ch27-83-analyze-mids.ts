import { fingerprint as fp, ensure, stepsFor, just } from './ch27-lab';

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
const kk = (x: string) => x.replace(/\s+/g, '');
function msDiff(A: string[], B: string[]) {
  const ca = new Map<string, number>(),
    cb = new Map<string, number>();
  A.forEach((x) => ca.set(kk(x), (ca.get(kk(x)) ?? 0) + 1));
  B.forEach((x) => cb.set(kk(x), (cb.get(kk(x)) ?? 0) + 1));
  const drop: string[] = [],
    add: string[] = [];
  for (const [k, n] of ca) for (let i = 0; i < n - (cb.get(k) ?? 0); i++) drop.push(k);
  for (const [k, n] of cb) for (let i = 0; i < n - (ca.get(k) ?? 0); i++) add.push(k);
  return { drop, add };
}

const flat = stepsFor(83, 'flat').map(fp);

for (const i of [5, 6, 18, 19, 22, 23, 45, 46, 47, 48]) {
  if (i >= flat.length) continue;
  console.log(`\n=== FLAT[${i}] (${split(flat[i]!).length} atoms) ===`);
  if (i + 1 < flat.length) {
    console.log('diff to next', msDiff(split(flat[i]!), split(flat[i + 1]!)));
    console.log('hop', just(83, flat[i]!, flat[i + 1]!));
  }
}

// Can we hop from our TARGET8-ish to flat[6]?
import fs from 'fs';
const { cur } = JSON.parse(fs.readFileSync('engine/scripts/ch27-83-prefix.json', 'utf8'));
console.log('\nprefix cur -> flat[6]', just(83, cur, flat[6]!));
console.log('diff cur->flat6', msDiff(split(cur), split(flat[6]!)));
console.log('diff cur->flat1', msDiff(split(cur), split(flat[1]!)));
console.log('cur->flat1 hop', just(83, cur, flat[1]!));
