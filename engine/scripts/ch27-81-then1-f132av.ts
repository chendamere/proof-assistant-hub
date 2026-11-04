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
function swapAdj(item: string, label: string): boolean {
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk(item));
  if (i < 0 || i + 1 >= A.length) {
    console.log(label, 'missing');
    return false;
  }
  const n = [...A];
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  return go(join(n), `${label}: ${A[i]}↔${A[i + 1]}`);
}
function bubbleBefore(item: string, before: string, label: string): boolean {
  for (let g = 0; g < 25; g++) {
    const A = split(s);
    const i = A.findIndex((x) => kk(x) === kk(item));
    const j = A.findIndex((x) => kk(x) === kk(before));
    if (i < 0 || j < 0) {
      console.log(label, 'missing');
      return false;
    }
    if (i === j - 1 || i > j) {
      console.log(label, 'OK');
      return true;
    }
    if (!swapAdj(item, `${label}#${g}`)) return false;
  }
  return false;
}
function show(tag: string) {
  console.log(tag, split(s).map(kk).join(' | '));
}

go(
  s.replace('IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),', 'IsCpo(i;r_10),Rcpo(i;r_10),'),
  '1 drop Pu'
);
swapAdj('Rcpo(i;r_10)', '2 Rcpo↔Pc');
swapAdj('Rcpo(i;r_10)', '3 Rcpo↔Is(r1)');
show('seeded');

go(s.replace('\\In \\Ps i,i \\nPu,', 'i \\nPu,\\In \\Ps i,'), '4 In past nPu');
bubbleBefore('\\In \\Ps i', 'Rcpo(i;r_10)', '5 In');
show('after In');
// nPu|Is(i;r)|iOn|nPcr|Is|Pc|Is(r1)|In|Rcpo

// Move nPcr past Is|Pc|Is(r1)|In to before Rcpo FIRST
bubbleBefore('r_10 \\nPc r', 'Rcpo(i;r_10)', '6 nPcr');
show('after nPcr');

// Now nPu should pass Is freely
bubbleBefore('i \\nPu', 'Rcpo(i;r_10)', '7 nPu');
show('after nPu');

bubbleBefore('IsCpo(i;r)', 'Rcpo(i;r_10)', '8 Is(i;r)');
show('after Is(i;r)');

bubbleBefore('i \\On', 'Rcpo(i;r_10)', '9 iOn');
show('after iOn');

// Expect: Is|Pc|Is(r1)|...|Rcpo with clear left (or empty left)
show('before Is↔Pc');
{
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  console.log('left of Is:', A.slice(0, i).map(kk).join(' | '));
  if (i >= 0 && kk(A[i + 1]!) === kk('r_1 \\Pc r_10')) {
    const n = [...A];
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    go(join(n), '10 Is past Pc');
  }
}
show('after 10');

// Pc|Is|Is(r1)|... → Pc|Is(r1)|Is|...
{
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (i >= 0 && kk(A[i + 1]!) === kk('IsCpo(r_1;r)')) {
    const n = [...A];
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    go(join(n), '11 Is past Is(r1)');
  } else console.log('11 pattern', i >= 0 ? A[i + 1] : 'no Is');
}
show('after 11');

// Restore left prefix to match tgt: In|nPu|Is(i;r)|iOn|nPcr|Pc|Is(r1)|Is|Rcpo|...
// Currently junk may be between Is(r1) and Rcpo
show('tgt');
console.log('tgt', split(tgt).map(kk).join(' | '));
console.log('match?', fp(s) === fp(tgt), 'len', path.length);

// Try greedy restore toward tgt
const goalItems = split(tgt).map(kk);
for (let iter = 0; iter < 100; iter++) {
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
    const nxt = join(n);
    if (!just(81, s, nxt, hyp)) continue;
    s = fp(nxt);
    path.push(s);
    moved = true;
    console.log('greedy', k0, '↔', k1);
    break;
  }
  if (!moved) {
    console.log('greedy stuck at', split(s).map(kk).join(' | '));
    break;
  }
}
console.log('FINAL match?', fp(s) === fp(tgt), 'path', path.length);
show('final');
