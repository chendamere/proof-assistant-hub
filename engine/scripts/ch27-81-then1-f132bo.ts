import { just, hypFor, fingerprint as fp, stepsFor, ensure } from './ch27-lab';
import * as fs from 'fs';

const hyp = hypFor(81, 1);
const all = stepsFor(81, 'then', 1).map(fp);
const tgt = all[133]!;
let s = all[132]!;
const path: string[] = [s];

function split(expr: string): string[] {
  const str = ensure(expr);
  const items: string[] = [];
  let depth = 0,
    start = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === '{') depth++;
    else if (str[i] === '}') depth--;
    else if (str[i] === ',' && depth === 0) {
      const p = str.slice(start, i).trim();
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
function show(tag: string) {
  console.log(tag, split(s).map(kk).join(' | '));
}
function go(nxt: string, label: string): boolean {
  const nf = fp(nxt);
  if (nf === s) {
    console.log(label, 'NOOP');
    return false;
  }
  const j = just(81, s, nxt, hyp);
  console.log(label, j ?? 'FAIL');
  if (j) {
    s = nf;
    path.push(s);
    return true;
  }
  return false;
}
function bubbleLeft(item: string, untilAfter: string, label: string) {
  for (let g = 0; g < 20; g++) {
    const A = split(s);
    const i = A.findIndex((x) => kk(x) === kk(item));
    const j = A.findIndex((x) => kk(x) === kk(untilAfter));
    if (i < 0 || j < 0) return false;
    if (i === j + 1 || i <= j) {
      console.log(label, 'OK');
      return true;
    }
    const n = [...A];
    [n[i - 1], n[i]] = [n[i]!, n[i - 1]!];
    if (!go(join(n), `${label}#${g}`)) return false;
  }
  return false;
}
function bubbleRight(item: string, untilBefore: string, label: string) {
  for (let g = 0; g < 25; g++) {
    const A = split(s);
    const i = A.findIndex((x) => kk(x) === kk(item));
    const j = A.findIndex((x) => kk(x) === kk(untilBefore));
    if (i < 0 || j < 0) return false;
    if (i === j - 1 || i >= j) {
      console.log(label, 'OK');
      return true;
    }
    const n = [...A];
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    if (!go(join(n), `${label}#${g}`)) return false;
  }
  return false;
}
function swapItem(item: string, label: string): boolean {
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk(item));
  if (i < 0 || i + 1 >= A.length) return false;
  const n = [...A];
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  return go(join(n), `${label}: ${kk(A[i]!)}↔${kk(A[i + 1]!)}`);
}
function bubblePast(item: string, past: string, label: string) {
  for (let g = 0; g < 15; g++) {
    const A = split(s);
    const i = A.findIndex((x) => kk(x) === kk(item));
    const j = A.findIndex((x) => kk(x) === kk(past));
    if (i < 0 || j < 0) return false;
    if (i > j) {
      console.log(label, 'past');
      return true;
    }
    if (i < j - 1) {
      if (!swapItem(item, `${label}→#${g}`)) return false;
      continue;
    }
    if (i === j - 1) return swapItem(item, `${label}↔`);
    return false;
  }
  return false;
}

// through 14
go(s.replace('\\In \\Ps i,i \\nPu,', 'i \\nPu,\\In \\Ps i,'), '1');
for (let g = 0; g < 5; g++) {
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk('\\In \\Ps i'));
  const j = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (i < 0 || i > j || i === j + 1) break;
  const n = [...A];
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  if (!go(join(n), `2#${g}`)) break;
}
for (let g = 0; g < 5; g++) {
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk('i \\On'));
  const j = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (i < 0 || i > j) break;
  const n = [...A];
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  if (!go(join(n), `3#${g}`)) break;
}
go(s.replace('i \\nPu,IsCpo(i;r),', 'IsCpo(i;r),i \\nPu,'), '4');
{
  const A = split(s);
  const i0 = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  const n = [...A];
  n.splice(i0, 4, A[i0 + 1]!, A[i0 + 2]!, A[i0 + 3]!, A[i0]!);
  go(join(n), '5');
}
{
  const A = split(s);
  const n = [...A];
  n.splice(0, 3, A[2]!, A[0]!, A[1]!);
  go(join(n), '6');
}
bubbleLeft('r_10 \\Pu', 'IsCpo(i;r_10)', '7');
bubbleRight('r_10 \\Pu', 'Rcpo(i;r_10)', '8');
for (const item of ['IsCpo(i;r)', 'i \\On', '\\In \\Ps i']) {
  bubblePast(item, 'r_10 \\Pu', `9 ${item}`);
}
swapItem('i \\nPu', '10a');
swapItem('i \\nPu', '10b');
swapItem('r_10 \\nPc r', '10c');
go(s.replace('IsCpo(i;r_10),r_10 \\Pu,', 'IsCpo(i;r_10),'), '11');
{
  const A = split(s);
  const n = [...A];
  n.splice(0, 6, A[1]!, A[2]!, A[3]!, A[4]!, A[5]!, A[0]!);
  go(join(n), '12');
}
{
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const n = [...A];
  [n[i + 1], n[i + 2]] = [n[i + 2]!, n[i + 1]!];
  go(join(n), '13');
}
swapItem('Rcpo(i;r_10)', '14');
show('after 14');

