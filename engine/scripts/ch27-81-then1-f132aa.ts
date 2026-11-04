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

// Unfold Is(i;r) to free nPu movement
{
  const A = split(cur);
  const j = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  const n = [...A];
  n.splice(j, 1, 'i \\nPc r', 'r \\Pu');
  if (!go(join(n), '3 unfold Is(i;r)')) process.exit(1);
}
show('unfolded');

// Bubble r Pu past nPcr past Rcpo (to after Rcpo, before Is10)
{
  for (let g = 0; g < 6; g++) {
    const A = split(cur);
    const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
    const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
    if (iPu > iRc) break;
    if (!swapAt(iPu, `4 rPu past ${kk(A[iPu + 1]!)}`)) break;
  }
}
show('rPu past Rcpo');

// Bubble nPu to just after Rcpo (before Is10 / rPu)
{
  for (let g = 0; g < 10; g++) {
    const A = split(cur);
    const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
    const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
    if (iN === iRc + 1) break;
    if (iN > iRc) break;
    if (!swapAt(iN, `5 nPu past ${kk(A[iN + 1]!)}`)) {
      console.log('nPu stuck — try past Rcpo');
      break;
    }
  }
}
// explicitly try nPu past Rcpo
{
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
  if (kk(A[iN + 1]!) === kk('Rcpo(i;r_10)')) {
    if (!swapAt(iN, '5b nPu past Rcpo')) {
      console.log('nPu↛Rcpo still');
    }
  }
}
show('nPu parked');

// Bring Cpo next to Is: Is(r1) past Cpo, On, Rcpo(r1); Cpo left past Pc; On left; then Cpo past intervening to Is
for (let g = 0; g < 5; g++) {
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  const next = kk(A[i + 1]!);
  if (next === kk('r_1 \\Os') || next === kk('&Tm(r_10)')) break;
  if (!swapAt(i, `6 Is(r1) past ${next}`)) break;
}
{
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (kk(A[iPc + 1]!) === kk('Cpo(r_10)')) {
    if (!swapAt(iPc, '7 Cpo left past Pc')) process.exit(1);
  }
}
{
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (kk(A[iPc + 1]!) === kk('r_10 \\On')) {
    if (!swapAt(iPc, '8 On left past Pc')) process.exit(1);
  }
}
show('Cpo near Is?');

// Expect ...|Rcpo|nPu?|rPu?|Is|Cpo|On|Pc|...
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  console.log('around Is', A.slice(iIs - 3, iIs + 3).map(kk).join(' | '));
  // If Cpo not next to Is, bubble Cpo left
  for (let g = 0; g < 5; g++) {
    const B = split(cur);
    const j = B.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
    if (kk(B[j + 1]!) === kk('Cpo(r_10)')) break;
    if (kk(B[j + 1]!) === kk('r \\Pu') || kk(B[j + 1]!) === kk('i \\nPu')) {
      if (!swapAt(j, `9 Is past ${kk(B[j + 1]!)}`)) break;
      continue;
    }
    break;
  }
}
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (kk(A[iIs + 1]!) === kk('Cpo(r_10)')) {
    if (!swapAt(iIs, '10 Cpo past Is ★')) process.exit(1);
  } else {
    console.log('Cpo not after Is', A.slice(iIs, iIs + 4).map(kk).join(' | '));
  }
}
show('after Cpo past Is');

// Continue: move Cpo past Rcpo, move On similarly, get Rcpo|Is|Pc clear, Is past Pc
{
  for (let g = 0; g < 15; g++) {
    const A = split(cur);
    const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
    const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
    const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
    if (iRc + 1 === iIs && iIs + 1 === iPc) {
      const right = kk(A[iPc + 1]!);
      if (right === kk('&Tm(r_10)') || right === kk('r_1 \\Os') || A.length === iPc + 1) {
        if (!swapAt(iIs, '11 Is past Pc ★★')) process.exit(1);
        break;
      }
      // clear right
      if (!swapAt(iPc, `11c clear ${right}`)) {
        console.log('clear fail', right);
        break;
      }
      continue;
    }
    if (iRc + 1 < iIs) {
      if (!swapAt(iRc, `11a past Rcpo ${kk(A[iRc + 1]!)}`)) {
        console.log('past Rcpo fail', kk(A[iRc + 1]!));
        break;
      }
      continue;
    }
    if (iIs + 1 < iPc) {
      if (!swapAt(iIs, `11b past Is ${kk(A[iIs + 1]!)}`)) {
        console.log('past Is fail', kk(A[iIs + 1]!));
        break;
      }
      continue;
    }
    break;
  }
}
show('RESULT');
console.log('tgt', split(TARGET).map(kk).join(' | '));
console.log('cur', split(cur).map(kk).join(' | '));
console.log('match?', fp(cur) === fp(TARGET));
