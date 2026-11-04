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
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const n = [...A];
  n.splice(iPu, 1);
  if (!go(join(n), '1 drop Pu')) process.exit(1);
}
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (!swapAt(iIs, '2 Is past Rcpo')) process.exit(1);
}
show('Rcpo|Is|Pc|Is(r1)');

// Is(r1) past Pc
{
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (!swapAt(iPc, '3 Is(r1) past Pc')) {
    // park left blockers past Rcpo
    console.log('trying park nPu and Is(i;r) past Rcpo');
  }
}

// Park nPu past iOn? First move Is(i;r) and nPu past Rcpo via adjacent swaps
// Current: In|nPu|Is(i;r)|iOn|nPcr|Rcpo|Is|Pc|Is(r1)
// Move iOn past nPcr? iOn|nPcr → nPcr|iOn — then iOn past Rcpo FAIL
// Move nPcr left past iOn past Is(i;r) past nPu — park nPcr far left
{
  const A = split(cur);
  // iOn|nPcr|Rcpo — swap iOn with nPcr first to get nPcr|iOn|Rcpo? 
  const iOn = A.findIndex((x) => kk(x) === kk('i \\On'));
  if (kk(A[iOn + 1]!) === kk('r_10 \\nPc r')) {
    // try nPcr left past iOn: swap at iOn
    if (!swapAt(iOn, '3a nPcr left past iOn')) process.exit(1);
  }
}
show('nPcr|iOn|Rcpo?');
{
  // Is(i;r)|nPcr|iOn|Rcpo — nPcr left past Is(i;r)
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  if (kk(A[iIs + 1]!) === kk('r_10 \\nPc r')) {
    if (!swapAt(iIs, '3b nPcr left past Is(i;r)')) process.exit(1);
  }
}
{
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
  if (kk(A[iN + 1]!) === kk('r_10 \\nPc r')) {
    if (!swapAt(iN, '3c nPcr left past nPu')) process.exit(1);
  }
}
show('nPcr parked left');

// Now try Is(r1) past Pc again
{
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (!swapAt(iPc, '4 Is(r1) past Pc')) {
    console.log('still fail — try nPu past Rcpo');
  }
}

// nPu past iOn, past Rcpo (nPcr already left)
{
  const A = split(cur);
  // expect In|nPcr|nPu|Is(i;r)|iOn|Rcpo|Is|Pc|Is(r1) OR In|nPcr|Is|nPu|...
  console.log('cur', split(cur).map(kk).join(' | '));
}

// Move Is(i;r) past iOn past Rcpo
{
  let guard = 0;
  while (guard++ < 10) {
    const A = split(cur);
    const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
    const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
    if (iIs < 0 || iRc < 0 || iIs > iRc) break;
    if (!swapAt(iIs, `5 Is(i;r) right ${guard}`)) break;
  }
}
show('after Is(i;r) bubble');

{
  let guard = 0;
  while (guard++ < 10) {
    const A = split(cur);
    const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
    const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
    if (iN < 0 || iRc < 0 || iN > iRc) break;
    if (!swapAt(iN, `6 nPu right ${guard}`)) break;
  }
}
show('after nPu bubble');

{
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (!swapAt(iPc, '7 Is(r1) past Pc')) process.exit(1);
}
show('after Is(r1) past Pc');

// Is(r1) past Is10?
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (kk(A[iIs + 1]!) === kk('IsCpo(r_1;r)')) {
    if (!swapAt(iIs, '8 Is(r1) past Is10')) {
      console.log('Is(r1)↛Is10 — try Is past Pc first with Is(r1) between?');
      // Rcpo|Is|Is(r1)|Pc — Is past Is(r1)? 
    }
  }
}
show('cur');
console.log('tgt', split(TARGET).map(kk).join(' | '));
