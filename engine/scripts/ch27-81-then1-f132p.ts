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
  'Cpo past Pc',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,Cpo(r_10),',
  ',IsCpo(i;r_10),Cpo(r_10),r_1 \\Pc r_10,'
);
t(
  'On past Pc',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,r_10 \\On,',
  ',IsCpo(i;r_10),r_10 \\On,r_1 \\Pc r_10,'
);
t(
  'Rcpo(r1) past Pc',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(r_1;r),',
  ',IsCpo(i;r_10),Rcpo(r_1;r),r_1 \\Pc r_10,'
);
t(
  'Cpo past Pc with Rcpo left',
  ',Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,Cpo(r_10),',
  ',Rcpo(i;r_10),IsCpo(i;r_10),Cpo(r_10),r_1 \\Pc r_10,'
);
t(
  'Pu|Rcpo drop with Is after',
  ',r_10 \\Pu,Rcpo(i;r_10),IsCpo(i;r_10),',
  ',r_10 \\Pu,IsCpo(i;r_10),'
);
t(
  'Pu|Rcpo drop with Pc after',
  ',r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',r_10 \\Pu,r_1 \\Pc r_10,'
);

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
  if (!swapAt(A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)')), '2 Is past Rcpo'))
    process.exit(1);
}

// Park Is(r1) past Cpo, On, Rcpo(r1)
for (const label of ['Cpo(r_10)', 'r_10 \\On', 'Rcpo(r_1;r)']) {
  const A = split(cur);
  const iR = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  if (iR >= 0 && kk(A[iR + 1]!) === kk(label)) {
    if (!swapAt(iR, `3 Is(r1) past ${kk(label)}`)) process.exit(1);
  } else {
    // find and bubble
    while (true) {
      const B = split(cur);
      const j = B.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
      const k = B.findIndex((x) => kk(x) === kk(label));
      if (j < 0 || k < 0 || j > k) break;
      if (!swapAt(j, `3b Is(r1) past ${kk(B[j + 1]!)}`)) break;
    }
  }
}
show('Is(r1) after Rcpo(r1)');

// Now Rcpo|Is|Pc|Cpo|On|Rcpo(r1)|Is(r1)|Os — move Cpo left past Pc
{
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (kk(A[iPc + 1]!) === kk('Cpo(r_10)')) {
    if (!swapAt(iPc, '4 Cpo left past Pc')) process.exit(1);
  }
}
show('after Cpo left');

// Continue moving Cpo left past Is, past Rcpo?
{
  const A = split(cur);
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r_10)'));
  // expect Rcpo|Is|Cpo|Pc|...
  if (iC > 0 && kk(A[iC - 1]!) === kk('IsCpo(i;r_10)')) {
    if (!swapAt(iC - 1, '5 Cpo left past Is')) {
      console.log('Cpo↛Is');
    }
  }
}
show('after Cpo past Is');

// Move On left past Pc similarly
{
  for (let g = 0; g < 5; g++) {
    const A = split(cur);
    const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
    if (kk(A[iPc + 1]!) === kk('r_10 \\On')) {
      if (!swapAt(iPc, '6 On left past Pc')) break;
      continue;
    }
    break;
  }
}
show('mid');

// Keep clearing right of Pc until only Os or Tm or Is(r1)
{
  for (let g = 0; g < 20; g++) {
    const A = split(cur);
    const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
    const right = kk(A[iPc + 1]!);
    if (
      right === kk('r_1 \\Os') ||
      right === kk('&Tm(r_10)') ||
      right === kk('IsCpo(r_1;r)')
    ) {
      console.log('Pc right is', right);
      break;
    }
    if (!swapAt(iPc, `7 left past Pc: ${right}`)) {
      console.log('stuck clearing', right);
      break;
    }
  }
}
show('cleared?');

// If Is(r1) after Pc, move it left past Pc too (now Cpo not after it)
{
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (kk(A[iPc + 1]!) === kk('IsCpo(r_1;r)')) {
    if (!swapAt(iPc, '8 Is(r1) left past Pc')) process.exit(1);
  }
}
show('pre Is-Pc');

{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  console.log('around Is', A.slice(Math.max(0, iIs - 2), iIs + 3).map(kk).join(' | '));
  if (kk(A[iIs + 1]!) === kk('r_1 \\Pc r_10')) {
    if (!swapAt(iIs, '9 Is past Pc')) process.exit(1);
  }
}
show('RESULT');
console.log('tgt', split(TARGET).map(kk).join(' | '));