// Move iOn and In past Is(i;r) and past Is (to between Is and Pc or further)
swapItem('i \\On', '15a iOn past Is(i;r)'); // if order is ...|iOn|Is(i;r)|Is
// current: nPcr|nPu|In|iOn|Is(i;r)|Is|Pc|...
swapItem('i \\On', '15b iOn past Is');
swapItem('\\In \\Ps i', '15c In past Is(i;r)');
swapItem('\\In \\Ps i', '15d In past Is');
show('after 15');
// nPcr|nPu|Is(i;r)|Is|In|iOn|Pc|... OR In|iOn between Is and Pc

// Park In iOn past Pc|Is(r1) to before Rcpo
bubblePast('\\In \\Ps i', 'Rcpo(i;r_10)', '16 In→Rcpo');
bubblePast('i \\On', 'Rcpo(i;r_10)', '17 iOn→Rcpo');
show('after 17');

// Get Is(i;r) to front: swap past nPu and nPcr
// nPcr|nPu|Is(i;r)|Is|Pc|Is(r1)|...|Rcpo
swapItem('r_10 \\nPc r', '18a nPcr past nPu'); // nPu|nPcr|Is(i;r)|Is
swapItem('i \\nPu', '18b nPu past nPcr'); // maybe back
// Better: Is(i;r) past nPu - need adjacent Is(i;r) with nPu left: currently nPcr|nPu|Is(i;r)
// First nPcr past Is(i;r): 
swapItem('r_10 \\nPc r', '18c nPcr past nPu again');
{
  const A = split(s);
  console.log('state', A.map(kk).join(' | '));
}
// Is(i;r) past nPu when nPcr|nPu|Is(i;r) — first nPu past... 
// From nPcr|nPu|Is(i;r)|Is: Is(i;r) can't past nPu with nPcr left.
// nPcr past Is(i;r): from nPu|nPcr|Is(i;r) 
swapItem('i \\nPu', '18d nPu past nPcr');
swapItem('r_10 \\nPc r', '18e nPcr past Is(i;r)');
show('after 18e');
// nPu|Is(i;r)|nPcr|Is or nPu|nPcr|Is(i;r)|Is

swapItem('IsCpo(i;r)', '19 Is(i;r) past nPu'); // if nPu|Is(i;r)
show('after 19');

// Bubble Is(i;r) to index 0
for (let g = 0; g < 5; g++) {
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  if (i <= 0) break;
  const n = [...A];
  [n[i - 1], n[i]] = [n[i]!, n[i - 1]!];
  if (!go(join(n), `20 L#${g}`)) break;
}
show('after 20');

// Is(i;r) past Is
swapItem('IsCpo(i;r)', '21 Is(i;r)↔Is');
show('after 21');

{
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  console.log('around', A.slice(Math.max(0, i - 1), i + 4).map(kk));
  if (i >= 0 && kk(A[i + 1]!) === kk('r_1 \\Pc r_10')) {
    const n = [...A];
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    go(join(n), '22 Is↔Pc');
  }
}
show('after 22');

const goalItems = split(tgt).map(kk);
for (let iter = 0; iter < 500; iter++) {
  if (fp(s) === fp(tgt)) break;
  const A = split(s);
  const pos = new Map<string, number[]>();
  goalItems.forEach((g, gi) => {
    if (!pos.has(g)) pos.set(g, []);
    pos.get(g)!.push(gi);
  });
  const used = new Map<string, number>();
  let moved = false;
  for (let i = 0; i + 1 < A.length; i++) {
    const k0 = kk(A[i]!),
      k1 = kk(A[i + 1]!);
    const u0 = used.get(k0) ?? 0;
    used.set(k0, u0 + 1);
    const p0 = pos.get(k0)?.[u0];
    const p1 = pos.get(k1)?.[used.get(k1) ?? 0];
    if (p0 == null || p1 == null || p0 <= p1) continue;
    const n = [...A];
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    if (!just(81, s, join(n), hyp)) continue;
    s = fp(join(n));
    path.push(s);
    console.log('g', k0, '↔', k1);
    moved = true;
    break;
  }
  if (!moved) {
    console.log('stuck', split(s).map(kk).join(' | '));
    break;
  }
}
console.log('MATCH?', fp(s) === fp(tgt), path.length);
show('final');
console.log('tgt  ', split(tgt).map(kk).join(' | '));
if (fp(s) === fp(tgt)) {
  fs.writeFileSync('engine/scripts/ch27-81-then1-f132-path.json', JSON.stringify(path));
  console.log('SAVED');
}
