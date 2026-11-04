import { just, hypFor, fingerprint as fp, ensure } from './ch27-lab';
import { theorems } from '../../src/data/theorems';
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

const thm = 82;
const hyp = hypFor(thm, 0);
const steps = (() => {
  const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
  const key = Object.keys(ind.proofs).find((k: string) => k.startsWith('Recursive_Function_Rcpo::82::'))!;
  return ind.proofs[key][0].then.map(fp);
})();

const fails: number[] = [];
for (let i = 0; i < steps.length - 1; i++) {
  if (!just(thm, steps[i], steps[i + 1], hyp)) fails.push(i);
}
console.log('fails', fails);

function ms(L: string, R: string) {
  const A = split(L),
    B = split(R);
  const ca = new Map<string, number>(),
    cb = new Map<string, number>();
  for (const x of A) ca.set(kk(x), (ca.get(kk(x)) ?? 0) + 1);
  for (const x of B) cb.set(kk(x), (cb.get(kk(x)) ?? 0) + 1);
  const drop: string[] = [],
    add: string[] = [];
  for (const [k, n] of ca) for (let i = 0; i < n - (cb.get(k) ?? 0); i++) drop.push(k);
  for (const [k, n] of cb) for (let i = 0; i < n - (ca.get(k) ?? 0); i++) add.push(k);
  return { drop, add };
}

// Focus fail 111 and 115
for (const i of [fails[0]!, fails[1]!, fails[2]!]) {
  console.log('\n====', i, '====');
  console.log(ms(steps[i], steps[i + 1]));
  console.log('L', split(steps[i]).map(kk).join(' | '));
  console.log('R', split(steps[i + 1]).map(kk).join(' | '));
}

// Rules that add \Pu on right without it on left
console.log('\n--- rules adding Pu ---');
for (const t of theorems) {
  const lHas = /\\Pu/.test(t.leftSide);
  const rHas = /\\Pu/.test(t.rightSide);
  if (!lHas && rHas && /rcpo|cpo|null|connectivity/.test(t.id)) {
    console.log(t.id, t.leftSide.slice(0, 70), '=>', t.rightSide.slice(0, 70));
  }
}

// Try fail 115: can we get r_10 Pu from IsCpo unfold? Already have IsCpo.
// Maybe: Cpo(r) somehow related to r Pu via function-cpo?
console.log('\n--- Cpo/Pu rules ---');
for (const t of theorems) {
  if (/Cpo\(/.test(t.leftSide + t.rightSide) && /\\Pu/.test(t.leftSide + t.rightSide) && /function-cpo|rcpo/.test(t.id)) {
    console.log(t.id, t.leftSide, '=>', t.rightSide);
  }
}
