import { just, hypFor, fingerprint as fp, ensure, stepsFor, checkPath } from './ch27-lab';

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
// Use ORIGINAL steps from re-extract mindset - current JSON may be patched
// Rebuild verified path
const L0 =
  ',i_1 \\nPu,\\In \\Ps i_1,IsCpo(i_1;r_10),IsCpo(i_2;r_20),i_1 \\nPc r_20,i_2 \\nPc r_10,r_10 \\nPc r_20,r_1 \\Pc r_10,r_2 \\Pc r_20,i_1 \\Pne i_2,r_1 \\Pne r_2,Rcpo(i_1;r_10),Rcpo(i_2;r_20),';
const R =
  ',\\In \\Ps i_1,IsCpo(i_1;r_10),IsCpo(i_2;r_20),i_1 \\nPc r_20,i_2 \\nPc r_10,r_10 \\nPc r_20,r_1 \\Pc r_10,r_2 \\Pc r_20,i_1 \\Pne i_2,r_1 \\Pne r_2,i_1 \\nPu,Rcpo(i_1;r_10),Rcpo(i_2;r_20),';

const path = [L0];
let cur = L0;
function go(next: string) {
  const h = just(thm, cur, next, hyp);
  if (!h) {
    console.log('FAIL', fp(next).slice(0, 80));
    return false;
  }
  cur = fp(next);
  path.push(cur);
  return true;
}

const mids = [
  ',i_1 \\nPu,IsCpo(i_1;r_10),\\In \\Ps i_1,IsCpo(i_2;r_20),i_1 \\nPc r_20,i_2 \\nPc r_10,r_10 \\nPc r_20,r_1 \\Pc r_10,r_2 \\Pc r_20,i_1 \\Pne i_2,r_1 \\Pne r_2,Rcpo(i_1;r_10),Rcpo(i_2;r_20),',
  ',IsCpo(i_1;r_10),i_1 \\nPu,\\In \\Ps i_1,IsCpo(i_2;r_20),i_1 \\nPc r_20,i_2 \\nPc r_10,r_10 \\nPc r_20,r_1 \\Pc r_10,r_2 \\Pc r_20,i_1 \\Pne i_2,r_1 \\Pne r_2,Rcpo(i_1;r_10),Rcpo(i_2;r_20),',
  ',IsCpo(i_1;r_10),\\In \\Ps i_1,i_1 \\nPu,IsCpo(i_2;r_20),i_1 \\nPc r_20,i_2 \\nPc r_10,r_10 \\nPc r_20,r_1 \\Pc r_10,r_2 \\Pc r_20,i_1 \\Pne i_2,r_1 \\Pne r_2,Rcpo(i_1;r_10),Rcpo(i_2;r_20),',
  ',\\In \\Ps i_1,IsCpo(i_1;r_10),i_1 \\nPu,IsCpo(i_2;r_20),i_1 \\nPc r_20,i_2 \\nPc r_10,r_10 \\nPc r_20,r_1 \\Pc r_10,r_2 \\Pc r_20,i_1 \\Pne i_2,r_1 \\Pne r_2,Rcpo(i_1;r_10),Rcpo(i_2;r_20),',
];
for (const m of mids) if (!go(m)) break;
while (true) {
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('i_1 \\nPu'));
  if (i < 0 || i + 1 >= A.length || /^Rcpo/.test(A[i + 1]!)) break;
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  if (!go(join(n))) break;
}
console.log('match', fp(cur) === fp(R), 'len', path.length);
checkPath(thm, [...path, R], true, hyp);

// Now probe fail 2->3 from original
import fs from 'fs';
const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
const key = Object.keys(ind.proofs).find((k: string) => k.startsWith('Recursive_Function_Rcpo::82::'))!;
const steps = ind.proofs[key][0].then;
// find first fail
for (let i = 0; i < steps.length - 1; i++) {
  if (!just(thm, steps[i], steps[i + 1], hyp)) {
    console.log('\nfirst fail', i);
    const A = split(steps[i]).map(kk);
    const B = split(steps[i + 1]).map(kk);
    const ca = new Map<string, number>(),
      cb = new Map<string, number>();
    for (const x of A) ca.set(x, (ca.get(x) ?? 0) + 1);
    for (const x of B) cb.set(x, (cb.get(x) ?? 0) + 1);
    for (const [k, n] of ca) if ((cb.get(k) ?? 0) < n) console.log('drop', k, n - (cb.get(k) ?? 0));
    for (const [k, n] of cb) if ((ca.get(k) ?? 0) < n) console.log('add', k, n - (ca.get(k) ?? 0));
    console.log('same multiset?', [...ca].every(([k, n]) => cb.get(k) === n) && ca.size === cb.size);
    break;
  }
}
