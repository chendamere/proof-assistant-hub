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
const mids: string[] = [];
function go(nxt: string, label: string) {
  const j = just(81, cur, nxt, hyp);
  console.log(label, j ?? 'FAIL');
  if (!j) {
    console.log('  L', split(cur).map(kk).join(' | '));
    console.log('  R', split(nxt).map(kk).join(' | '));
    return false;
  }
  cur = fp(nxt);
  mids.push(cur);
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
  if (!go(join(n), 'drop Pu')) process.exit(1);
}
if (!swapAt(split(cur).findIndex((x) => kk(x) === kk('IsCpo(i;r_10)')), 'Is past Rcpo'))
  process.exit(1);
show('start clear');

// Move Is(r1) to just before Os (past Cpo, On, Rcpo(r1))
for (const _ of [0, 1, 2]) {
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  const next = kk(A[i + 1]!);
  if (next === kk('r_1 \\Os') || next === kk('&Tm(r_10)')) break;
  if (!swapAt(i, `Is(r1) past ${next}`)) process.exit(1);
}
show('Is(r1) parked near Os');

// Repeatedly: if something other than Os/Tm is right after Pc, move it left past Pc
// until Pc's right is Os or Tm or Is(r1) — then move those left of Rcpo too
function pcIndex() {
  return split(cur).findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
}
function rcpoIndex() {
  return split(cur).findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
}

for (let g = 0; g < 30; g++) {
  const A = split(cur);
  const iPc = pcIndex();
  const right = kk(A[iPc + 1]!);
  if (right === kk('&Tm(r_10)')) {
    console.log('Pc is last before Tm only — still Tm after');
    break;
  }
  // Goal: make Pc the last non-Tm item, with everything else left of Rcpo|Is|Pc
  if (iPc === A.length - 2 && kk(A[A.length - 1]!) === kk('&Tm(r_10)')) {
    console.log('Pc almost terminal');
    break;
  }
  if (right === kk('r_1 \\Os')) {
    // move Os left past Pc, then continue left past Is, past Rcpo
    if (!swapAt(iPc, 'Os left past Pc')) break;
    continue;
  }
  if (right === kk('IsCpo(r_1;r)')) {
    if (!swapAt(iPc, 'Is(r1) left past Pc')) {
      console.log('Is(r1) cannot past Pc');
      break;
    }
    continue;
  }
  // general: move right item left past Pc
  if (!swapAt(iPc, `left past Pc: ${right}`)) {
    console.log('cannot move', right, 'left past Pc — try move further right first');
    // move right item further right
    const i = iPc + 1;
    if (i + 1 < A.length && !swapAt(i, `push right ${kk(A[i + 1]!)}`)) {
      break;
    }
  }
}
show('after Pc-clear loop');

// Now move items that are between Is and Pc or between Rcpo and Is left of Rcpo
// And move items between Pc and end left of Rcpo
for (let g = 0; g < 40; g++) {
  const A = split(cur);
  const iRc = rcpoIndex();
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const iPc = pcIndex();
  // Ideal: Rcpo | Is | Pc | (Tm?) with all else left of Rcpo
  if (iRc + 1 === iIs && iIs + 1 === iPc && iPc >= A.length - 2) {
    console.log('IDEAL Rcpo|Is|Pc achieved');
    break;
  }
  // If something between Rcpo and Is, move it left past Rcpo
  if (iRc + 1 < iIs) {
    if (!swapAt(iRc, `past Rcpo ${kk(A[iRc + 1]!)}`)) {
      console.log('stuck past Rcpo', kk(A[iRc + 1]!));
      break;
    }
    continue;
  }
  // If something between Is and Pc, move it left past Is (toward Rcpo)
  if (iIs + 1 < iPc) {
    if (!swapAt(iIs, `past Is ${kk(A[iIs + 1]!)}`)) {
      console.log('stuck past Is', kk(A[iIs + 1]!));
      break;
    }
    continue;
  }
  // If something after Pc (except Tm), move left past Pc
  if (iPc + 1 < A.length && kk(A[iPc + 1]!) !== kk('&Tm(r_10)')) {
    if (!swapAt(iPc, `past Pc ${kk(A[iPc + 1]!)}`)) {
      console.log('stuck past Pc', kk(A[iPc + 1]!));
      break;
    }
    continue;
  }
  break;
}
show('pre Is-Pc');

{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const iPc = pcIndex();
  console.log('Is/Pc', iIs, iPc, A.slice(iIs, iPc + 2).map(kk).join(' | '));
  if (iIs + 1 === iPc) {
    if (!swapAt(iIs, 'Is past Pc ★')) {
      // if Tm after, try without — known null with Tm+Rcpo
      console.log('Is past Pc failed; try drop Tm interaction');
    }
  }
}
show('RESULT');
console.log('tgt', split(TARGET).map(kk).join(' | '));
console.log('mids', mids.length);
