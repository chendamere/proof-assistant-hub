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
function swapItem(item: string, label: string): boolean {
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk(item));
  if (i < 0 || i + 1 >= A.length) {
    console.log(label, 'missing');
    return false;
  }
  const n = [...A];
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  return go(join(n), `${label}: ${kk(A[i]!)}↔${kk(A[i + 1]!)}`);
}

// === seed through Is(i;r) leapfrog (ba/bb) ===
go(s.replace('\\In \\Ps i,i \\nPu,', 'i \\nPu,\\In \\Ps i,'), '1 In↔nPu');
for (let g = 0; g < 5; g++) {
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk('\\In \\Ps i'));
  const j = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (i < 0 || i > j || i === j + 1) break;
  const n = [...A];
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  if (!go(join(n), `2 In#${g}`)) break;
}
for (let g = 0; g < 5; g++) {
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk('i \\On'));
  const j = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (i < 0 || i > j) break;
  const n = [...A];
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  if (!go(join(n), `3 iOn#${g}`)) break;
}
go(s.replace('i \\nPu,IsCpo(i;r),', 'IsCpo(i;r),i \\nPu,'), '4 nPu past Is(i;r)');
{
  const A = split(s);
  const i0 = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  const n = [...A];
  n.splice(i0, 4, A[i0 + 1]!, A[i0 + 2]!, A[i0 + 3]!, A[i0]!);
  go(join(n), '5 Is(i;r) leapfrog');
}
show('after 5');

// Is leapfrog past nPu|nPcr
{
  const A = split(s);
  // nPu|nPcr|Is → Is|nPu|nPcr
  if (
    kk(A[0]!) === kk('i \\nPu') &&
    kk(A[1]!) === kk('r_10 \\nPc r') &&
    kk(A[2]!) === kk('IsCpo(i;r_10)')
  ) {
    const n = [...A];
    n.splice(0, 3, A[2]!, A[0]!, A[1]!);
    go(join(n), '6 Is leapfrog past nPu|nPcr');
  }
}
show('after 6');

// Now Is|nPu|nPcr|Is(i;r)|iOn|In|Pu|Rcpo|Pc|Is(r1)|...
// Bubble nPu, nPcr, Is(i;r), iOn, In past to restore-ish, get Is|Pu|Rcpo then drop Pu
// First: get Pu next to Is by moving intervening items past Pu
for (const item of ['i \\nPu', 'r_10 \\nPc r', 'IsCpo(i;r)', 'i \\On', '\\In \\Ps i']) {
  for (let g = 0; g < 10; g++) {
    const A = split(s);
    const i = A.findIndex((x) => kk(x) === kk(item));
    const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
    if (i < 0 || iPu < 0 || i > iPu) break;
    if (i === iPu - 1) {
      // swap past Pu
      const n = [...A];
      [n[i], n[iPu]] = [n[iPu]!, n[i]!];
      if (!go(join(n), `7 ${item} past Pu`)) break;
      break;
    }
    if (!swapItem(item, `7 ${item}#${g}`)) break;
  }
}
show('after 7');

// Expect Is|Pu|Rcpo|... with junk after Rcpo or between
{
  const A = split(s);
  console.log('head', A.slice(0, 10).map(kk).join(' | '));
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (kk(A[i + 1]!) === kk('r_10 \\Pu') && kk(A[i + 2]!) === kk('Rcpo(i;r_10)')) {
    const n = [...A];
    n.splice(i + 1, 1);
    go(join(n), '8 drop Pu');
  } else {
    console.log('no Is|Pu|Rcpo', A.slice(i, i + 5).map(kk));
  }
}
show('after 8');

// Is|Rcpo|Pc|Is(r1) or with junk. Need Pc|Is(r1)|Is|Rcpo
// Rcpo past junk to Pc?
swapItem('Rcpo(i;r_10)', '9a');
swapItem('Rcpo(i;r_10)', '9b');
show('after 9');

{
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  console.log('around Is', A.slice(i, i + 5).map(kk));
  if (kk(A[i + 1]!) === kk('r_1 \\Pc r_10')) {
    const n = [...A];
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    go(join(n), '10 Is past Pc');
  }
}
show('after 10');

// Greedy toward tgt (no Pu in tgt)
const goalItems = split(tgt).map(kk);
for (let iter = 0; iter < 250; iter++) {
  if (fp(s) === fp(tgt)) break;
  const A = split(s);
  // drop Pu if possible
  {
    const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
    if (
      i >= 0 &&
      i + 2 < A.length &&
      kk(A[i + 1]!) === kk('r_10 \\Pu') &&
      kk(A[i + 2]!) === kk('Rcpo(i;r_10)')
    ) {
      const n = [...A];
      n.splice(i + 1, 1);
      const nxt = join(n);
      if (just(81, s, nxt, hyp)) {
        s = fp(nxt);
        path.push(s);
        console.log('drop Pu');
        continue;
      }
    }
  }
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
    if (k0.includes('Pu') && k0 !== kk('i \\nPu')) continue;
    if (k1.includes('Pu') && k1 !== kk('i \\nPu')) continue;
    const u0 = used.get(k0) ?? 0;
    used.set(k0, u0 + 1);
    const p0 = pos.get(k0)?.[u0];
    const p1 = pos.get(k1)?.[used.get(k1) ?? 0];
    if (p0 == null || p1 == null || p0 <= p1) continue;
    const n = [...A];
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const nxt = join(n);
    if (!just(81, s, nxt, hyp)) continue;
    s = fp(nxt);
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
console.log('MATCH?', fp(s) === fp(tgt), 'len', path.length);
show('final');
console.log('tgt  ', split(tgt).map(kk).join(' | '));
if (fp(s) === fp(tgt)) {
  console.log('\n=== PATH OK, writing steps ===');
  for (let i = 0; i < path.length; i++) console.log(i, split(path[i]!).map(kk).join(' | '));
}
