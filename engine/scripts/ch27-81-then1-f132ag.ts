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
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  if (!swapAt(i, '4a Is(r1) past Cpo')) process.exit(1);
}
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  if (!swapAt(i, '4b Is(r1) past On')) process.exit(1);
}
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  if (!swapAt(iPu, '5 Pu past Pc')) process.exit(1);
}
// Park On right
for (let g = 0; g < 6; g++) {
  const A = split(cur);
  const iOn = A.findIndex((x) => kk(x) === kk('r_10 \\On'));
  if (kk(A[iOn + 1]!) === kk('&Tm(r_10)')) break;
  if (!swapAt(iOn, `6 On past ${kk(A[iOn + 1]!)}`)) break;
}
show('Pu|Cpo|Is(r1)|Rcpo(r1)');

// Is(r1) left past Cpo
{
  const A = split(cur);
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r_10)'));
  if (kk(A[iC + 1]!) === kk('IsCpo(r_1;r)')) {
    if (!swapAt(iC, '7 Is(r1) left past Cpo')) process.exit(1);
  }
}
show('Pu|Is(r1)|Cpo|Rcpo(r1)');

// Pu past Is(r1)
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  if (!swapAt(iPu, '8 Pu past Is(r1)')) process.exit(1);
}
// Pu past Cpo
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  if (!swapAt(iPu, '9 Pu past Cpo')) process.exit(1);
}
show('Is(r1)|Cpo|Pu|Rcpo(r1)?');

// Ensure Pu|Rcpo(r1) without Is(r1) after — move Is(r1) left further past Pc etc.
{
  const A = split(cur);
  console.log('state', A.map(kk).join(' | '));
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  if (iPu + 1 === iR1 || iR1 + 1 === iPu) {
    // check after Rcpo
    const after = iR1 > iPu ? kk(A[iR1 + 1]!) : kk(A[iPu + 1]!);
    console.log('after pair', after);
  }
}

// Move Is(r1) and Cpo left past Pc away from Rcpo(r1)
{
  for (let g = 0; g < 10; g++) {
    const A = split(cur);
    const iR = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
    const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
    if (iR < 0) break;
    if (iR < iRc - 1) break; // at least not adjacent
    // if Is(r1) is left of Pu and Cpo is between Pu and Rcpo, need Is further left
    if (kk(A[iR + 1]!) === kk('Cpo(r_10)') || kk(A[iR + 1]!) === kk('r_10 \\Pu') || kk(A[iR + 1]!) === kk('Rcpo(r_1;r)')) {
      // move Is(r1) left
      if (iR === 0) break;
      if (!swapAt(iR - 1, `10 Is(r1) left ${kk(A[iR - 1]!)}`)) break;
      continue;
    }
    if (iR + 1 < iRc) {
      // move intervening or move Is further left
      if (!swapAt(iR - 1, `10b Is(r1) left ${kk(A[iR - 1]!)}`)) break;
      continue;
    }
    break;
  }
}
show('before drop');

{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  // make adjacent
  if (iPu + 1 !== iR1 && iR1 + 1 !== iPu) {
    for (let g = 0; g < 5; g++) {
      const B = split(cur);
      const p = B.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
      const r = B.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
      if (Math.abs(p - r) === 1) break;
      if (p < r && !swapAt(p, `11 Pu past ${kk(B[p + 1]!)}`)) break;
    }
  }
  const C = split(cur);
  const p = C.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const r = C.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  console.log('final adj', p, r, C.map(kk).join(' | '));
  if (Math.abs(p - r) === 1) {
    const n = [...C];
    n.splice(r, 1);
    if (!go(join(n), '12 drop Rcpo(r1) ★')) process.exit(1);
  } else process.exit(1);
}
show('DROPPED Rcpo(r1)');
console.log('cur', split(cur).map(kk).join(' | '));
console.log('tgt', split(TARGET).map(kk).join(' | '));
