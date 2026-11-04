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
function go(nxt: string, label: string) {
  const j = just(81, cur, nxt, hyp);
  console.log(label, j ?? 'FAIL');
  if (!j) return false;
  cur = fp(nxt);
  return true;
}
function swapAt(i: number, label: string) {
  const A = split(cur);
  const n = [...A];
  [n[i], n[i + 1]] = [n[i + 1], n[i]];
  return go(join(n), label);
}

// drop Pu
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const n = [...A];
  n.splice(iIs + 1, 1); // remove Pu
  if (!go(join(n), 'drop Pu')) process.exit(1);
}
console.log('>>', split(cur).map(kk).join(' | '));

// Is10 past Pc? first need Pc next to Is10: currently Is10|Rcpo|Pc
{
  const A = split(cur);
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  if (!swapAt(iRc, 'Rcpo past Pc')) process.exit(1);
}
console.log('>>', split(cur).map(kk).join(' | '));
// Is10|Pc|Rcpo
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  console.log(
    'Is10↔Pc',
    just(
      81,
      cur,
      join(
        (() => {
          const n = [...A];
          [n[iIs], n[iIs + 1]] = [n[iIs + 1]!, n[iIs]!];
          return n;
        })()
      ),
      hyp
    ) ?? 'null'
  );
  if (swapAt(iIs, 'Is10 past Pc')) {
    console.log('>>', split(cur).map(kk).join(' | '));
  }
}

// From Pc|Is10|Rcpo|Is(r1): move Is(r1) left past Rcpo, Is10
for (let k = 0; k < 8; k++) {
  if (fp(cur) === fp(R)) break;
  const A = split(cur);
  const iIs1 = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (iIs1 === iPc + 1) {
    console.log('Is(r1) after Pc');
    break;
  }
  if (iIs1 > iPc + 1) {
    if (!swapAt(iIs1 - 1, `Is1L ${kk(A[iIs1 - 1]!)}`)) break;
  } else break;
}
console.log('>>', split(cur).map(kk).join(' | '));

// Need Is10 after Is(r1): currently maybe Pc|Is10|Is(r1)|Rcpo or Pc|Is(r1)|Is10|Rcpo
for (let k = 0; k < 8; k++) {
  if (fp(cur) === fp(R)) break;
  const A = split(cur);
  const iIs1 = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  const iIs10 = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  // want Is1|Is10|Rcpo
  if (iIs10 === iIs1 + 1 && iRc === iIs10 + 1) break;
  if (iIs10 < iIs1 && iIs1 === iIs10 + 1) {
    // Is10|Is1 — swap
    if (!swapAt(iIs10, 'Is10 past Is1')) break;
  } else if (iRc < iIs10) {
    // bubble
    if (!swapAt(iIs10 - 1, `Is10L ${kk(A[iIs10 - 1]!)}`)) break;
  } else if (iIs10 > iIs1 + 1) {
    if (!swapAt(iIs10 - 1, `Is10L ${kk(A[iIs10 - 1]!)}`)) break;
  } else break;
}
console.log('final', split(cur).map(kk).join(' | '));
console.log('MATCH', fp(cur) === fp(R));
if (fp(cur) !== fp(R)) console.log('R    ', split(R).map(kk).join(' | '));
