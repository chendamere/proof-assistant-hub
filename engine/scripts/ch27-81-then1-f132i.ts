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

// 1 drop Pu
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const n = [...A];
  n.splice(iPu, 1);
  if (!go(join(n), '1 drop Pu')) process.exit(1);
}

// 2 Is past Rcpo
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (!swapAt(iIs, '2 Is past Rcpo')) process.exit(1);
}
show('Rcpo|Is|Pc');

// 3 Is past Pc?
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (!swapAt(iIs, '3 Is past Pc')) {
    console.log('Is↔Pc failed with Rcpo on left — probe');
  }
}
show('after 3');

// Probe helpers
console.log(
  'bare Rcpo|Is|Pc',
  just(
    81,
    ',Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,',
    ',Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r_10),',
    hyp
  ) ?? 'null'
);
console.log(
  'nPcr|Rcpo|Is|Pc',
  just(
    81,
    ',r_10 \\nPc r,Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,',
    ',r_10 \\nPc r,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r_10),',
    hyp
  ) ?? 'null'
);
console.log(
  'Rcpo past Pc from Rcpo|Is|Pc — no not adjacent',
  just(
    81,
    ',Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,',
    ',IsCpo(i;r_10),Rcpo(i;r_10),r_1 \\Pc r_10,',
    hyp
  ) ?? 'null'
);

// Alternative: from Is|Rcpo|Pc (before Is past Rcpo): Rcpo past Pc first, THEN Is past Rcpo?
// Reset mentally: after drop Is|Rcpo|Pc → Rcpo past Pc → Is|Pc|Rcpo → Is past Pc blocked by nPcr
// From Rcpo|Is|Pc: move Is past Is(r1) first? Is|Pc|Is(r1) — Is not past Pc yet

// From Rcpo|Is|Pc|Is(r1): Pc past Is(r1) already adjacent. 
// Move Is(r1) left past Pc past Is past Rcpo?
{
  // continue from current state
  const A = split(cur);
  // if still Rcpo|Is|Pc|Is(r1)
  if (
    kk(A.find((_, i, arr) => kk(arr[i]!) === kk('Rcpo(i;r_10)'))!) &&
    true
  ) {
    const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
    if (iPc >= 0 && kk(A[iPc + 1]!) === kk('IsCpo(r_1;r)')) {
      // try Is(r1) past Pc left? that's Pc past Is(r1) reverse — want Is(r1) further left
      // Is(r1) past Pc: Pc|Is(r1) → Is(r1)|Pc
      if (!swapAt(iPc, '4 Is(r1) past Pc')) {
        /* */
      }
    }
  }
}
show('after 4');

// Try: go back — from after drop, Rcpo past Pc, then park nPcr using Is past Rcpo trick
// Actually reset path: drop, Rcpo past Pc, Is past Rcpo on Is|Pc|Rcpo?
console.log('\n--- reset path B ---');
cur = steps[132]!;
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const n = [...A];
  n.splice(iPu, 1);
  go(join(n), 'B1 drop Pu');
}
{
  const A = split(cur);
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  swapAt(iRc, 'B2 Rcpo past Pc');
}
show('B Is|Pc|Rcpo');
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  // Is|Pc|Rcpo — Is past Pc blocked. Try Is past Pc with only moving... 
  // First Is(r1) past Rcpo into between: need Rcpo|Is(r1) from Is|Pc|Rcpo|Is(r1)
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  if (kk(A[iRc + 1]!) === kk('IsCpo(r_1;r)')) {
    swapAt(iRc, 'B3 Is(r1) past Rcpo');
  }
}
show('B after Is(r1)');
{
  const A = split(cur);
  // Is|Pc|Is(r1)|Rcpo — Is past Pc?
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (!swapAt(iIs, 'B4 Is past Pc')) {
    console.log('still blocked');
  }
}
show('B final');
console.log('tgt', split(TARGET).map(kk).join(' | '));
