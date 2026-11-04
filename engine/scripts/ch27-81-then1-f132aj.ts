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
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const n = [...A];
  n.splice(iIs + 1, 0, 'r_10 \\Pu');
  if (!go(join(n), '3 add Pu')) process.exit(1);
}
if (!swapAt(split(cur).findIndex((x) => kk(x) === kk('IsCpo(r_1;r)')), '4a Is(r1) past Cpo'))
  process.exit(1);
if (!swapAt(split(cur).findIndex((x) => kk(x) === kk('IsCpo(r_1;r)')), '4b Is(r1) past On'))
  process.exit(1);
show('Is(r1)|Rcpo(r1)|Os — BEFORE Pu approaches');

// Park Rcpo(r1) at end: past Os, On, Tm — while Pu still far left
{
  for (let g = 0; g < 6; g++) {
    const A = split(cur);
    const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
    if (iR1 === A.length - 1) break;
    if (!swapAt(iR1, `5 Rcpo(r1) past ${kk(A[iR1 + 1]!)}`)) {
      console.log('Rcpo(r1) stuck before', kk(A[iR1 + 1]!));
      break;
    }
  }
}
show('Rcpo(r1) at end?');

// Now bring Pu: past Pc, past Cpo (need clear), past Is(r1), past Os, On — to before Rcpo(r1)
if (!swapAt(split(cur).findIndex((x) => kk(x) === kk('r_10 \\Pu')), '6 Pu past Pc'))
  process.exit(1);

// Park On/Os already may be before Rcpo. Clear Cpo after Pu: Is(r1) left past Cpo if needed
{
  const A = split(cur);
  console.log('after Pu past Pc', A.map(kk).join(' | '));
}

// Is(r1) may be between Cpo and Rcpo or elsewhere
{
  const A = split(cur);
  // expect Pu|Cpo|Is(r1)|Os|On|Rcpo(r1) or similar
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r_10)'));
  if (iC >= 0 && kk(A[iC + 1]!) === kk('IsCpo(r_1;r)')) {
    if (!swapAt(iC, '7 Is(r1) left past Cpo')) process.exit(1);
  }
}
if (!swapAt(split(cur).findIndex((x) => kk(x) === kk('r_10 \\Pu')), '8 Pu past Is(r1) or Cpo')) {
  // try past whatever
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  console.log('Pu next', kk(A[iPu + 1]!));
}

// Bubble Pu to just before Rcpo(r1)
for (let g = 0; g < 12; g++) {
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  if (iPu + 1 === iR1) break;
  if (iPu > iR1) break;
  if (!swapAt(iPu, `9 Pu past ${kk(A[iPu + 1]!)}`)) {
    console.log('Pu stuck at', kk(A[iPu + 1]!));
    break;
  }
}
show('Pu|Rcpo(r1) at end?');

{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  console.log('Pu', iPu, 'R1', iR1, 'last', A.length - 1);
  console.log(A.map(kk).join(' | '));
  if (iPu + 1 === iR1 && iR1 === A.length - 1) {
    const n = [...A];
    n.splice(iR1, 1);
    if (!go(join(n), '10 drop Rcpo(r1) ★★')) process.exit(1);
  } else if (iPu + 1 === iR1) {
    const n = [...A];
    n.splice(iR1, 1);
    go(join(n), '10 drop try');
  }
}
show('RESULT');
console.log('tgt', split(TARGET).map(kk).join(' | '));
console.log('cur', split(cur).map(kk).join(' | '));
console.log('match?', fp(cur) === fp(TARGET));
