import { just, hypFor, stepsFor, fingerprint as fp, ensure } from './ch27-lab';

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
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');
const hyp = hypFor(81, 1);
const steps = stepsFor(81, 'then', 1).map(fp);
const TARGET = steps[133]!;

let cur = steps[132]!;
function go(nxt: string, label: string) {
  const j = just(81, cur, nxt, hyp);
  console.log(label, j ?? 'FAIL');
  if (!j) {
    console.log('  L', split(cur).map(kk).join(' | '));
    console.log('  R', split(nxt).map(kk).join(' | '));
    return false;
  }
  cur = fp(nxt);
  return true;
}
function swapAt(i: number, label: string) {
  const A = split(cur);
  const n = [...A];
  [n[i], n[i + 1]] = [n[i + 1], n[i]];
  return go(join(n), label);
}
function show(tag: string) {
  console.log(tag, split(cur).map(kk).join(' | '));
}

// Combination probes
function t(n: string, a: string, b: string) {
  console.log('P', n, just(81, a, b, hyp) ?? 'null');
}
t(
  'In+iOn+nPcr|Rcpo|Is|Pc',
  ',\\In \\Psi,i \\On,r_10 \\nPc r,Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',\\In \\Psi,i \\On,r_10 \\nPc r,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r_10),'
);
t(
  'full left as in fail',
  ',\\In \\Psi,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',\\In \\Psi,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r_10),'
);
t(
  'nPu+Is(i;r)+iOn+nPcr|Rcpo|Is|Pc',
  ',i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r_10),'
);

show('L132');
// drop Pu, Is past Rcpo
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const n = [...A];
  n.splice(iPu, 1);
  if (!go(join(n), '1 drop Pu')) process.exit(1);
}
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (!swapAt(iIs, '2 Is past Rcpo')) process.exit(1);
}
show('after Is past Rcpo');

// Park Is(i;r) past nPcr past Rcpo — sit between Rcpo and Is10 or after Is10
{
  const A = split(cur);
  // ...|Is(i;r)|iOn|nPcr|Rcpo|Is10|Pc
  // First iOn past nPcr? Or Is(i;r) past iOn first
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  if (kk(A[iIs + 1]!) === kk('i \\On')) {
    if (!swapAt(iIs, '3a Is(i;r) past iOn')) process.exit(1);
  }
}
{
  const A = split(cur);
  // ...|iOn|Is(i;r)|nPcr|Rcpo|Is10
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  if (kk(A[iIs + 1]!) === kk('r_10 \\nPc r')) {
    if (!swapAt(iIs, '3b Is(i;r) past nPcr')) process.exit(1);
  }
}
{
  const A = split(cur);
  // ...|iOn|nPcr|Is(i;r)|Rcpo|Is10
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  if (kk(A[iIs + 1]!) === kk('Rcpo(i;r_10)')) {
    if (!swapAt(iIs, '3c Is(i;r) past Rcpo')) process.exit(1);
  }
}
show('Is(i;r) parked past Rcpo');

// Park nPu past iOn, nPcr, Rcpo
{
  const A = split(cur);
  // In|nPu|iOn|nPcr|Rcpo|Is(i;r)|Is10|Pc
  const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
  if (kk(A[iN + 1]!) === kk('i \\On')) {
    if (!swapAt(iN, '4a nPu past iOn')) process.exit(1);
  }
}
{
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
  if (kk(A[iN + 1]!) === kk('r_10 \\nPc r')) {
    if (!swapAt(iN, '4b nPu past nPcr')) process.exit(1);
  }
}
{
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
  if (kk(A[iN + 1]!) === kk('Rcpo(i;r_10)')) {
    if (!swapAt(iN, '4c nPu past Rcpo')) process.exit(1);
  }
}
show('nPu parked');

// Now Is10 past Pc
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  console.log('around Is10', A.slice(iIs - 2, iIs + 3).map(kk).join(' | '));
  if (!swapAt(iIs, '5 Is10 past Pc')) process.exit(1);
}
show('after Is past Pc');

// Continue to match TARGET shape: nPcr|Pc|Is(r1)|Is10|Rcpo|Cpo|On|Rcpo(r1)
// with iOn, nPu, Is(i;r) restored to left positions roughly
console.log('tgt', split(TARGET).map(kk).join(' | '));
console.log('cur', split(cur).map(kk).join(' | '));
