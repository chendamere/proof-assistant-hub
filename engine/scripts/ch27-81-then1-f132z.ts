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
// Unfold Is10 instead of drop Pu — get i nPc r10 | r10 Pu | r10 Pu | Rcpo, undup
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  // L has Is|Pu|Rcpo — unfold Is replaces Is with i nPc r10, r10 Pu → i nPc|r10 Pu|r10 Pu|Rcpo
  const n = [...A];
  n.splice(iIs, 1, 'i \\nPc r_10', 'r_10 \\Pu');
  if (!go(join(n), '1 unfold Is10')) process.exit(1);
}
show('after unfold');
// undup Pu
{
  const A = split(cur);
  const idxs = A.map((x, i) => (kk(x) === kk('r_10 \\Pu') ? i : -1)).filter((i) => i >= 0);
  if (idxs.length >= 2) {
    const n = [...A];
    n.splice(idxs[1]!, 1);
    if (!go(join(n), '2 undup Pu')) process.exit(1);
  }
}
show('unduped');

// Now i nPc r10 | r10 Pu | Rcpo | Pc | Is(r1) | ...
// Move i nPc and Pu past Pc and Is(r1) then fold Is on the right of Pc|Is(r1)
{
  for (let g = 0; g < 8; g++) {
    const A = split(cur);
    const iNpc = A.findIndex((x) => kk(x) === kk('i \\nPc r_10'));
    const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
    if (iNpc > iPc) break;
    if (!swapAt(iNpc, `3 i nPc past ${kk(A[iNpc + 1]!)}`)) break;
  }
}
{
  for (let g = 0; g < 8; g++) {
    const A = split(cur);
    const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
    const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
    // want both past Is(r1) too
    const iR1 = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
    if (iPu > iR1) break;
    if (!swapAt(iPu, `4 Pu past ${kk(A[iPu + 1]!)}`)) break;
  }
}
show('pieces past Pc/Is(r1)?');

// Fold Is10 = i nPc r10, r10 Pu when adjacent
{
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('i \\nPc r_10'));
  if (iNpc >= 0 && kk(A[iNpc + 1]!) === kk('r_10 \\Pu')) {
    const n = [...A];
    n.splice(iNpc, 2, 'IsCpo(i;r_10)');
    if (!go(join(n), '5 fold Is10')) process.exit(1);
  } else {
    console.log('not adj for fold', A.map(kk).join(' | '));
  }
}
show('RESULT');
console.log('tgt', split(TARGET).map(kk).join(' | '));
console.log('cur', split(cur).map(kk).join(' | '));
console.log('match?', fp(cur) === fp(TARGET));
