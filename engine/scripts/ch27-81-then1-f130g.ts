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
const L = steps[130]!;
const R = steps[131]!;

function tryJust(a: string, b: string) {
  return just(81, a, b, hyp);
}

let cur = L;
const path: string[] = [cur];
function go(nxt: string, label: string) {
  const j = tryJust(cur, nxt);
  console.log(label, j ?? 'FAIL');
  if (!j) return false;
  cur = fp(nxt);
  path.push(cur);
  return true;
}
function swapAt(i: number, label: string) {
  const A = split(cur);
  if (i < 0 || i + 1 >= A.length) return false;
  const n = [...A];
  [n[i], n[i + 1]] = [n[i + 1], n[i]];
  return go(join(n), label);
}

console.log('L', split(L).map(kk).join(' | '));
console.log('R', split(R).map(kk).join(' | '));

// Park Pc right past everything until before &Tm or as far as possible
for (let round = 0; round < 20; round++) {
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (iPc < 0 || iPc + 1 >= A.length) break;
  const right = A[iPc + 1]!;
  if (kk(right).startsWith('&Tm') || kk(right) === kk('r_1 \\Os')) {
    // try past Os too
  }
  if (!swapAt(iPc, `Pc past ${kk(right)}`)) {
    console.log('Pc stuck before', kk(right));
    break;
  }
}
console.log('after park Pc right:', split(cur).map(kk).join(' | '));

// Now try add Pu between Is and Rcpo (rev rcpo-3)
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  console.log('Is/Rcpo', iIs, iRc, 'contig', iRc === iIs + 1);
  if (iIs >= 0 && iRc === iIs + 1) {
    const n = [...A];
    n.splice(iIs + 1, 0, 'r_10 \\Pu');
    go(join(n), 'add Pu between Is|Rcpo');
  } else if (iIs >= 0) {
    // try insert after Is anyway
    const n = [...A];
    n.splice(iIs + 1, 0, 'r_10 \\Pu');
    go(join(n), 'add Pu after Is (not contig Rcpo)');
  }
}
console.log('>>', split(cur).map(kk).join(' | '));

// If we have Is|Pu|Rcpo, swap Pu past Rcpo
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  if (iPu >= 0 && iRc === iPu + 1) {
    swapAt(iPu, 'Pu past Rcpo');
  }
}
console.log('>>', split(cur).map(kk).join(' | '));

// Bring Pc back next to Pu: find Pc and bubble left to after Pu
for (let round = 0; round < 20; round++) {
  if (fp(cur) === fp(R)) break;
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (iPu < 0 || iPc < 0) break;
  if (iPc === iPu + 1) break;
  if (iPc > iPu + 1) {
    // swap Pc left
    if (!swapAt(iPc - 1, `Pc left past ${kk(A[iPc - 1]!)}`)) break;
  } else {
    // Pc left of Pu — swap Pc right
    if (!swapAt(iPc, `Pc right past ${kk(A[iPc + 1]!)}`)) break;
  }
}
console.log('final', split(cur).map(kk).join(' | '));
console.log('MATCH', fp(cur) === fp(R));
if (fp(cur) !== fp(R)) {
  console.log('R    ', split(R).map(kk).join(' | '));
}
