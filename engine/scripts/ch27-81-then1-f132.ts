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
const L = steps[132]!;
const R = steps[133]!;

let cur = L;
function go(nxt: string, label: string) {
  const j = just(81, cur, nxt, hyp);
  console.log(label, j ?? 'FAIL');
  if (!j) {
    console.log('  ', split(cur).map(kk).join(' | '));
    console.log('  ', split(nxt).map(kk).join(' | '));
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

console.log('L', split(L).map(kk).join(' | '));
console.log('R', split(R).map(kk).join(' | '));

// Drop Pu via rcpo-3: Is|Pu|Rcpo → Is|Rcpo
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  console.log('Is/Pu/Rc', iIs, iPu, iRc, 'contig', iPu === iIs + 1 && iRc === iPu + 1);
  if (iPu === iIs + 1 && iRc === iPu + 1) {
    const n = [...A];
    n.splice(iPu, 1);
    if (!go(join(n), '1 drop r10 Pu rcpo-3')) process.exit(1);
  }
}
console.log('>>', split(cur).map(kk).join(' | '));

// Reorder to R: want nPcr|Pc|Is(r1)|Is10|Rcpo|Cpo10|...
// Current: nPcr|Is10|Rcpo|Pc|Is(r1)|Cpo10|...
for (let k = 0; k < 20; k++) {
  if (fp(cur) === fp(R)) break;
  const A = split(cur);
  // bubble Pc left past Rcpo, Is10 to after nPcr
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  const iN = A.findIndex((x) => kk(x) === kk('r_10 \\nPc r'));
  if (iPc === iN + 1) break;
  if (iPc > iN + 1) {
    if (!swapAt(iPc - 1, `PcL ${kk(A[iPc - 1]!)}`)) break;
  } else break;
}
console.log('>>', split(cur).map(kk).join(' | '));

// Now nPcr|Pc|Is10|Rcpo|Is(r1)|... or similar — move Is(r1) left past Rcpo, Is10
for (let k = 0; k < 10; k++) {
  if (fp(cur) === fp(R)) break;
  const A = split(cur);
  const iIs1 = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (iIs1 === iPc + 1) break;
  if (iIs1 > iPc + 1) {
    if (!swapAt(iIs1 - 1, `Is1L ${kk(A[iIs1 - 1]!)}`)) break;
  } else break;
}
console.log('final', split(cur).map(kk).join(' | '));
console.log('MATCH', fp(cur) === fp(R));
console.log('R    ', split(R).map(kk).join(' | '));
