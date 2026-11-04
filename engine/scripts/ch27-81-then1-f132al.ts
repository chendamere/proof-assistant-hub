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

// setup through Is(r1)|Pu|Cpo|Os|...|Rcpo at end (from ak through step 9)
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
for (let g = 0; g < 4; g++) {
  const A = split(cur);
  const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  if (iR1 === A.length - 1) break;
  if (!swapAt(iR1, `5 ${kk(A[iR1 + 1]!)}`)) break;
}
swapAt(split(cur).findIndex((x) => kk(x) === kk('r_10 \\Pu')), '6');
// On past Is(r1), Os — stop before Tm
{
  const A = split(cur);
  const iOn = A.findIndex((x) => kk(x) === kk('r_10 \\On'));
  if (kk(A[iOn + 1]!) === kk('IsCpo(r_1;r)')) swapAt(iOn, '7a On past Is(r1)');
}
{
  const A = split(cur);
  const iOn = A.findIndex((x) => kk(x) === kk('r_10 \\On'));
  if (kk(A[iOn + 1]!) === kk('r_1 \\Os')) swapAt(iOn, '7b On past Os');
}
swapAt(split(cur).findIndex((x) => kk(x) === kk('Cpo(r_10)')), '8 Is(r1) left Cpo');
swapAt(split(cur).findIndex((x) => kk(x) === kk('r_10 \\Pu')), '9 Pu past Is(r1)');
show('Is(r1)|Pu|Cpo|Os|On|Tm|Rcpo');

// Tm past Rcpo, On past Rcpo, Os past ... , Cpo past Rcpo
{
  const A = split(cur);
  const iTm = A.findIndex((x) => kk(x) === kk('&Tm(r_10)'));
  const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  if (iTm + 1 === iR1) {
    if (!swapAt(iTm, '10 Tm past Rcpo')) process.exit(1);
  }
}
{
  const A = split(cur);
  const iOn = A.findIndex((x) => kk(x) === kk('r_10 \\On'));
  if (kk(A[iOn + 1]!) === kk('Rcpo(r_1;r)')) {
    if (!swapAt(iOn, '11 On past Rcpo')) process.exit(1);
  }
}
{
  const A = split(cur);
  const iOs = A.findIndex((x) => kk(x) === kk('r_1 \\Os'));
  if (kk(A[iOs + 1]!) === kk('Rcpo(r_1;r)') || kk(A[iOs + 1]!) === kk('Cpo(r_10)')) {
    // if Os|Cpo|Rcpo, first Cpo past Rcpo after Os past Cpo?
    if (kk(A[iOs + 1]!) === kk('Cpo(r_10)')) {
      // Os past Cpo?
      if (!swapAt(iOs, '12a Os past Cpo')) {
        // Cpo past Os already done opposite
      }
    }
  }
}
show('mid');

// Cpo past Rcpo when adjacent
{
  for (let g = 0; g < 5; g++) {
    const A = split(cur);
    const iC = A.findIndex((x) => kk(x) === kk('Cpo(r_10)'));
    const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
    if (iC + 1 === iR1) {
      if (!swapAt(iC, '13 Cpo past Rcpo')) process.exit(1);
      break;
    }
    if (iC < iR1 && !swapAt(iC, `13b Cpo past ${kk(A[iC + 1]!)}`)) break;
  }
}
show('after Cpo past Rcpo');

// Move everything between Pu and Rcpo left past Pu; move everything after Rcpo left past Rcpo past Pu
for (let g = 0; g < 25; g++) {
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  if (iPu + 1 === iR1 && iR1 === A.length - 1) {
    console.log('PERFECT Pu|Rcpo at end');
    break;
  }
  // if something between Pu and Rcpo, move it left past Pu
  if (iPu + 1 < iR1) {
    if (!swapAt(iPu, `14 past Pu ${kk(A[iPu + 1]!)}`)) {
      console.log('cannot past Pu', kk(A[iPu + 1]!));
      break;
    }
    continue;
  }
  // if something after Rcpo, move it left past Rcpo
  if (iR1 < A.length - 1) {
    if (!swapAt(iR1, `15 past Rcpo ${kk(A[iR1 + 1]!)}`)) {
      console.log('cannot past Rcpo', kk(A[iR1 + 1]!));
      break;
    }
    continue;
  }
  break;
}
show('pre-drop');

{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  console.log(A.map(kk).join(' | '));
  if (iPu + 1 === iR1 && iR1 === A.length - 1) {
    const n = [...A];
    n.splice(iR1, 1);
    if (!go(join(n), '16 DROP ★★★')) process.exit(1);
  } else {
    console.log('not ready', iPu, iR1, A.length - 1);
    process.exit(1);
  }
}
show('DROPPED');
console.log('cur', split(cur).map(kk).join(' | '));
console.log('tgt', split(TARGET).map(kk).join(' | '));
