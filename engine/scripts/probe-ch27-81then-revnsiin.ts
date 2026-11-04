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
let fi = -1;
for (let i = 0; i + 1 < steps.length; i++) {
  if (!just(thm, steps[i]!, steps[i + 1]!, hyp)) {
    fi = i;
    break;
  }
}
console.log('fail idx', fi);
const L = steps[fi]!,
  R = steps[fi + 1]!;
const path: string[] = [];
let cur = L;
const go = (next: string) => {
  const h = just(thm, cur, next, hyp);
  console.log(h ?? 'FAIL', fp(next).slice(0, 80));
  if (!h) return false;
  cur = fp(next);
  path.push(cur);
  return true;
};

// reverse nsiin: i On, In Pn i → In Ps i, i On
{
  const A = split(cur);
  const iOn = A.findIndex((x) => kk(x) === kk('r_1 \\On'));
  const iIn = A.findIndex((x) => /^\\In\s+\\Pn/.test(x));
  console.log('iOn', iOn, 'iIn', iIn);
  if (iOn >= 0 && iIn === iOn + 1) {
    const n = A.slice();
    n.splice(iOn, 2, '\\In \\Ps r_1', 'r_1 \\On');
    if (!go(join(n))) process.exit(1);
  } else if (iIn >= 0 && iOn === iIn + 1) {
    // already In then On — try convert in place via reverse with On left first
    const n = A.slice();
    [n[iIn], n[iOn]] = [n[iOn]!, n[iIn]!];
    if (!go(join(n))) process.exit(1);
    const B = split(cur);
    const jOn = B.findIndex((x) => kk(x) === kk('r_1 \\On'));
    const jIn = B.findIndex((x) => /^\\In\s+\\Pn/.test(x));
    const n2 = B.slice();
    n2.splice(jOn, 2, '\\In \\Ps r_1', 'r_1 \\On');
    if (!go(join(n2))) process.exit(1);
  }
}

// greedy to R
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
    else {
      console.log('stuck', split(cur).map(kk).join(' | '));
      console.log('want', split(R).map(kk).join(' | '));
    }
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
  console.log('dump', dumpFails(thm, 'then', 0));
}
