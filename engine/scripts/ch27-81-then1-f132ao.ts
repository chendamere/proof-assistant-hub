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
if (!swapAt(split(cur).findIndex((x) => kk(x) === kk('Rcpo(i;r_10)')), '2 Rcpo past Pc'))
  process.exit(1);
show('nPcr|Is|Pc|Rcpo');

// Park iOn between Pc and Rcpo
if (!swapAt(split(cur).findIndex((x) => kk(x) === kk('i \\On')), '3a iOn past nPcr'))
  process.exit(1);
if (!swapAt(split(cur).findIndex((x) => kk(x) === kk('i \\On')), '3b iOn past Is'))
  process.exit(1);
if (!swapAt(split(cur).findIndex((x) => kk(x) === kk('i \\On')), '3c iOn past Pc'))
  process.exit(1);
show('nPcr|Is|Pc|iOn|Rcpo');

// Unfold Is(i;r) and park r Pu past Rcpo; leave i nPc left or park
{
  const A = split(cur);
  const j = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  const n = [...A];
  n.splice(j, 1, 'i \\nPc r', 'r \\Pu');
  if (!go(join(n), '4 unfold Is(i;r)')) process.exit(1);
}
for (let g = 0; g < 8; g++) {
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  if (iPu > iRc) break;
  if (!swapAt(iPu, `5 rPu past ${kk(A[iPu + 1]!)}`)) break;
}
// Park nPu — stay left of nPcr is ok if we can Is past nPcr without nPu left of the pair
// Move nPu past i nPc toward nPcr but stop before nPcr|Is
for (let g = 0; g < 6; g++) {
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
  if (kk(A[iN + 1]!) === kk('r_10 \\nPc r')) break;
  if (!swapAt(iN, `6 nPu past ${kk(A[iN + 1]!)}`)) break;
}
show('before Is past nPcr');

// Probe: is Is past nPcr legal now?
{
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('r_10 \\nPc r'));
  console.log('around nPcr', A.slice(Math.max(0, iNpc - 3), iNpc + 4).map(kk).join(' | '));
  if (kk(A[iNpc + 1]!) === kk('IsCpo(i;r_10)')) {
    if (!swapAt(iNpc, '7 Is past nPcr')) {
      // try moving i nPc and nPu further left past In
      console.log('still blocked');
    }
  }
}
show('after 7');

// If success: nPcr past Pc (past iOn?) to get Is|Pc|nPcr|Rcpo or Is|Pc|iOn|nPcr|Rcpo
{
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('r_10 \\nPc r'));
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (iIs + 1 === iNpc || (iIs >= 0 && iNpc === iIs + 1)) {
    // Is|nPcr|Pc|iOn|Rcpo
    if (kk(A[iNpc + 1]!) === kk('r_1 \\Pc r_10')) {
      if (!swapAt(iNpc, '8 nPcr past Pc')) process.exit(1);
    }
  }
}
show('aim Is|Pc|nPcr');

{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  console.log('around Is', A.slice(iIs, iIs + 5).map(kk).join(' | '));
  if (kk(A[iIs + 1]!) === kk('r_1 \\Pc r_10')) {
    // may have iOn or nPcr after Pc
    if (!swapAt(iIs, '9 Is past Pc ★')) {
      // if iOn between Pc and nPcr/Rcpo, move iOn
      console.log('need adjust');
    }
  }
}
show('RESULT');
console.log('tgt', split(TARGET).map(kk).join(' | '));
console.log('cur', split(cur).map(kk).join(' | '));
console.log('match?', fp(cur) === fp(TARGET));
