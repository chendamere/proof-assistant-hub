import { just, stepsFor, hypFor, fingerprint as fp, ensure } from './ch27-lab';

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

// Rcpo past Pc
{
  const A = split(cur);
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  if (kk(A[iRc + 1]!) === kk('r_1 \\Pc r_10')) swapAt(iRc, 'Rcpo/Pc');
}
show('a');

// IsCpo past Pc
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (kk(A[iIs + 1]!) === kk('r_1 \\Pc r_10')) swapAt(iIs, 'Is10/Pc');
}
show('b');

// rev rcpo-3
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  console.log('contig', iIs, iRc);
  if (iRc === iIs + 1) {
    const n = A.slice();
    n.splice(iIs + 1, 0, 'r_10 \\Pu');
    go(join(n), 'rev rcpo-3');
  }
}
show('c');

// r10Pu past Rcpo — Pc is now LEFT of IsCpo, so nothing blocking after Rcpo except IsCpo(r1)
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  console.log('after Rcpo', kk(A[iPu + 1]!), kk(A[iPu + 2]!));
  if (kk(A[iPu + 1]!) === kk('Rcpo(i;r_10)')) swapAt(iPu, 'r10Pu/Rcpo');
}
show('d');

// Move Pc right past IsCpo, Rcpo, r10Pu to sit after r10Pu
for (let g = 0; g < 6; g++) {
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  if (iPc === iPu + 1) break;
  if (iPc < iPu && swapAt(iPc, `PcR ${kk(A[iPc + 1]!)}`)) continue;
  break;
}
show('final');
console.log('MATCH', fp(cur) === fp(R));
console.log('cur', split(cur).map(kk).join(' | '));
console.log('R  ', split(R).map(kk).join(' | '));
