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

{
  const A = split(cur);
  const n = [...A];
  n.splice(
    A.findIndex((x) => kk(x) === kk('r_10 \\Pu')),
    1
  );
  if (!go(join(n), '1 drop Pu')) process.exit(1);
}
if (!swapAt(split(cur).findIndex((x) => kk(x) === kk('IsCpo(i;r_10)')), '2 Is past Rcpo'))
  process.exit(1);
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const n = [...A];
  n.splice(iIs + 1, 0, 'r_10 \\Pu');
  if (!go(join(n), '3 add r10 Pu')) process.exit(1);
}
if (!swapAt(split(cur).findIndex((x) => kk(x) === kk('IsCpo(r_1;r)')), '4a Is(r1) past Cpo'))
  process.exit(1);
if (!swapAt(split(cur).findIndex((x) => kk(x) === kk('IsCpo(r_1;r)')), '4b Is(r1) past On'))
  process.exit(1);
if (!swapAt(split(cur).findIndex((x) => kk(x) === kk('r_10 \\Pu')), '5 Pu past Pc'))
  process.exit(1);
for (let g = 0; g < 6; g++) {
  const A = split(cur);
  const iOn = A.findIndex((x) => kk(x) === kk('r_10 \\On'));
  if (kk(A[iOn + 1]!) === kk('&Tm(r_10)')) break;
  if (!swapAt(iOn, `6 On past ${kk(A[iOn + 1]!)}`)) break;
}
{
  const A = split(cur);
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r_10)'));
  if (!swapAt(iC, '7 Is(r1) left past Cpo')) process.exit(1);
}
if (!swapAt(split(cur).findIndex((x) => kk(x) === kk('r_10 \\Pu')), '8 Pu past Is(r1)'))
  process.exit(1);
show('Is(r1)|Pu|Cpo|Rcpo(r1)');

// Cpo past Rcpo(r1)
{
  const A = split(cur);
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r_10)'));
  if (kk(A[iC + 1]!) === kk('Rcpo(r_1;r)')) {
    if (!swapAt(iC, '9 Cpo past Rcpo(r1)')) process.exit(1);
  }
}
show('Is(r1)|Pu|Rcpo(r1)|Cpo');

// Drop Rcpo(r1) — Is(r1) is BEFORE Pu, not after Rcpo. Good!
{
  const A = split(cur);
  const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  const n = [...A];
  n.splice(iR1, 1);
  if (!go(join(n), '10 drop Rcpo(r1) ★')) process.exit(1);
}
show('DROPPED');
console.log('cur', split(cur).map(kk).join(' | '));
console.log('tgt', split(TARGET).map(kk).join(' | '));

// Continue toward target: need Pc|Is(r1)|Is|Rcpo|Cpo|On|Rcpo(r1)
// Re-add Rcpo(r1) later; first get Is past Pc
// Current likely: ...|Rcpo(i)|Is|Pc|Is(r1)|Pu|Cpo|Os|On|Tm
