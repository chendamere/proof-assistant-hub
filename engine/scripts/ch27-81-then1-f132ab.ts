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
if (!swapAt(split(cur).findIndex((x) => kk(x) === kk('IsCpo(i;r_10)')), '2 Is past Rcpo'))
  process.exit(1);
{
  const A = split(cur);
  const j = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  const n = [...A];
  n.splice(j, 1, 'i \\nPc r', 'r \\Pu');
  if (!go(join(n), '3 unfold Is(i;r)')) process.exit(1);
}
// r Pu past to after Rcpo
for (let g = 0; g < 6; g++) {
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  if (iPu > iRc) break;
  if (!swapAt(iPu, `4 rPu past ${kk(A[iPu + 1]!)}`)) break;
}
// nPu toward Rcpo (stay before Rcpo is fine)
for (let g = 0; g < 8; g++) {
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
  if (kk(A[iN + 1]!) === kk('Rcpo(i;r_10)')) break;
  if (!swapAt(iN, `5 nPu past ${kk(A[iN + 1]!)}`)) break;
}
// Is(r1) past Cpo, On, Rcpo(r1)
for (let g = 0; g < 5; g++) {
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  const next = kk(A[i + 1]!);
  if (next === kk('r_1 \\Os') || next === kk('&Tm(r_10)')) break;
  if (!swapAt(i, `6 Is(r1) past ${next}`)) break;
}
// ONLY Cpo left past Pc (leave On after Pc)
{
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (kk(A[iPc + 1]!) === kk('Cpo(r_10)')) {
    if (!swapAt(iPc, '7 Cpo left past Pc')) process.exit(1);
  }
}
show('Rcpo|rPu|Is|Cpo|Pc|On');

// Is past rPu
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  if (kk(A[iPu + 1]!) === kk('IsCpo(i;r_10)')) {
    if (!swapAt(iPu, '8 Is past rPu')) process.exit(1);
  }
}
show('Rcpo|Is|rPu|Cpo|Pc');

// rPu past Cpo (On is after Pc, not after Cpo)
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  if (kk(A[iPu + 1]!) === kk('Cpo(r_10)')) {
    if (!swapAt(iPu, '9 rPu past Cpo')) process.exit(1);
  }
}
show('Rcpo|Is|Cpo|rPu|Pc');

// Cpo past Is
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (kk(A[iIs + 1]!) === kk('Cpo(r_10)')) {
    if (!swapAt(iIs, '10 Cpo past Is')) process.exit(1);
  }
}
show('Rcpo|Cpo|Is|rPu|Pc');

// Cpo past Rcpo? then Is|rPu|Pc — or rPu past Pc, Is past Pc with nPcr|Rcpo pattern
{
  const A = split(cur);
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  if (kk(A[iRc + 1]!) === kk('Cpo(r_10)')) {
    if (!swapAt(iRc, '11 Cpo left past Rcpo')) {
      console.log('Cpo↛Rcpo — try Is past rPu past Pc');
    }
  }
}
show('mid');

// Get Is|Pc adjacent: move rPu past Pc
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  if (kk(A[iPu + 1]!) === kk('r_1 \\Pc r_10')) {
    if (!swapAt(iPu, '12 rPu past Pc')) process.exit(1);
  }
}
show('Is|Pc?');

{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  console.log('around', A.slice(iIs - 2, iIs + 4).map(kk).join(' | '));
  if (kk(A[iIs + 1]!) === kk('r_1 \\Pc r_10')) {
    // need empty right or nPcr|Rcpo pattern — currently maybe On after
    const right = kk(A[iIs + 2]!);
    console.log('right of Pc', right);
    if (!swapAt(iIs, '13 Is past Pc')) {
      // try move On etc left first; or use nPcr between
      console.log('need more clearing');
    }
  }
}
show('RESULT');
console.log('tgt', split(TARGET).map(kk).join(' | '));
console.log('cur', split(cur).map(kk).join(' | '));
