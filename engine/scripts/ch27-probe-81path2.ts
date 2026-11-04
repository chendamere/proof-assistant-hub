import { just, hypFor, fingerprint as fp, ensure, stepsFor } from './ch27-lab.ts';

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
const hyp = hypFor(81, 0);
let cur =
  ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\nPc r,r_1 \\nPc r,r_1 \\Pc r_10,Cpo(r),r \\Pu,r \\On,r_1 \\On,r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';

function go(next: string, label: string) {
  const h = just(81, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  return true;
}
function show(tag: string) {
  console.log('>>', tag, split(cur).map(kk).join(' | '));
}
function swapAt(i: number, label: string) {
  const A = split(cur);
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  return go(join(n), `${label} (${kk(A[i]!)}↔${kk(A[i + 1]!)})`);
}

show('start');

// undup
{
  const A = split(cur);
  const idxs = A.map((x, i) => (kk(x) === kk('r_1 \\nPc r') ? i : -1)).filter((i) => i >= 0);
  if (idxs.length >= 2 && idxs[1] === idxs[0]! + 1) {
    const n = A.slice();
    n.splice(idxs[1]!, 1);
    go(join(n), 'undup');
  }
}
show('undup');

// List all legal adjacent swaps
function listOk(tag: string) {
  const A = split(cur);
  console.log('legal@' + tag);
  for (let i = 0; i + 1 < A.length; i++) {
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const h = just(81, cur, join(n), hyp);
    if (h) console.log(`  ${i}: ${kk(A[i]!)} ↔ ${kk(A[i + 1]!)}  ${h}`);
  }
}
listOk('after undup');

// Strategy: park rPu far right, then see if Cpo can follow past Ons
console.log('\n=== park rPu far right ===');
for (let g = 0; g < 10; g++) {
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  if (iPu < 0 || iPu + 1 >= A.length) break;
  if (kk(A[iPu + 1]!) === kk('Rcpo(r_1;r)')) break;
  if (!swapAt(iPu, 'rPuR')) break;
}
show('rPu parked');
listOk('rPu parked');

// Move Cpo right as far as possible
console.log('\n=== park Cpo right ===');
for (let g = 0; g < 10; g++) {
  const A = split(cur);
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r)'));
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  if (iC < 0 || iC + 1 >= A.length || iC > iPu) break;
  if (!swapAt(iC, 'CpoR')) {
    // if blocked by On, try move On right first?
    break;
  }
}
show('Cpo try');

// Alt: move nPc right to meet rPu
cur =
  ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\nPc r,r_1 \\Pc r_10,Cpo(r),r \\Pu,r \\On,r_1 \\On,r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';
show('\nALT start undupped');
console.log('\n=== move nPc right to rPu ===');
for (let g = 0; g < 10; g++) {
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  if (iNpc < 0 || iPu < 0) break;
  if (Math.abs(iNpc - iPu) === 1) {
    console.log('adjacent!');
    break;
  }
  if (iNpc < iPu) {
    if (!swapAt(iNpc, 'nPcR')) break;
  } else break;
}
show('nPc to rPu');
// fold?
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  const iNpc = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r') && Math.abs(
    A.findIndex((y) => kk(y) === kk('r \\Pu')) - A.indexOf(x)
  ) <= 99);
  const idxs = A.map((x, i) => (kk(x) === kk('r_1 \\nPc r') ? i : -1)).filter((i) => i >= 0);
  const ni = idxs.find((i) => Math.abs(i - iPu) === 1);
  console.log('fold idxs', idxs, 'iPu', iPu, 'ni', ni);
  if (ni != null) {
    const lo = Math.min(ni, iPu);
    const n = A.slice();
    n.splice(lo, 2, 'IsCpo(r_1;r)');
    go(join(n), 'fold');
    show('folded');
    listOk('folded');
  }
}

// Target R
const steps = stepsFor(81, 'then', 0).map(fp);
const fi = steps.findIndex((_, i) => i + 1 < steps.length && !just(81, steps[i]!, steps[i + 1]!, hyp));
console.log('\nTARGET R', split(steps[fi + 1]!).map(kk).join(' | '));
console.log('TARGET L', split(steps[fi]!).map(kk).join(' | '));
