import { just, hypFor, fingerprint as fp, stepsFor, ensure } from './ch27-lab';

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

// seed through after 9 of bh (partial) — recreate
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
  bubblePast(item, 'r_10 \\Pu', `9a ${item}`);
}
show('mid');
// Is|nPu|nPcr|Pu|In|iOn|Is(i;r)|Rcpo|...

swapItem('i \\nPu', '10a nPu past nPcr');
swapItem('i \\nPu', '10b nPu past Pu');
swapItem('r_10 \\nPc r', '10c nPcr past Pu');
show('after 10');
// Is|Pu|nPcr|nPu|In|iOn|Is(i;r)|Rcpo

// Clear between Pu and Rcpo
for (const item of ['r_10 \\nPc r', 'i \\nPu', '\\In \\Ps i', 'i \\On', 'IsCpo(i;r)']) {
  bubblePast(item, 'Rcpo(i;r_10)', `11 ${item}`);
}
show('after 11');

{
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  console.log('contig', A.slice(i, i + 4).map(kk));
  if (kk(A[i + 1]!) === kk('r_10 \\Pu') && kk(A[i + 2]!) === kk('Rcpo(i;r_10)')) {
    const n = [...A];
    n.splice(i + 1, 1);
    go(join(n), '12 drop Pu');
  }
}
show('after 12');

{
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  if (i >= 0 && kk(A[i + 1]!) === kk('r_1 \\Pc r_10')) {
    const n = [...A];
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    go(join(n), '13 Rcpo↔Pc');
  } else console.log('13', A.slice(i, i + 4).map(kk));
}
{
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  if (i >= 0 && kk(A[i + 1]!) === kk('IsCpo(r_1;r)')) {
    const n = [...A];
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    go(join(n), '14 Rcpo↔Is(r1)');
  }
}
{
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  console.log('around Is', A.slice(Math.max(0, i - 2), i + 5).map(kk));
  if (i >= 0 && kk(A[i + 1]!) === kk('r_1 \\Pc r_10')) {
    const n = [...A];
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    go(join(n), '15 Is↔Pc');
  }
}
show('after 15');

const goalItems = split(tgt).map(kk);
for (let iter = 0; iter < 400; iter++) {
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
    if (k0 === kk('r_10 \\Pu') || k1 === kk('r_10 \\Pu')) continue;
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
