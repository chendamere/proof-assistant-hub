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
function parseIsCpo(tok: string) {
  const m = tok.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
  return m ? { i: m[1]!.trim(), r: m[2]!.trim() } : null;
}

const thm = 81;
const hyp = hypFor(thm, 0);
let steps = stepsFor(thm, 'then', 0).map(fp);
const fi = steps.findIndex((_, i) => i + 1 < steps.length && !just(thm, steps[i]!, steps[i + 1]!, hyp));
const R = steps[fi + 1]!;
const path: string[] = [];
let cur = steps[fi]!;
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
    if (!go(join(n))) throw new Error('rev');
  }
}

// unfold all IsCpo on cur and target
const unfoldAll = (expr: string) => {
  let A = split(expr);
  for (let i = 0; i < A.length; ) {
    const p = parseIsCpo(A[i]!);
    if (p) {
      A.splice(i, 1, `${p.i} \\nPc ${p.r}`, `${p.r} \\Pu`);
      i += 2;
    } else i++;
  }
  return join(A);
};
while (split(cur).some((x) => parseIsCpo(x))) {
  const A = split(cur);
  const i = A.findIndex((x) => parseIsCpo(x));
  const p = parseIsCpo(A[i]!)!;
  const n = A.slice();
  n.splice(i, 1, `${p.i} \\nPc ${p.r}`, `${p.r} \\Pu`);
  if (!go(join(n))) throw new Error('unfold');
}
const UR = unfoldAll(R);
// greedy cur -> UR
for (let g = 0; g < 100 && fp(cur) !== fp(UR); g++) {
  const A = split(cur);
  const B = split(UR);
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
    if (just(thm, cur, UR, hyp)) go(UR);
    else {
      console.log('stuck before fold', split(cur).map(kk).join(' | '));
      console.log('want UR', split(UR).map(kk).join(' | '));
    }
    break;
  }
}
console.log('atUR', fp(cur) === fp(UR));

// fold to match R IsCpos
for (const tok of split(R)) {
  const p = parseIsCpo(tok);
  if (!p) continue;
  let guard = 0;
  while (guard++ < 50) {
    if (split(cur).some((x) => kk(x) === kk(tok))) break;
    const A = split(cur);
    const a = A.map(kk);
    const i1 = a.indexOf(`${kk(p.i)}\\nPc${kk(p.r)}`);
    const i2 = a.indexOf(`${kk(p.r)}\\Pu`);
    if (i1 < 0 || i2 < 0) {
      console.log('fold missing', p);
      break;
    }
    if (Math.abs(i1 - i2) === 1) {
      const lo = Math.min(i1, i2);
      const n = A.slice();
      n.splice(lo, 2, `IsCpo(${p.i};${p.r})`);
      if (!go(join(n))) throw new Error('fold');
      break;
    }
    if (i1 < i2) {
      const n = A.slice();
      [n[i1], n[i1 + 1]] = [n[i1 + 1]!, n[i1]!];
      if (!go(join(n))) throw new Error('fold bubble');
    } else {
      const n = A.slice();
      [n[i1 - 1], n[i1]] = [n[i1]!, n[i1 - 1]!];
      if (!go(join(n))) throw new Error('fold bubble2');
    }
  }
}

for (let g = 0; g < 40 && fp(cur) !== fp(R); g++) {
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
  const bak = JSON.parse(fs.readFileSync('engine/scripts/ch27-80-83-backup.json', 'utf8'));
  bak['81:then:0'] = steps;
  fs.writeFileSync('engine/scripts/ch27-80-83-backup.json', JSON.stringify(bak, null, 2));
  console.log('dump', dumpFails(thm, 'then', 0));
}
