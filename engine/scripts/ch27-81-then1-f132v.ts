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
  const n = [...A];
  n.splice(
    A.findIndex((x) => kk(x) === kk('r_10 \\Pu')),
    1
  );
  if (!go(join(n), '1 drop Pu')) process.exit(1);
}
{
  const A = split(cur);
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  if (!swapAt(iRc, '2 Rcpo past Pc')) process.exit(1);
}
show('nPcr|Is|Pc|Rcpo');

// Park iOn right past nPcr, Is, Pc — land between Pc and Rcpo or after Is before Pc
{
  const A = split(cur);
  const iOn = A.findIndex((x) => kk(x) === kk('i \\On'));
  // expect iOn|nPcr|Is|Pc|Rcpo
  if (kk(A[iOn + 1]!) === kk('r_10 \\nPc r')) {
    if (!swapAt(iOn, '3a iOn past nPcr')) process.exit(1);
  }
}
{
  const A = split(cur);
  const iOn = A.findIndex((x) => kk(x) === kk('i \\On'));
  if (kk(A[iOn + 1]!) === kk('IsCpo(i;r_10)')) {
    if (!swapAt(iOn, '3b iOn past Is')) process.exit(1);
  }
}
show('nPcr|Is|iOn|Pc|Rcpo?');
{
  const A = split(cur);
  const iOn = A.findIndex((x) => kk(x) === kk('i \\On'));
  if (kk(A[iOn + 1]!) === kk('r_1 \\Pc r_10')) {
    if (!swapAt(iOn, '3c iOn past Pc')) process.exit(1);
  }
}
show('after iOn park');

// Is past nPcr now? expect nPcr|Is|... with iOn not left of nPcr|Is
{
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('r_10 \\nPc r'));
  if (kk(A[iNpc + 1]!) === kk('IsCpo(i;r_10)')) {
    if (!swapAt(iNpc, '4 Is past nPcr')) process.exit(1);
  } else {
    show('nPcr/Is not adj');
  }
}
show('after Is past nPcr');

// Get to Is|Pc|nPcr|Rcpo
{
  const A = split(cur);
  // possible: Is|nPcr|iOn|Pc|Rcpo or Is|nPcr|Pc|iOn|Rcpo
  console.log('state', A.map(kk).join(' | '));
}

// Move nPcr past whatever until before Rcpo after Pc
{
  for (let g = 0; g < 8; g++) {
    const A = split(cur);
    const iNpc = A.findIndex((x) => kk(x) === kk('r_10 \\nPc r'));
    const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
    const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
    // done when Is|Pc|nPcr|Rcpo
    const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
    if (iIs + 1 === iPc && iPc + 1 === iNpc && iNpc + 1 === iRc) break;
    if (iNpc < 0 || iNpc + 1 >= A.length) break;
    if (iNpc > iRc) break;
    if (!swapAt(iNpc, `5 nPcr past ${kk(A[iNpc + 1]!)}`)) {
      console.log('nPcr stuck');
      break;
    }
  }
}
show('aim Is|Pc|nPcr|Rcpo');

// Also need Is(r1) not between — may need to move Is(r1) first
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  console.log('Is', iIs, 'Pc', iPc, 'between', A.slice(iIs, iPc + 2).map(kk).join(' | '));
  if (iIs + 1 === iPc) {
    // check for Is|Pc|nPcr|Rcpo or Is|Pc|nPcr|...
    const iNpc = A.findIndex((x) => kk(x) === kk('r_10 \\nPc r'));
    const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
    if (iPc + 1 === iNpc && (iNpc + 1 === iRc || true)) {
      if (!swapAt(iIs, '6 Is past Pc ★')) process.exit(1);
    }
  }
}
show('RESULT');
console.log('tgt', split(TARGET).map(kk).join(' | '));
console.log('cur', split(cur).map(kk).join(' | '));
