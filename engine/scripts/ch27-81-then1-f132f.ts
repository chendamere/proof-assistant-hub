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
function bubbleRight(item: string, untilBefore: string | null, label: string) {
  for (let guard = 0; guard < 20; guard++) {
    const A = split(cur);
    const i = A.findIndex((x) => kk(x) === kk(item));
    if (i < 0) return false;
    if (untilBefore && kk(A[i + 1]!) === kk(untilBefore)) return true;
    if (i + 1 >= A.length) return true;
    if (!swapAt(i, `${label} ${guard}`)) return false;
  }
  return false;
}

show('L132');
console.log('R133', split(TARGET).map(kk).join(' | '));

// Park iOn right past nPcr, Is10, Pu, Rcpo, Pc, Is(r1), Cpo, On — sit before Rcpo(r1)
{
  const stops = [
    'r_10 \\nPc r',
    'IsCpo(i;r_10)',
    'r_10 \\Pu',
    'Rcpo(i;r_10)',
    'r_1 \\Pc r_10',
    'IsCpo(r_1;r)',
    'Cpo(r_10)',
    'r_10 \\On',
  ];
  for (const stop of stops) {
    const A = split(cur);
    const iOn = A.findIndex((x) => kk(x) === kk('i \\On'));
    if (iOn < 0) break;
    if (kk(A[iOn + 1]!) === kk(stop) || kk(A[iOn - 1]!) === kk(stop) || true) {
      if (kk(A[iOn + 1]!) === kk(stop)) {
        if (!swapAt(iOn, `park iOn past ${kk(stop)}`)) {
          console.log('stopped parking at', stop);
          break;
        }
      } else {
        // find if iOn is already past this stop
        const iStop = A.findIndex((x) => kk(x) === kk(stop));
        if (iStop >= 0 && iOn > iStop) continue;
        // try swap if adjacent to something we need to pass
        if (iOn + 1 < A.length && !swapAt(iOn, `park iOn past ${kk(A[iOn + 1]!)}`)) {
          console.log('stopped parking before', kk(A[iOn + 1]!));
          break;
        }
      }
    }
  }
}
show('after park iOn');

// Drop Pu if still Is|Pu|Rcpo
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  if (iPu >= 0) {
    const n = [...A];
    n.splice(iPu, 1);
    if (!go(join(n), 'drop Pu')) {
      // need Is|Pu|Rcpo contig — fix order
      show('Pu drop failed');
    }
  }
}
show('after drop');

// Is10 past nPcr
{
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('r_10 \\nPc r'));
  if (iNpc >= 0 && kk(A[iNpc + 1]!) === kk('IsCpo(i;r_10)')) {
    if (!swapAt(iNpc, 'Is10 past nPcr')) process.exit(1);
  } else show('nPcr/Is not adjacent');
}
show('after Is past nPcr');

// Rcpo past Pc if Is|nPcr|Rcpo|Pc or Is|nPcr|Pc|Rcpo
{
  const A = split(cur);
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  if (iRc >= 0 && kk(A[iRc + 1]!) === kk('r_1 \\Pc r_10')) {
    if (!swapAt(iRc, 'Rcpo past Pc')) process.exit(1);
  }
}
// nPcr past Pc: Is|nPcr|Pc|Rcpo
{
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('r_10 \\nPc r'));
  if (iNpc >= 0 && kk(A[iNpc + 1]!) === kk('r_1 \\Pc r_10')) {
    if (!swapAt(iNpc, 'nPcr past Pc')) process.exit(1);
  }
}
// Is past Pc
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (iIs >= 0 && kk(A[iIs + 1]!) === kk('r_1 \\Pc r_10')) {
    if (!swapAt(iIs, 'Is10 past Pc')) process.exit(1);
  }
}
show('after Is past Pc');

// Need Pc|Is(r1)|Is10|Rcpo — currently maybe Pc|Is10|nPcr|Rcpo|Is(r1) or with iOn
// Move Is10|... past Is(r1) or Is(r1) left past Rcpo and Is10
{
  const A = split(cur);
  console.log('cur', A.map(kk).join(' | '));
  console.log('tgt', split(TARGET).map(kk).join(' | '));
}
