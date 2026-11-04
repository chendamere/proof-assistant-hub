import { just, hypFor, fingerprint as fp, ensure, stepsFor } from './ch27-lab';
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
const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
const key = Object.keys(ind.proofs).find((k: string) => k.startsWith('Recursive_Function_Rcpo::82::'))!;
const steps = ind.proofs[key][0].then.map(fp);

const fails: number[] = [];
for (let i = 0; i < steps.length - 1; i++) {
  if (!just(thm, steps[i], steps[i + 1], hyp)) fails.push(i);
}
console.log('fails', fails);

function ms(A: string[], B: string[]) {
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

for (const i of fails.slice(0, 4)) {
  console.log('\n====', i, '====');
  const L = steps[i],
    R = steps[i + 1];
  console.log('L', split(L).map(kk).join(' | '));
  console.log('R', split(R).map(kk).join(' | '));
  console.log(ms(split(L), split(R)));

  // list which adjacent swaps work on L
  const A = split(L);
  const legal: string[] = [];
  for (let j = 0; j + 1 < A.length; j++) {
    const n = A.slice();
    [n[j], n[j + 1]] = [n[j + 1]!, n[j]!];
    const h = just(thm, L, join(n), hyp);
    if (h) legal.push(`${j}:${kk(A[j]!)}<->${kk(A[j + 1]!)}=${h}`);
  }
  console.log('legal swaps', legal.length, legal.slice(0, 15).join('\n  '));

  // Try null each Rcpo
  for (const tok of A.filter((x) => /^Rcpo/.test(x))) {
    const n = A.slice();
    n[n.findIndex((x) => kk(x) === kk(tok))] = '\\sim';
    const h = just(thm, L, join(n), hyp);
    console.log('null', kk(tok), h ?? 'FAIL');
  }
  // Try swap IsCpo with adjacent Rcpo
  for (let j = 0; j + 1 < A.length; j++) {
    if (/^IsCpo/.test(A[j]!) && /^Rcpo/.test(A[j + 1]!)) {
      const n = A.slice();
      [n[j], n[j + 1]] = [n[j + 1]!, n[j]!];
      console.log('IsCpo<->Rcpo', just(thm, L, join(n), hyp));
    }
    if (/^Rcpo/.test(A[j]!) && /^IsCpo/.test(A[j + 1]!)) {
      const n = A.slice();
      [n[j], n[j + 1]] = [n[j + 1]!, n[j]!];
      console.log('Rcpo<->IsCpo', just(thm, L, join(n), hyp));
    }
  }
}
