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
function t(n: string, a: string, b: string) {
  console.log('P', n, just(81, a, b, hyp) ?? 'null');
}
t(
  'Rcpo|Is|Cpo|Tm',
  ',i \\nPu,Rcpo(i;r_10),IsCpo(i;r_10),Cpo(r_10),&Tm(r_10),',
  ',i \\nPu,Rcpo(i;r_10),Cpo(r_10),IsCpo(i;r_10),&Tm(r_10),'
);
t(
  'Rcpo|Is|Cpo|Os',
  ',i \\nPu,Rcpo(i;r_10),IsCpo(i;r_10),Cpo(r_10),r_1 \\Os,',
  ',i \\nPu,Rcpo(i;r_10),Cpo(r_10),IsCpo(i;r_10),r_1 \\Os,'
);
t(
  'Rcpo|Is|Cpo only end',
  ',i \\nPu,Rcpo(i;r_10),IsCpo(i;r_10),Cpo(r_10),',
  ',i \\nPu,Rcpo(i;r_10),Cpo(r_10),IsCpo(i;r_10),'
);

// Replay to Rcpo|Is|Cpo|rPu|Pc then bubble everything after Cpo to the far right
{
  const A = split(cur);
  const n = [...A];
  n.splice(
    A.findIndex((x) => kk(x) === kk('r_10 \\Pu')),
    1
  );
  go(join(n), '1 drop Pu');
}
swapAt(split(cur).findIndex((x) => kk(x) === kk('IsCpo(i;r_10)')), '2 Is past Rcpo');
{
  const A = split(cur);
  const j = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  const n = [...A];
  n.splice(j, 1, 'i \\nPc r', 'r \\Pu');
  go(join(n), '3 unfold');
}
for (let g = 0; g < 6; g++) {
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  if (iPu > iRc) break;
  if (!swapAt(iPu, `4 rPu ${kk(A[iPu + 1]!)}`)) break;
}
for (let g = 0; g < 8; g++) {
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
  if (kk(A[iN + 1]!) === kk('Rcpo(i;r_10)')) break;
  if (!swapAt(iN, `5 nPu ${kk(A[iN + 1]!)}`)) break;
}
for (let g = 0; g < 5; g++) {
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  const next = kk(A[i + 1]!);
  if (next === kk('r_1 \\Os') || next === kk('&Tm(r_10)')) break;
  if (!swapAt(i, `6 Is(r1) ${next}`)) break;
}
{
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (kk(A[iPc + 1]!) === kk('Cpo(r_10)')) swapAt(iPc, '7 Cpo left Pc');
}
swapAt(
  split(cur).findIndex((x) => kk(x) === kk('r \\Pu')),
  '8 Is past rPu'
);
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  if (kk(A[iPu + 1]!) === kk('Cpo(r_10)')) swapAt(iPu, '9 rPu past Cpo');
}
show('at Rcpo|Is|Cpo|rPu|Pc');

// Bubble EVERYTHING after Cpo to just before Tm
const afterCpo = ['r \\Pu', 'r_1 \\Pc r_10', 'r_10 \\On', 'Rcpo(r_1;r)', 'IsCpo(r_1;r)', 'r_1 \\Os'];
for (const item of afterCpo) {
  for (let g = 0; g < 12; g++) {
    const A = split(cur);
    const iC = A.findIndex((x) => kk(x) === kk('Cpo(r_10)'));
    const iX = A.findIndex((x) => kk(x) === kk(item));
    if (iX < 0 || iX > iC + 1) {
      // already not immediately after Cpo chain — move toward end
      if (iX < 0) break;
      const iTm = A.findIndex((x) => kk(x) === kk('&Tm(r_10)'));
      if (iX + 1 === iTm || iX > iTm) break;
      if (!swapAt(iX, `10 ${kk(item)} past ${kk(A[iX + 1]!)}`)) break;
      continue;
    }
    // iX === iC+1 — move it right
    if (!swapAt(iX, `10b ${kk(item)} past ${kk(A[iX + 1]!)}`)) break;
  }
}
show('after bubble');

{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  console.log('around Is-Cpo', A.slice(iIs, iIs + 4).map(kk).join(' | '));
  if (kk(A[iIs + 1]!) === kk('Cpo(r_10)')) {
    if (!swapAt(iIs, '11 Cpo past Is')) process.exit(1);
  }
}
show('SUCCESS Cpo past Is?');
console.log('cur', split(cur).map(kk).join(' | '));
