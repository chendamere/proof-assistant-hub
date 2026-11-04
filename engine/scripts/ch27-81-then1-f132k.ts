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

show('L132');

// drop Pu
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const n = [...A];
  n.splice(iPu, 1);
  if (!go(join(n), '1 drop Pu')) process.exit(1);
}
// Rcpo past Pc
{
  const A = split(cur);
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  if (!swapAt(iRc, '2 Rcpo past Pc')) process.exit(1);
}
// Is(r1) past Rcpo
{
  const A = split(cur);
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  if (!swapAt(iRc, '3 Is(r1) past Rcpo')) process.exit(1);
}
show('Is|Pc|Is(r1)|Rcpo');

// Is(r1) past Pc (leftward): Is|Is(r1)|Pc|Rcpo
{
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (!swapAt(iPc, '4 Is(r1) past Pc')) process.exit(1);
}
show('Is|Is(r1)|Pc|Rcpo');

// Is(r1) past Is10: Is(r1)|Is|Pc|Rcpo
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (!swapAt(iIs, '5 Is(r1) past Is10')) process.exit(1);
}
show('Is(r1)|Is|Pc|Rcpo');

// Is past Pc: Is(r1)|Pc|Is|Rcpo
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (!swapAt(iIs, '6 Is past Pc')) process.exit(1);
}
show('Is(r1)|Pc|Is|Rcpo');

// Is(r1) past Pc: Pc|Is(r1)|Is|Rcpo  ★ target cluster
{
  const A = split(cur);
  const iR1 = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  if (!swapAt(iR1, '7 Is(r1) past Pc → target cluster')) process.exit(1);
}
show('RESULT');
console.log('tgt', split(TARGET).map(kk).join(' | '));
console.log('match?', fp(cur) === fp(TARGET));

// if not match, bubble to match — likely iOn/nPcr positions same
if (fp(cur) !== fp(TARGET)) {
  const A = split(cur).map(kk);
  const B = split(TARGET).map(kk);
  for (let i = 0; i < Math.max(A.length, B.length); i++) {
    if (A[i] !== B[i]) console.log('diff', i, A[i], 'vs', B[i]);
  }
}
