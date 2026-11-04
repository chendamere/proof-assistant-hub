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

console.log('137 fwd', hop(',r_1 \\Pne r_2,r_1 \\Pu,', ',r_1 \\Pne r_2,r_2 \\Pu,'));
console.log('137 with both', hop(',r_1 \\Pne r_2,r_1 \\Pu,r_1 \\Pu,', ',r_1 \\Pne r_2,r_1 \\Pu,r_2 \\Pu,'));

const steps = stepsFor(38, 'base');
let cur = steps[80]!;
const R = steps[81]!;

function go(next: string, lab: string) {
  const j = hop(cur, next);
  console.log(lab, j ?? 'FAIL');
  if (!j) throw new Error(lab);
  cur = next;
}

// Dup r1 Pu
{
  const a = split(cur);
  const i = find(a, 'r_1 \\Pu');
  a.splice(i + 1, 0, 'r_1 \\Pu');
  go(join(a), 'dup r1 Pu');
}
// 137: one r1 Pu -> r2 Pu
{
  const a = split(cur);
  // replace second r1 Pu with r2 Pu
  let seen = 0;
  for (let i = 0; i < a.length; i++) {
    if (kk(a[i]!) === 'r_1\\Pu') {
      seen++;
      if (seen === 2) {
        a[i] = 'r_2 \\Pu';
        break;
      }
    }
  }
  go(join(a), '137 r1Pu->r2Pu');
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
    let guard = 0;
    while (guard++ < 20) {
      const a = split(cur);
      const iPs = find(a, `${r} \\Ps ${rt}`);
      const iC = find(a, `Cpo(${r})`);
      if (iC === iPs + 1) break;
      if (iC > iPs) {
        [a[iC - 1], a[iC]] = [a[iC]!, a[iC - 1]!];
        go(join(a), `bubble Cpo(${r}) left`);
      } else {
        [a[iC], a[iC + 1]] = [a[iC + 1]!, a[iC]!];
        go(join(a), `bubble Cpo(${r}) right`);
      }
    }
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

// Convert r2 Pu back to r1 Pu, undup
{
  const a = split(cur);
  a[find(a, 'r_2 \\Pu')] = 'r_1 \\Pu';
  go(join(a), '137rev r2Pu->r1Pu');
}
{
  const a = split(cur);
  // undup one r1 Pu
  const i = find(a, 'r_1 \\Pu');
  a.splice(i, 1);
  go(join(a), 'undup r1 Pu');
}

// bubble to R
{
  let guard = 0;
  while (kk(cur) !== kk(R) && guard++ < 50) {
    const A = split(cur), B = split(R);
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
console.log('match', kk(cur) === kk(R));
if (kk(cur) !== kk(R)) {
  console.log('cur', cur);
  console.log('R  ', R);
}
