import { just, stepsFor, fingerprint, ensure } from './ch26-lab';

function hop(a: string, b: string) {
  const j = just(38, a, b, null);
  return j && j !== 'thm-empty-branch-null' ? j : null;
}
function split(expr: string): string[] {
  const s = ensure(expr);
  const items: string[] = [];
  let depth = 0;
  let start = 0;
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
const fp = fingerprint;
function find(a: string[], tok: string) {
  const i = a.findIndex((x) => kk(x) === kk(tok));
  if (i < 0) throw new Error('missing ' + tok + '\n' + fp(join(a)));
  return i;
}

const steps = stepsFor(38, 'base');
const target = fp(steps[steps.length - 1]!);
console.log('75', fp(steps[75]!));
console.log('target', target);

let cur = fp(steps[75]!);
const path: string[] = [];
const go = (next: string, lab: string) => {
  const j = hop(cur, next);
  console.log(lab, j ?? 'FAIL');
  if (!j) {
    console.log(' L', fp(cur));
    console.log(' R', fp(next));
    throw new Error(lab);
  }
  cur = fp(next);
  path.push(cur);
};

// Move Cpo(r1) left until immediately after r1 Ps r10
{
  let guard = 0;
  while (guard++ < 20) {
    const a = split(cur);
    const iPs = find(a, 'r_1 \\Ps r_10');
    const iC = find(a, 'Cpo(r_1)');
    if (iC === iPs + 1) break;
    if (iC < iPs) {
      [a[iC], a[iC + 1]] = [a[iC + 1]!, a[iC]!];
    } else {
      [a[iC - 1], a[iC]] = [a[iC]!, a[iC - 1]!];
    }
    go(join(a), `Cpo1 ${guard}`);
  }
}
{
  const a = split(cur);
  a[find(a, 'Cpo(r_1)')] = 'Cpo(r_10)';
  go(join(a), 'f5 r1');
}

// Move Cpo(r2) after r2 Ps
{
  let guard = 0;
  while (guard++ < 20) {
    const a = split(cur);
    const iPs = find(a, 'r_2 \\Ps r_20');
    const iC = find(a, 'Cpo(r_2)');
    if (iC === iPs + 1) break;
    if (iC < iPs) {
      [a[iC], a[iC + 1]] = [a[iC + 1]!, a[iC]!];
    } else {
      [a[iC - 1], a[iC]] = [a[iC]!, a[iC - 1]!];
    }
    go(join(a), `Cpo2 ${guard}`);
  }
}
{
  const a = split(cur);
  a[find(a, 'Cpo(r_2)')] = 'Cpo(r_20)';
  go(join(a), 'f5 r2');
}

// 196
{
  const a = split(cur);
  a[find(a, 'r_1 \\Ps r_10')] = 'r_1 \\Pc r_10';
  go(join(a), '196 r1');
}
{
  const a = split(cur);
  a[find(a, 'r_2 \\Ps r_20')] = 'r_2 \\Pc r_20';
  go(join(a), '196 r2');
}

// Drop r2 Pu
{
  let guard = 0;
  while (guard++ < 20) {
    const a = split(cur);
    const i1 = find(a, 'r_1 \\Pu');
    const i2 = find(a, 'r_2 \\Pu');
    if (Math.abs(i2 - i1) === 1) break;
    if (i2 > i1 + 1) {
      [a[i2 - 1], a[i2]] = [a[i2]!, a[i2 - 1]!];
    } else if (i1 > i2 + 1) {
      [a[i1 - 1], a[i1]] = [a[i1]!, a[i1 - 1]!];
    } else break;
    go(join(a), `adj Pu ${guard}`);
  }
}
{
  const a = split(cur);
  const i1 = find(a, 'r_1 \\Pu');
  const i2 = find(a, 'r_2 \\Pu');
  // 62: r1 Pu, r2 Pu -> r1 Pu, r1 Pe r2
  if (i2 !== i1 + 1) {
    // swap if reversed
    if (i1 === i2 + 1) {
      [a[i2], a[i1]] = [a[i1]!, a[i2]!];
      go(join(a), 'order Pu');
    }
  }
}
{
  const a = split(cur);
  a.splice(find(a, 'r_2 \\Pu'), 1);
  a.splice(find(a, 'r_1 \\Pu') + 1, 0, 'r_1 \\Pe r_2');
  go(join(a), '62');
}
{
  const a = split(cur);
  a.splice(find(a, 'r_1 \\Pe r_2'), 1);
  go(join(a), 'drop Pe');
}

console.log('cur', cur);
console.log('tgt', target);
if (fp(cur) !== fp(target)) {
  if (hop(cur, target)) go(target, 'final');
  else {
    let guard = 0;
    while (fp(cur) !== fp(target) && guard++ < 40) {
      const A = split(cur);
      const B = split(target);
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
        const u0 = used.get(k0) ?? 0;
        const u1 = used.get(k1) ?? 0;
        const p0 = pos.get(k0)?.[u0];
        const p1 = pos.get(k1)?.[u1];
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
        used.set(k0, u0 + 1);
      }
      if (!swapped) {
        console.log('stuck');
        console.log('cur items', split(cur).map(kk));
        console.log('tgt items', split(target).map(kk));
        break;
      }
    }
  }
}
console.log('DONE', fp(cur) === fp(target), 'mids', path.length);
fsWrite(path);

function fsWrite(p: string[]) {
  const fs = require('fs') as typeof import('fs');
  fs.writeFileSync('out/ch26-38-end-mids.json', JSON.stringify(p, null, 2));
  console.log('wrote', p.length);
}
