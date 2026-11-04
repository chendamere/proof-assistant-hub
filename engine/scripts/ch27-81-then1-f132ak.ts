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

// === setup to Rcpo(r1) at end, Pu stuck before Cpo ===
{
  const A = split(cur);
  const n = [...A];
  n.splice(
    A.findIndex((x) => kk(x) === kk('r_10 \\Pu')),
    1
  );
  go(join(n), '1');
}
swapAt(split(cur).findIndex((x) => kk(x) === kk('IsCpo(i;r_10)')), '2');
{
  const A = split(cur);
  const n = [...A];
  n.splice(
    A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)')) + 1,
    0,
    'r_10 \\Pu'
  );
  go(join(n), '3');
}
swapAt(split(cur).findIndex((x) => kk(x) === kk('IsCpo(r_1;r)')), '4a');
swapAt(split(cur).findIndex((x) => kk(x) === kk('IsCpo(r_1;r)')), '4b');
{
  for (let g = 0; g < 6; g++) {
    const A = split(cur);
    const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
    if (iR1 === A.length - 1) break;
    if (!swapAt(iR1, `5 Rcpo(r1) ${kk(A[iR1 + 1]!)}`)) break;
  }
}
swapAt(split(cur).findIndex((x) => kk(x) === kk('r_10 \\Pu')), '6 Pu past Pc');
show('Pu|Cpo|On|Is(r1)|Os|Tm|Rcpo');

// Park On right past Is(r1), Os, Tm (before Rcpo)
for (let g = 0; g < 6; g++) {
  const A = split(cur);
  const iOn = A.findIndex((x) => kk(x) === kk('r_10 \\On'));
  const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  if (iOn + 1 === iR1) break;
  if (!swapAt(iOn, `7 On past ${kk(A[iOn + 1]!)}`)) break;
}
show('On before Rcpo');

// Is(r1) left past Cpo
{
  const A = split(cur);
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r_10)'));
  if (kk(A[iC + 1]!) === kk('IsCpo(r_1;r)')) {
    if (!swapAt(iC, '8 Is(r1) left past Cpo')) process.exit(1);
  }
}
// Pu past Is(r1)
if (!swapAt(split(cur).findIndex((x) => kk(x) === kk('r_10 \\Pu')), '9 Pu past Is(r1)'))
  process.exit(1);
show('Is(r1)|Pu|Cpo|Os|Tm|On|Rcpo');

// Move Cpo past Os, Tm, On, then past Rcpo OR move Os,Tm,On left past Cpo past Pu past Is(r1)
// Try Cpo past Os
{
  for (let g = 0; g < 8; g++) {
    const A = split(cur);
    const iC = A.findIndex((x) => kk(x) === kk('Cpo(r_10)'));
    const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
    if (iC + 1 === iR1) break; // Cpo|Rcpo
    if (iC > iR1) break;
    if (!swapAt(iC, `10 Cpo past ${kk(A[iC + 1]!)}`)) {
      console.log('Cpo stuck before', kk(A[iC + 1]!));
      break;
    }
  }
}
show('Cpo near Rcpo');

// Cpo past Rcpo to get Pu path clear: want Pu next to Rcpo
{
  const A = split(cur);
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r_10)'));
  if (kk(A[iC + 1]!) === kk('Rcpo(r_1;r)')) {
    if (!swapAt(iC, '11 Cpo past Rcpo')) process.exit(1);
  }
}
show('Pu should reach Rcpo');

// Bubble Pu to Rcpo
for (let g = 0; g < 10; g++) {
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  if (iPu + 1 === iR1) break;
  if (!swapAt(iPu, `12 Pu past ${kk(A[iPu + 1]!)}`)) {
    console.log('Pu stuck', kk(A[iPu + 1]!));
    break;
  }
}
show('Pu|Rcpo last?');

{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  console.log('Pu', iPu, 'R1', iR1, 'len-1', A.length - 1);
  console.log(A.map(kk).join(' | '));
  if (iPu + 1 === iR1 && iR1 === A.length - 1) {
    const n = [...A];
    n.splice(iR1, 1);
    if (!go(join(n), '13 DROP Rcpo(r1) ★★★')) process.exit(1);
  } else if (iPu + 1 === iR1) {
    const n = [...A];
    n.splice(iR1, 1);
    if (!go(join(n), '13 DROP try')) process.exit(1);
  } else process.exit(1);
}
show('DROPPED');
console.log('cur', split(cur).map(kk).join(' | '));
console.log('tgt', split(TARGET).map(kk).join(' | '));
