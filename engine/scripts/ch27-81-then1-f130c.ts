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

// rev rcpo-3
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const n = A.slice();
  n.splice(iIs + 1, 0, 'r_10 \\Pu');
  go(join(n), 'rev rcpo-3');
}

// Move Pc right until past IsCpo(r1) at least (so not adjacent to Rcpo(i;r10))
for (let g = 0; g < 8; g++) {
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  const iIsR1 = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  if (iPc > iIsR1) break;
  if (!swapAt(iPc, `PcR ${kk(A[iPc + 1]!)}`)) break;
}
show('Pc past Is(r1)');

{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  console.log('neighbors', kk(A[iPu]!), kk(A[iPu + 1]!), kk(A[iPu + 2]!));
  if (kk(A[iPu + 1]!) === kk('Rcpo(i;r_10)')) swapAt(iPu, 'r10Pu/Rcpo');
}
show('after swap');

// Bring Pc back to after r10Pu
for (let g = 0; g < 10; g++) {
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  if (iPc === iPu + 1) break;
  if (iPc > iPu + 1 && swapAt(iPc - 1, `PcL ${kk(A[iPc - 1]!)}`)) continue;
  break;
}
show('final');
console.log('MATCH', fp(cur) === fp(R));
