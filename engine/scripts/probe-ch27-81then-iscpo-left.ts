import { just, stepsFor, hypFor, fingerprint as fp, ensure, dumpFails } from './ch27-lab';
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
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');

const thm = 81;
const hyp = hypFor(thm, 0);
let steps = stepsFor(thm, 'then', 0).map(fp);
let fi = steps.findIndex((_, i) => i + 1 < steps.length && !just(thm, steps[i]!, steps[i + 1]!, hyp));
const L = steps[fi]!,
  R = steps[fi + 1]!;
const path: string[] = [];
let cur = L;
const go = (next: string) => {
  if (!just(thm, cur, next, hyp)) return false;
  cur = fp(next);
  path.push(cur);
  return true;
};

// reverse nsiin
{
  const A = split(cur);
  const iOn = A.findIndex((x) => kk(x) === kk('r_1 \\On'));
  const iIn = A.findIndex((x) => /^\\In\s+\\Pn/.test(x));
  if (iOn >= 0 && iIn === iOn + 1) {
    const n = A.slice();
    n.splice(iOn, 2, '\\In \\Ps r_1', 'r_1 \\On');
    if (!go(join(n))) throw new Error('rev nsiin');
  }
}

// Bubble IsCpo left until next to In
for (let g = 0; g < 30; g++) {
  const A = split(cur);
  const iIn = A.findIndex((x) => /^\\In\s+\\Ps/.test(x));
  const iIs = A.findIndex((x) => /^IsCpo\(/.test(x));
  if (iIn < 0 || iIs < 0 || iIs === iIn + 1) break;
  if (iIs < iIn) break;
  const n = A.slice();
  [n[iIs - 1], n[iIs]] = [n[iIs]!, n[iIs - 1]!];
  if (!go(join(n))) {
    console.log('IsCpo left blocked by', kk(A[iIs - 1]!));
    break;
  }
  console.log('IsCpo left past', kk(A[iIs - 1]!));
}

// then greedy
for (let g = 0; g < 80 && fp(cur) !== fp(R); g++) {
  const A = split(cur);
  const B = split(R);
  const pos = new Map<string, number[]>();
  B.forEach((tok, i) => {
    const k = kk(tok);
    if (!pos.has(k)) pos.set(k, []);
    pos.get(k)!.push(i);
  });
  const used = new Map<string, number>();
  let swapped = false;
  for (let i = 0; i + 1 < A.length; i++) {
    const k0 = kk(A[i]!),
      k1 = kk(A[i + 1]!);
    const u0 = used.get(k0) ?? 0;
    const p0 = pos.get(k0)?.[u0];
    const p1 = pos.get(k1)?.[used.get(k1) ?? 0];
    used.set(k0, u0 + 1);
    if (p0 == null || p1 == null || p0 <= p1) continue;
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    if (!just(thm, cur, join(n), hyp)) continue;
    go(join(n));
    swapped = true;
    break;
  }
  if (!swapped) {
    if (just(thm, cur, R, hyp)) go(R);
    else console.log('stuck', split(cur).map(kk).join(' | '));
    break;
  }
}
console.log('atR', fp(cur) === fp(R), 'mids', path.length);
if (fp(cur) === fp(R)) {
  steps.splice(fi + 1, 0, ...path.filter((p) => fp(p) !== fp(R)));
  const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
  const key = Object.keys(ind.proofs).find((k: string) =>
    k.startsWith('Recursive_Function_Rcpo::81::')
  )!;
  ind.proofs[key][0].then = steps;
  fs.writeFileSync('public/induction-display.json', JSON.stringify(ind, null, 2));
  // TeX sync via clear2 helper — call sync script
  console.log('dump', dumpFails(thm, 'then', 0));
}
