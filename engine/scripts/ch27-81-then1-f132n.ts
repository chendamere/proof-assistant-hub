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

// What right-context allows Is past Pc with Rcpo left?
t(
  'Rcpo|Is|Pc only',
  ',Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r_10),'
);
t(
  'Rcpo|Is|Pc|On',
  ',Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,r_10 \\On,',
  ',Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r_10),r_10 \\On,'
);
t(
  'Rcpo|Is|Pc|Rcpo(r1)',
  ',Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(r_1;r),',
  ',Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(r_1;r),'
);
t(
  'Rcpo|Is|Pc|Os',
  ',Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,r_1 \\Os,',
  ',Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r_10),r_1 \\Os,'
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
show('Rcpo|Is|Pc|Is(r1)|Cpo');

// Bubble Is(r1) right past Cpo, On, Rcpo(r1), Os — park before Tm
{
  const blockers = ['Cpo(r_10)', 'r_10 \\On', 'Rcpo(r_1;r)', 'r_1 \\Os'];
  for (const b of blockers) {
    const A = split(cur);
    const iR = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
    if (iR < 0) break;
    if (kk(A[iR + 1]!) === kk(b) || A.slice(iR + 1).some((x) => kk(x) === kk(b))) {
      if (kk(A[iR + 1]!) !== kk(b) && kk(A[iR + 1]!) !== kk('&Tm(r_10)')) {
        // adjacent swap
        if (!swapAt(iR, `3 Is(r1) past ${kk(A[iR + 1]!)}`)) {
          console.log('stop bubble Is(r1) at', kk(A[iR + 1]!));
          break;
        }
      } else if (kk(A[iR + 1]!) === kk(b)) {
        if (!swapAt(iR, `3 Is(r1) past ${kk(b)}`)) {
          console.log('stop bubble Is(r1) at', kk(b));
          break;
        }
      }
    }
  }
}
show('after Is(r1) bubble');

// Bubble Cpo right past On, Rcpo(r1), Os, Is(r1)?
{
  for (let g = 0; g < 8; g++) {
    const A = split(cur);
    const iC = A.findIndex((x) => kk(x) === kk('Cpo(r_10)'));
    const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
    if (iC < 0 || iC === iPc + 1) {
      // still next to Pc — keep moving right
    }
    if (iC < 0 || iC + 1 >= A.length) break;
    if (kk(A[iC + 1]!) === kk('&Tm(r_10)')) break;
    // stop when Cpo is not immediately after Pc and we've moved past On at least
    if (iC > iPc + 1 && kk(A[iPc + 1]!) !== kk('Cpo(r_10)')) {
      // check if Pc's right is friendly
      const right = kk(A[iPc + 1]!);
      if (right === kk('r_10 \\On') || right === kk('Rcpo(r_1;r)') || right === kk('r_1 \\Os') || right === kk('IsCpo(r_1;r)')) {
        // keep going to clear Cpo further if needed — try Is past Pc first
        break;
      }
    }
    if (!swapAt(iC, `4 Cpo past ${kk(A[iC + 1]!)}`)) {
      console.log('Cpo stuck before', kk(A[iC + 1]!));
      break;
    }
  }
}
show('after Cpo bubble');

// Also bubble On right if next to Pc
{
  for (let g = 0; g < 6; g++) {
    const A = split(cur);
    const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
    const right = kk(A[iPc + 1]!);
    if (right === kk('IsCpo(i;r_10)') || right === kk('&Tm(r_10)')) break;
    // if friendly end, try Is past Pc
    if (
      right === kk('r_1 \\Os') ||
      right === kk('Rcpo(r_1;r)') ||
      right === kk('IsCpo(r_1;r)') ||
      right === kk('r_10 \\On') ||
      right === kk('Cpo(r_10)')
    ) {
      const iOn = A.findIndex((x) => kk(x) === kk('r_10 \\On'));
      if (iOn === iPc + 1) {
        if (!swapAt(iOn, `5 On past ${kk(A[iOn + 1]!)}`)) break;
        continue;
      }
      break;
    }
    break;
  }
}
show('pre Is-Pc');

{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  console.log('Is neighbors', A.slice(iIs, iIs + 4).map(kk).join(' | '));
  if (!swapAt(iIs, '6 Is past Pc')) {
    // move whatever is between or after
    console.log('FAIL Is past Pc');
  }
}
show('result');
console.log('tgt', split(TARGET).map(kk).join(' | '));
