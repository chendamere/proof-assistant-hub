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
{
  const A = split(cur);
  const n = [...A];
  n.splice(
    A.findIndex((x) => kk(x) === kk('r_10 \\Pu')),
    1
  );
  if (!go(join(n), '1 drop Pu')) process.exit(1);
}
{
  const A = split(cur);
  if (!swapAt(A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)')), '2 Is past Rcpo'))
    process.exit(1);
}
show('Rcpo|Is|Pc');

// rcpo-3 add Pu after Is: Rcpo|Is|Pu|Pc?
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const n = [...A];
  n.splice(iIs + 1, 0, 'r_10 \\Pu');
  if (!go(join(n), '3 rcpo-3 add Pu after Is')) {
    // try add between Rcpo and Is
    const B = split(cur);
    const iRc = B.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
    const n2 = [...B];
    n2.splice(iRc + 1, 0, 'r_10 \\Pu');
    if (!go(join(n2), '3b add Pu between Rcpo|Is')) process.exit(1);
  }
}
show('with Pu');

// Get Rcpo|Pu contiguous: if Rcpo|Is|Pu, swap Is past Pu: Rcpo|Pu|Is
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (kk(A[iIs + 1]!) === kk('r_10 \\Pu')) {
    if (!swapAt(iIs, '4 Pu past Is → Rcpo|Pu|Is')) process.exit(1);
  }
}
show('Rcpo|Pu|Is');

// Drop Rcpo via R-i-null
{
  const A = split(cur);
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  const n = [...A];
  n.splice(iRc, 1);
  if (!go(join(n), '5 drop Rcpo')) process.exit(1);
}
show('after drop Rcpo');

// Now Pu|Is|Pc|Is(r1)|Cpo|... — park Is(r1) and Cpo|On|Rcpo(r1) LEFT of Pu|Is|Pc
// First: Is(r1) past Pc left — blocked by Cpo. Move Is(r1) past Cpo first then... 
// Move Cpo left past Is(r1) past Pc past Is past Pu

// Bubble Cpo left to before Pu
{
  for (let g = 0; g < 12; g++) {
    const A = split(cur);
    const iC = A.findIndex((x) => kk(x) === kk('Cpo(r_10)'));
    const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
    if (iC < 0 || iC <= iPu) break;
    if (!swapAt(iC - 1, `6 Cpo left past ${kk(A[iC - 1]!)}`)) {
      console.log('Cpo left stuck after', kk(A[iC - 1]!));
      break;
    }
  }
}
show('Cpo parked');

// Bubble Is(r1) left past Pc, Is, Pu, Cpo?
{
  for (let g = 0; g < 12; g++) {
    const A = split(cur);
    const iR = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
    const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
    if (iR < 0 || iR < iIs) break;
    if (!swapAt(iR - 1, `7 Is(r1) left past ${kk(A[iR - 1]!)}`)) {
      console.log('Is(r1) left stuck after', kk(A[iR - 1]!));
      break;
    }
  }
}
show('Is(r1) parked');

// Bubble On, Rcpo(r1) left as well until Is|Pc has only &Tm or Os after? 
{
  for (let g = 0; g < 15; g++) {
    const A = split(cur);
    const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
    const right = A[iPc + 1];
    if (!right || kk(right) === kk('&Tm(r_10)') || kk(right) === kk('r_1 \\Os')) break;
    // move right item left past Pc (i.e. swap at iPc)
    if (!swapAt(iPc, `8 clear right ${kk(right)}`)) {
      console.log('cannot clear', kk(right));
      break;
    }
  }
}
show('Pc right cleared?');

{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  console.log('around', A.slice(iIs - 1, iIs + 3).map(kk).join(' | '));
  if (kk(A[iIs + 1]!) === kk('r_1 \\Pc r_10')) {
    if (!swapAt(iIs, '9 Is past Pc')) process.exit(1);
  } else {
    console.log('Is not before Pc');
  }
}
show('RESULT');
console.log('tgt', split(TARGET).map(kk).join(' | '));
console.log('match cluster?', split(cur).map(kk).join(' | ').includes('Pcr_10 | IsCpo(r_1;r) | IsCpo(i;r_10)'));
