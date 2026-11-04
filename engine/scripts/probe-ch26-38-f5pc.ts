import { just, ensure, stepsFor } from './ch26-lab';

function hop(a: string, b: string) {
  return just(38, a, b, null);
}
function split(expr: string): string[] {
  const s = ensure(expr);
  const items: string[] = [];
  let depth = 0, start = 0;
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
function join(items: string[]): string {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');
function find(a: string[], tok: string) {
  return a.findIndex((x) => kk(x) === kk(tok));
}

const steps = stepsFor(38, 'base');
let cur = steps[80]!;
const R = steps[81]!;

function go(next: string, lab: string) {
  const j = hop(cur, next);
  console.log(lab, j ?? 'FAIL');
  if (!j) {
    console.log(' L', cur);
    console.log(' R', next);
    throw new Error(lab);
  }
  cur = next;
}

for (const [r, rt] of [
  ['r_1', 'r_10'],
  ['r_2', 'r_20'],
] as const) {
  {
    const a = split(cur);
    a[find(a, `${r} \\Pc ${rt}`)] = `${r} \\Ps ${rt}`;
    go(join(a), `196rev ${r}`);
  }
  {
    const a = split(cur);
    a[find(a, `Cpo(${r})`)] = `Cpo(${rt})`;
    go(join(a), `f5 ${r}`);
  }
  {
    const a = split(cur);
    a[find(a, `${r} \\Ps ${rt}`)] = `${r} \\Pc ${rt}`;
    go(join(a), `196 ${r}`);
  }
}

// reorder to R
{
  let guard = 0;
  while (kk(cur) !== kk(R) && guard++ < 40) {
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
      const k0 = kk(A[i]!), k1 = kk(A[i + 1]!);
      const u0 = used.get(k0) ?? 0, u1 = used.get(k1) ?? 0;
      used.set(k0, u0 + 1);
      const p0 = pos.get(k0)?.[u0], p1 = pos.get(k1)?.[u1];
      if (p0 != null && p1 != null && p0 > p1) {
        const n = A.slice();
        [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
        const next = join(n);
        if (hop(cur, next)) {
          go(next, `swap ${i}`);
          swapped = true;
          break;
        }
      }
    }
    if (!swapped) break;
  }
}
console.log('done', kk(cur) === kk(R), hop(cur, R));
console.log('cur', cur);
console.log('R  ', R);
// multiset check
{
  const A = split(cur), B = split(R);
  console.log('len', A.length, B.length);
  const ca = new Map<string, number>(), cb = new Map<string, number>();
  A.forEach((x) => ca.set(kk(x), (ca.get(kk(x)) ?? 0) + 1));
  B.forEach((x) => cb.set(kk(x), (cb.get(kk(x)) ?? 0) + 1));
  for (const [k, n] of ca) if ((cb.get(k) ?? 0) !== n) console.log('ca', k, n, cb.get(k));
  for (const [k, n] of cb) if ((ca.get(k) ?? 0) !== n) console.log('cb', k, n, ca.get(k));
}
