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
const R = steps[133]!;

let cur = steps[132]!;
const path: string[] = [cur];
function go(nxt: string, label: string) {
  const j = just(81, cur, nxt, hyp);
  console.log(label, j ?? 'FAIL');
  if (!j) {
    console.log('  ', split(cur).map(kk).join(' | '));
    console.log('  ', split(nxt).map(kk).join(' | '));
    return false;
  }
  cur = fp(nxt);
  path.push(cur);
  return true;
}
function swapAt(i: number, label: string) {
  const A = split(cur);
  const n = [...A];
  [n[i], n[i + 1]] = [n[i + 1], n[i]];
  return go(join(n), label);
}

{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const n = [...A];
  n.splice(iIs + 1, 1);
  if (!go(join(n), '1 drop Pu')) process.exit(1);
}
{
  const A = split(cur);
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  if (!swapAt(iRc, '2 Rcpo past Pc')) process.exit(1);
}
console.log('>>', split(cur).map(kk).join(' | '));
// Is10|Pc|Rcpo|Is(r1)
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (!swapAt(iIs, '3 Is10 past Pc')) process.exit(1);
}
console.log('>>', split(cur).map(kk).join(' | '));
// Pc|Is10|Rcpo|Is(r1) — move Is(r1) left past Rcpo then past Is10
{
  const A = split(cur);
  const iIs1 = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  if (iIs1 === iRc + 1) {
    if (!swapAt(iRc, '4 Is(r1) left past Rcpo')) process.exit(1);
  }
}
console.log('>>', split(cur).map(kk).join(' | '));
// Pc|Is10|Is(r1)|Rcpo
{
  const A = split(cur);
  const iIs10 = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (kk(A[iIs10 + 1]!) === kk('IsCpo(r_1;r)')) {
    if (!swapAt(iIs10, '5 Is10 past Is(r1)')) process.exit(1);
  }
}
console.log('final', split(cur).map(kk).join(' | '));
console.log('MATCH', fp(cur) === fp(R));
if (fp(cur) !== fp(R)) console.log('R    ', split(R).map(kk).join(' | '));
else {
  console.log('\nPATH OK n=', path.length);
  for (const p of path) console.log(p);
}
