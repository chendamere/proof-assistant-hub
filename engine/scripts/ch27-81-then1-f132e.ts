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
const path: string[] = [cur];
function go(nxt: string, label: string) {
  const j = just(81, cur, nxt, hyp);
  console.log(label, j ?? 'FAIL');
  if (!j) {
    console.log('  L', split(cur).map(kk).join(' | '));
    console.log('  R', split(nxt).map(kk).join(' | '));
    return false;
  }
  cur = fp(nxt);
  path.push(cur);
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
console.log('R133', split(TARGET).map(kk).join(' | '));

// 1 drop r10 Pu
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const n = [...A];
  n.splice(iIs + 1, 1); // drop Pu after Is10
  if (!go(join(n), '1 drop Pu')) process.exit(1);
}

// 2 Is10 past nPcr so nPcr sits between Is and Rcpo/Pc
{
  const A = split(cur);
  // expect ... nPcr | Is10 | Rcpo | Pc ...
  const iNpc = A.findIndex((x) => kk(x) === kk('r_10 \\nPc r'));
  if (iNpc >= 0 && kk(A[iNpc + 1]!) === kk('IsCpo(i;r_10)')) {
    if (!swapAt(iNpc, '2 Is10 past nPcr')) process.exit(1);
  } else {
    show('unexpected after drop');
  }
}

// 3 Rcpo past Pc: Is10|nPcr|Rcpo|Pc → Is10|nPcr|Pc|Rcpo
{
  const A = split(cur);
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  if (!swapAt(iRc, '3 Rcpo past Pc')) process.exit(1);
}

// 4 nPcr past Pc: Is10|nPcr|Pc|Rcpo → Is10|Pc|nPcr|Rcpo
{
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('r_10 \\nPc r'));
  if (!swapAt(iNpc, '4 nPcr past Pc')) process.exit(1);
}

// 5 Is10 past Pc: Is10|Pc|nPcr|Rcpo → Pc|Is10|nPcr|Rcpo
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (!swapAt(iIs, '5 Is10 past Pc')) process.exit(1);
}

show('after Is past Pc');

// Continue toward R133: need Pc | Is10 | Is(r1) | Cpo | r10On | Rcpo(r1) | ...
// Current likely: ... | iOn | Pc | Is10 | nPcr | Rcpo(i) | Is(r1) | Cpo | On | Rcpo(r1) | ...
// Move nPcr past Rcpo(i)? or park nPcr left, or past Is(r1) cluster?

// Try nPcr past Rcpo(i)
{
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('r_10 \\nPc r'));
  if (kk(A[iNpc + 1]!) === kk('Rcpo(i;r_10)')) {
    if (!swapAt(iNpc, '6a nPcr past Rcpo(i)')) {
      console.log('nPcr↛Rcpo as expected');
    }
  }
}

// Park nPcr left past Is10 then past Pc then past iOn etc.
{
  const A = split(cur);
  // Pc | Is10 | nPcr | Rcpo
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (kk(A[iIs + 1]!) === kk('r_10 \\nPc r')) {
    if (!swapAt(iIs, '6b nPcr left past Is10')) process.exit(1);
  }
}
{
  const A = split(cur);
  // Pc | nPcr | Is10 | Rcpo — move nPcr left past Pc
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (kk(A[iPc + 1]!) === kk('r_10 \\nPc r')) {
    if (!swapAt(iPc, '6c nPcr left past Pc')) process.exit(1);
  }
}
show('nPcr parked left of Pc');

// Now Pc|Is10|Rcpo contig — but wait we need Is10 already past Pc which we did then undid relative to nPcr
// Current: ... nPcr | Pc | Is10 | Rcpo ...
// Is that R shape for the cluster? R133 wants Pc|Is10|Is(r1)|... without Rcpo(i) maybe?

console.log('diff vs R133:');
const A = split(cur).map(kk);
const B = split(TARGET).map(kk);
console.log('cur', A.join(' | '));
console.log('tgt', B.join(' | '));

// Bubble remaining: need to drop Rcpo(i) or move it?
// Check if Rcpo(i) is in TARGET
console.log('tgt has Rcpo(i)?', B.some((x) => x.includes('Rcpo(i;')));
console.log('cur has Rcpo(i)?', A.some((x) => x.includes('Rcpo(i;')));
console.log('tgt has nPcr?', B.some((x) => x.includes('nPc')));
console.log('cur has nPcr?', A.some((x) => x.includes('nPc')));
