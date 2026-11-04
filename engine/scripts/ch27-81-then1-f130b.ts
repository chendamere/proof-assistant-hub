import { just, stepsFor, hypFor, fingerprint as fp, ensure } from './ch27-lab';
import fs from 'fs';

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
let cur = steps[130]!;
const R = steps[131]!;
const path: string[] = [];

function go(next: string, label: string) {
  const h = just(81, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  path.push(cur);
  return true;
}
function show(t: string) {
  console.log('>>', t, split(cur).map(kk).join(' | '));
}
function swapAt(i: number, label: string) {
  const A = split(cur);
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  return go(join(n), label);
}

show('L');

// rev rcpo-3
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const n = A.slice();
  n.splice(iIs + 1, 0, 'r_10 \\Pu');
  go(join(n), 'rev rcpo-3');
}
show('added');

// Park Pc right past IsCpo(r1), Cpo, rOn, Rcpo(r1), ... until after r10 cluster or before Os
for (let g = 0; g < 12; g++) {
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  // want Pc to the right of both r10Pu and Rcpo(i;r10) in final order Rcpo|r10Pu|Pc
  // first get Pc right of Rcpo so r10Pu|Rcpo can swap
  if (iPc > iRc && iPc > iPu) break;
  if (!swapAt(iPc, `PcR ${kk(A[iPc + 1]!)}`)) break;
}
show('Pc parked');

// Now r10Pu past Rcpo
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  if (kk(A[iPu + 1]!) === kk('Rcpo(i;r_10)')) swapAt(iPu, 'r10Pu/Rcpo');
}
show('swapped');

// Bring Pc back to just after r10Pu
for (let g = 0; g < 12; g++) {
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  if (iPc === iPu + 1) break;
  if (iPc > iPu + 1 && swapAt(iPc - 1, `PcL ${kk(A[iPc - 1]!)}`)) continue;
  break;
}
show('end');
console.log('MATCH', fp(cur) === fp(R));
console.log('cur', split(cur).map(kk).join(' | '));
console.log('R  ', split(R).map(kk).join(' | '));
