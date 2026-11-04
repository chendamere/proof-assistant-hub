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
// Is(r1) past Cpo, On only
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
// Pu past Pc
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  if (!swapAt(iPu, '5 Pu past Pc')) process.exit(1);
}
show('Pu|Cpo|On|Is(r1)|Rcpo(r1)');

// Park On right past Is(r1), Rcpo(r1), Os
{
  for (let g = 0; g < 6; g++) {
    const A = split(cur);
    const iOn = A.findIndex((x) => kk(x) === kk('r_10 \\On'));
    const next = kk(A[iOn + 1]!);
    if (next === kk('&Tm(r_10)')) break;
    if (!swapAt(iOn, `6 On past ${next}`)) break;
  }
}
show('On parked');

// Now Pu past Cpo
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  if (kk(A[iPu + 1]!) === kk('Cpo(r_10)')) {
    if (!swapAt(iPu, '7 Pu past Cpo')) process.exit(1);
  }
}
show('after Pu past Cpo');

// Move Is(r1) left away from before Rcpo(r1) OR Os past Is(r1) then drop
{
  const A = split(cur);
  // expect ...|Pu|Cpo|Is(r1)|Rcpo(r1)|Os|On?|Tm
  const iR = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  if (kk(A[iR + 1]!) === kk('Rcpo(r_1;r)')) {
    // Os past Is(r1) first? Os is after Rcpo. Move Is(r1) left past Cpo past Pu past Pc past Is
    for (let g = 0; g < 8; g++) {
      const B = split(cur);
      const j = B.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
      const jR = B.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
      if (j < jR && kk(B[j + 1]!) !== kk('Rcpo(r_1;r)')) break;
      if (j + 1 === jR) {
        // move Is(r1) left
        if (!swapAt(j - 1, `8 Is(r1) left ${kk(B[j - 1]!)}`)) break;
      } else break;
    }
  }
}
show('Is(r1) parked');

// Pu to Rcpo(r1)
{
  for (let g = 0; g < 8; g++) {
    const A = split(cur);
    const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
    const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
    if (Math.abs(iPu - iR1) === 1) break;
    if (!swapAt(iPu, `9 Pu past ${kk(A[iPu + 1]!)}`)) break;
  }
}
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  console.log('Pu', iPu, 'R1', iR1, split(cur).map(kk).join(' | '));
  if (Math.abs(iPu - iR1) === 1) {
    const n = [...A];
    n.splice(iR1, 1);
    if (!go(join(n), '10 drop Rcpo(r1)')) process.exit(1);
  } else process.exit(1);
}
show('DROPPED');
console.log('cur', split(cur).map(kk).join(' | '));
console.log('tgt', split(TARGET).map(kk).join(' | '));
