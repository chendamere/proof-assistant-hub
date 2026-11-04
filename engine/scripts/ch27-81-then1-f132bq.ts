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
function leapfrog(fromIdx: number, toIdx: number, label: string): boolean {
  const A = split(s);
  if (fromIdx < 0 || toIdx < 0 || fromIdx >= A.length || toIdx >= A.length) return false;
  const n = [...A];
  if (fromIdx < toIdx) {
    const item = n[fromIdx]!;
    n.splice(fromIdx, 1);
    n.splice(toIdx - 1, 0, item);
  } else {
    const item = n[fromIdx]!;
    n.splice(fromIdx, 1);
    n.splice(toIdx, 0, item);
  }
  return go(join(n), label);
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

swapItem('i \\On', '15a');
swapItem('i \\On', '15b');
swapItem('\\In \\Ps i', '15c');
swapItem('\\In \\Ps i', '15d');
show('after 15');

{
  const A = split(s);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const iN = A.findIndex((x) => kk(x) === kk('r_10 \\nPc r'));
  leapfrog(iIs, iN, '16 B1 Is left past nPcr|nPu|Is(i;r)');
}
show('after 16');

{
  const A = split(s);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  leapfrog(iIs, iRc, '17 MEGA Is → before Rcpo');
}
show('after 17');

// 18: Is(i;r) past In
swapItem('IsCpo(i;r)', '18 Is(i;r) past In');
show('after 18');

// 19: Is(i;r) left past nPcr|nPu|In
{
  const A = split(s);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  const iN = A.findIndex((x) => kk(x) === kk('r_10 \\nPc r'));
  leapfrog(iIs, iN, '19 Is(i;r) left past nPcr|nPu|In');
}
show('after 19');

// 20: nPcr past nPu|In|iOn
{
  const A = split(s);
  const iN = A.findIndex((x) => kk(x) === kk('r_10 \\nPc r'));
  const iOn = A.findIndex((x) => kk(x) === kk('i \\On'));
  // move nPcr to just after iOn (before Pc)
  leapfrog(iN, iOn + 1, '20 nPcr past nPu|In|iOn');
}
show('after 20');

// 21: In|nPu past Is(i;r) via nsimn mega: Is|nPu|In|iOn|nPcr → In|nPu|Is|iOn|nPcr
{
  const A = split(s);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  const iIn = A.findIndex((x) => kk(x) === kk('\\In \\Ps i'));
  const iNpu = A.findIndex((x) => kk(x) === kk('i \\nPu'));
  const iOn = A.findIndex((x) => kk(x) === kk('i \\On'));
  const iN = A.findIndex((x) => kk(x) === kk('r_10 \\nPc r'));
  const n = [...A];
  // expect Is, nPu, In, iOn, nPcr contiguous at start
  console.log('21 expect', [iIs, iNpu, iIn, iOn, iN].join(','));
  n.splice(
    iIs,
    5,
    A[iIn]!,
    A[iNpu]!,
    A[iIs]!,
    A[iOn]!,
    A[iN]!
  );
  go(join(n), '21 MEGA In|nPu|Is(i;r)|iOn|nPcr');
}
show('after 21');

console.log('MATCH?', fp(s) === fp(tgt), path.length);
show('final');
console.log('tgt  ', split(tgt).map(kk).join(' | '));
if (fp(s) === fp(tgt)) {
  fs.writeFileSync('engine/scripts/ch27-81-then1-f132-path.json', JSON.stringify(path));
  console.log('SAVED');
}
