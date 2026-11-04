import { just, fingerprint as fp, ensure, stepsFor } from './ch27-lab';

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
  return just(80, a, b, null);
}

const steps = stepsFor(80, 'base');
const L = steps[0]!,
  R = steps[1]!;
let cur = L;
const path = [fp(L)];
let guard = 0;
while (fp(cur) !== fp(R) && guard++ < 40) {
  const A = split(cur);
  const B = split(R);
  const pos = new Map<string, number[]>();
  B.forEach((g, i) => {
    const k = kk(g);
    if (!pos.has(k)) pos.set(k, []);
    pos.get(k)!.push(i);
  });
  const used = new Map<string, number>();
  let swapped = false;
  for (let i = 0; i + 1 < A.length; i++) {
    const k0 = kk(A[i]!);
    const k1 = kk(A[i + 1]!);
    const u0 = used.get(k0) || 0;
    const u1 = used.get(k1) || 0;
    const p0 = pos.get(k0)?.[u0];
    const p1 = pos.get(k1)?.[u1];
    used.set(k0, u0 + 1);
    if (p0 != null && p1 != null && p0 > p1) {
      const n = A.slice();
      [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
      const next = join(n);
      if (!hop(cur, next)) continue;
      cur = next;
      path.push(fp(cur));
      swapped = true;
      console.log('swap', i);
      break;
    }
  }
  if (!swapped) {
    console.log('stuck at', guard);
    console.log('cur', fp(cur));
    console.log('tgt', fp(R));
    break;
  }
}
console.log('done', fp(cur) === fp(R), 'steps', path.length);
