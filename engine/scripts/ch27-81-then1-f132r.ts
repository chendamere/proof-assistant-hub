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
const log: string[] = [];
function go(nxt: string, label: string) {
  const j = just(81, cur, nxt, hyp);
  console.log(label, j ?? 'FAIL');
  if (!j) {
    console.log('  L', split(cur).map(kk).join(' | '));
    console.log('  R', split(nxt).map(kk).join(' | '));
    return false;
  }
  cur = fp(nxt);
  log.push(label + ' :: ' + j);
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
{
  const A = split(cur);
  if (!swapAt(A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)')), '2 Is past Rcpo'))
    process.exit(1);
}
for (const label of ['Cpo(r_10)', 'r_10 \\On', 'Rcpo(r_1;r)']) {
  while (true) {
    const B = split(cur);
    const j = B.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
    const k = B.findIndex((x) => kk(x) === kk(label));
    if (j < 0 || k < 0 || j > k) break;
    if (!swapAt(j, `3 Is(r1) past ${kk(B[j + 1]!)}`)) process.exit(1);
  }
}
{
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (!swapAt(iPc, '4 Cpo left past Pc')) process.exit(1);
}
{
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (!swapAt(iPc, '5 On left past Pc')) process.exit(1);
}
show('base');

// Is(i;r) past nPu first (swap at nPu)
{
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
  if (!swapAt(iN, '6 Is(i;r) past nPu')) process.exit(1);
}
// Bubble nPu right past iOn, nPcr, Rcpo
{
  for (let g = 0; g < 8; g++) {
    const A = split(cur);
    const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
    const iIs10 = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
    if (iN < 0 || iN >= iIs10 - 1) break; // stop just before Is10 / after Rcpo
    if (!swapAt(iN, `7 nPu past ${kk(A[iN + 1]!)}`)) {
      console.log('nPu stuck at', kk(A[iN + 1]!));
      break;
    }
  }
}
show('nPu near Is10');

// Cpo past Is10 with nPu immediately before Is10 or after?
{
  const A = split(cur);
  console.log('around', A.slice(4, 12).map(kk).join(' | '));
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (kk(A[iIs + 1]!) === kk('Cpo(r_10)')) {
    if (!swapAt(iIs, '8 Cpo past Is')) process.exit(1);
  }
}
show('after Cpo/Is');

// On past Is
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (kk(A[iIs + 1]!) === kk('r_10 \\On')) {
    if (!swapAt(iIs, '9 On past Is')) process.exit(1);
  }
}

// Move Cpo, On, nPu left past Rcpo to free Is|Pc
{
  for (let g = 0; g < 10; g++) {
    const A = split(cur);
    const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
    const nxt = kk(A[iRc + 1]!);
    if (nxt === kk('IsCpo(i;r_10)')) break;
    if (!swapAt(iRc, `10 Rcpo past ${nxt}`)) {
      // try item left past Rcpo instead — item is after Rcpo, swap moves it right past Rcpo... 
      // swapAt(iRc) swaps Rcpo with next, moving next left of Rcpo. Good.
      console.log('cannot move', nxt, 'left of Rcpo');
      break;
    }
  }
}
show('Is should meet Pc');

// Clear right of Pc and Is past Pc
{
  for (let g = 0; g < 20; g++) {
    const A = split(cur);
    const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
    const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
    console.log('gap', iIs, iPc, 'right', kk(A[iPc + 1]!));
    if (iIs + 1 === iPc) {
      const right = kk(A[iPc + 1]!);
      if (right === kk('r_1 \\Os') || right === kk('&Tm(r_10)')) {
        if (!swapAt(iIs, '11 Is past Pc ★')) process.exit(1);
        break;
      }
      if (right === kk('IsCpo(r_1;r)')) {
        if (!swapAt(iPc, '11a Is(r1) left')) continue;
        continue;
      }
      if (!swapAt(iPc, `11b clear ${right}`)) {
        console.log('clear fail', right);
        break;
      }
      continue;
    }
    if (iIs < iPc) {
      if (!swapAt(iIs, `11c close ${kk(A[iIs + 1]!)}`)) {
        if (!swapAt(iPc - 1, `11d Pc left ${kk(A[iPc - 1]!)}`)) {
          console.log('cannot close');
          break;
        }
      }
    } else break;
  }
}
show('RESULT');
console.log('tgt', split(TARGET).map(kk).join(' | '));
console.log('cur', split(cur).map(kk).join(' | '));
console.log('match?', fp(cur) === fp(TARGET));
