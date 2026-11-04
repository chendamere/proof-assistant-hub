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
  if (!go(join(n), '3 add Pu')) process.exit(1);
}
show('Rcpo|Is|Pu|Pc');

// Park Is(r1) past Cpo, On, Rcpo(r1)
for (let g = 0; g < 5; g++) {
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  const next = kk(A[i + 1]!);
  if (next === kk('r_1 \\Os') || next === kk('&Tm(r_10)')) break;
  if (!swapAt(i, `4 Is(r1) past ${next}`)) process.exit(1);
}

// Cpo, On left past Pc — but Pu is between Is and Pc: Rcpo|Is|Pu|Pc|Cpo|...
{
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (kk(A[iPc + 1]!) === kk('Cpo(r_10)')) {
    if (!swapAt(iPc, '5 Cpo left past Pc')) process.exit(1);
  }
}
{
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (kk(A[iPc + 1]!) === kk('r_10 \\On')) {
    if (!swapAt(iPc, '6 On left past Pc')) process.exit(1);
  }
}
show('after Cpo On left');

// Bubble Pu right to Rcpo(r1): past Cpo, On, Pc
{
  for (let g = 0; g < 10; g++) {
    const A = split(cur);
    const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
    const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
    if (iPu < 0 || Math.abs(iPu - iR1) <= 1) break;
    if (iPu > iR1) break;
    if (!swapAt(iPu, `7 Pu past ${kk(A[iPu + 1]!)}`)) {
      console.log('Pu stuck');
      break;
    }
  }
}
show('Pu at Rcpo(r1)');

// Drop Rcpo(r1)
{
  const A = split(cur);
  const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  if (Math.abs(iPu - iR1) === 1) {
    const n = [...A];
    n.splice(iR1, 1);
    if (!go(join(n), '8 drop Rcpo(r1)')) process.exit(1);
  } else {
    console.log('not adj', iPu, iR1);
    process.exit(1);
  }
}
show('Rcpo(r1) gone');

// Now clear remaining after Pc (Is(r1), Os, Tm, Pu?) left past Pc and toward left of Rcpo
for (let g = 0; g < 25; g++) {
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  // success shape
  if (
    iRc + 1 === iIs &&
    iIs + 1 === iPc &&
    (iPc === A.length - 1 || (iPc === A.length - 2 && kk(A[A.length - 1]!) === kk('&Tm(r_10)')))
  ) {
    console.log('ideal shape');
    break;
  }
  // move stuff after Pc left
  if (iPc + 1 < A.length && kk(A[iPc + 1]!) !== kk('&Tm(r_10)')) {
    if (!swapAt(iPc, `9a past Pc ${kk(A[iPc + 1]!)}`)) {
      // push the blocker right
      if (iPc + 2 < A.length && swapAt(iPc + 1, `9a2 push ${kk(A[iPc + 2]!)}`)) continue;
      console.log('stuck 9a');
      break;
    }
    continue;
  }
  // move stuff between Is and Pc left past Is
  if (iIs + 1 < iPc) {
    if (!swapAt(iIs, `9b past Is ${kk(A[iIs + 1]!)}`)) {
      console.log('stuck 9b', kk(A[iIs + 1]!));
      break;
    }
    continue;
  }
  // move stuff between Rcpo and Is left past Rcpo
  if (iRc + 1 < iIs) {
    if (!swapAt(iRc, `9c past Rcpo ${kk(A[iRc + 1]!)}`)) {
      console.log('stuck 9c', kk(A[iRc + 1]!));
      break;
    }
    continue;
  }
  break;
}
show('pre swap');

{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  console.log('around', A.slice(iIs - 1, iPc + 2).map(kk).join(' | '));
  if (iIs + 1 === iPc) {
    if (!swapAt(iIs, '10 Is past Pc ★')) process.exit(1);
  }
}
show('AFTER Is past Pc');
console.log('tgt', split(TARGET).map(kk).join(' | '));
console.log('cur', split(cur).map(kk).join(' | '));
