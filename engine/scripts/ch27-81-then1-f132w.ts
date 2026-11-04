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
// Is past Rcpo BEFORE Rcpo past Pc
{
  const A = split(cur);
  if (!swapAt(A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)')), '2 Is past Rcpo'))
    process.exit(1);
}
show('nPcr|Rcpo|Is|Pc');

// Park Is(i;r) past iOn, nPcr, Rcpo — sit between Rcpo and Is10
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  if (kk(A[iIs + 1]!) === kk('i \\On')) {
    if (!swapAt(iIs, '3a Is(i;r) past iOn')) process.exit(1);
  }
}
{
  // iOn|Is(i;r)|nPcr|Rcpo|Is10 — Is(i;r) past nPcr?
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  if (kk(A[iIs + 1]!) === kk('r_10 \\nPc r')) {
    if (!swapAt(iIs, '3b Is(i;r) past nPcr')) {
      // try nPcr left past Is(i;r) first — already was
      // unfold Is(i;r)?
      console.log('try unfold Is(i;r)');
      const B = split(cur);
      const j = B.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
      const n = [...B];
      n.splice(j, 1, 'i \\nPc r', 'r \\Pu');
      if (!go(join(n), '3b-unfold Is(i;r)')) process.exit(1);
    }
  }
}
show('after Is(i;r) move/unfold');

// If unfolded, bubble i nPc r and r Pu past Rcpo or park them
{
  const A = split(cur);
  if (A.some((x) => kk(x) === kk('i \\nPc r'))) {
    // try to get them past Rcpo to the right
    for (let g = 0; g < 6; g++) {
      const B = split(cur);
      const iNpc = B.findIndex((x) => kk(x) === kk('i \\nPc r'));
      const iRc = B.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
      if (iNpc < 0 || iNpc > iRc) break;
      if (!swapAt(iNpc, `4a i nPc past ${kk(B[iNpc + 1]!)}`)) break;
    }
    for (let g = 0; g < 6; g++) {
      const B = split(cur);
      const iPu = B.findIndex((x) => kk(x) === kk('r \\Pu'));
      const iRc = B.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
      if (iPu < 0 || iPu > iRc) break;
      if (!swapAt(iPu, `4b r Pu past ${kk(B[iPu + 1]!)}`)) break;
    }
  }
}
show('prefix cleared of Is(i;r)?');

// Park nPu past Rcpo too
{
  for (let g = 0; g < 8; g++) {
    const A = split(cur);
    const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
    const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
    if (iN < 0 || iN > iRc) break;
    if (!swapAt(iN, `5 nPu past ${kk(A[iN + 1]!)}`)) break;
  }
}
show('nPu parked');

// Now nPcr|Rcpo|Is|Pc — wait Is past Rcpo already so Rcpo|Is|Pc. Need nPcr between Pc and Rcpo.
// Current likely: ...|nPcr|Rcpo|...|Is|Pc or nPcr left of Rcpo
// Is past nPcr if nPcr|Is — but we have Rcpo|Is. 
// Move nPcr past Rcpo? nPc↛Rcpo. 
// Move Is past Pc with Rcpo|Is|Pc and nothing after — still have Is(r1) after.

// Switch: Rcpo past Pc was not done. We have Rcpo|Is|Pc|Is(r1).
// For Is|Pc|nPcr|Rcpo we need nPcr between — get nPcr past Is somehow.

// From nPcr|Rcpo|Is|Pc: can't nPcr past Rcpo.
// Reverse Is past Rcpo: Is|Rcpo|Pc, Rcpo past Pc: Is|Pc|Rcpo, then need nPcr between Pc and Rcpo.
// Is past nPcr with cleared Is(i;r)/nPu left?

{
  // First restore Is|Rcpo if needed
  const A = split(cur);
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  console.log('Rcpo at', iRc, 'Is10 at', iIs);
  if (iRc < iIs && iRc + 1 === iIs) {
    // Rcpo|Is — swap back for Is|Rcpo then Rcpo past Pc
    if (!swapAt(iRc, '6 restore Is|Rcpo')) process.exit(1);
  }
}
{
  const A = split(cur);
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  if (kk(A[iRc + 1]!) === kk('r_1 \\Pc r_10')) {
    if (!swapAt(iRc, '7 Rcpo past Pc')) process.exit(1);
  } else if (kk(A[iRc - 1]!) === kk('IsCpo(i;r_10)') && kk(A[iRc + 1]!) === kk('r_1 \\Pc r_10')) {
    if (!swapAt(iRc, '7 Rcpo past Pc')) process.exit(1);
  } else {
    show('unexpected for Rcpo past Pc');
  }
}
show('Is|Pc|Rcpo');

// Is past nPcr — need nPcr|Is. Currently maybe nPcr|...|Is|Pc|Rcpo
{
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('r_10 \\nPc r'));
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  console.log('nPcr', iNpc, 'Is', iIs, 'gap', A.slice(iNpc, iIs + 1).map(kk).join(' | '));
  // bubble obstacles out of the gap, then Is past nPcr
  while (true) {
    const B = split(cur);
    const j = B.findIndex((x) => kk(x) === kk('r_10 \\nPc r'));
    const k = B.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
    if (j + 1 === k) break;
    if (j < 0 || k < 0 || j > k) break;
    // move B[j+1] left past nPcr or right toward Is... move intervening left past nPcr
    if (!swapAt(j, `8 clear gap ${kk(B[j + 1]!)}`)) break;
  }
}
{
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('r_10 \\nPc r'));
  if (kk(A[iNpc + 1]!) === kk('IsCpo(i;r_10)')) {
    if (!swapAt(iNpc, '9 Is past nPcr')) process.exit(1);
  }
}
show('after Is past nPcr');

// nPcr past Pc: Is|nPcr|Pc|Rcpo or Is|Pc|... 
{
  for (let g = 0; g < 6; g++) {
    const A = split(cur);
    const iNpc = A.findIndex((x) => kk(x) === kk('r_10 \\nPc r'));
    const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
    const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
    if (iPc + 1 === iNpc && iNpc + 1 === iRc) break;
    if (iNpc + 1 === iPc) {
      if (!swapAt(iNpc, '10 nPcr past Pc')) process.exit(1);
      break;
    }
    if (iNpc < iPc && !swapAt(iNpc, `10b nPcr past ${kk(A[iNpc + 1]!)}`)) break;
    if (iNpc > iPc) break;
  }
}
show('Is|Pc|nPcr|Rcpo?');

{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (kk(A[iIs + 1]!) === kk('r_1 \\Pc r_10') && kk(A[iIs + 2]!) === kk('r_10 \\nPc r')) {
    if (!swapAt(iIs, '11 Is past Pc ★')) process.exit(1);
  } else {
    console.log('neighbors', A.slice(iIs, iIs + 4).map(kk).join(' | '));
  }
}
show('RESULT');
console.log('tgt', split(TARGET).map(kk).join(' | '));
console.log('cur', split(cur).map(kk).join(' | '));
console.log('match?', fp(cur) === fp(TARGET));
