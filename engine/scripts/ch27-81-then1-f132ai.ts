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

// setup through Cpo past Rcpo(r1)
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
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const n = [...A];
  n.splice(iIs + 1, 0, 'r_10 \\Pu');
  go(join(n), '3 add Pu');
}
swapAt(split(cur).findIndex((x) => kk(x) === kk('IsCpo(r_1;r)')), '4a');
swapAt(split(cur).findIndex((x) => kk(x) === kk('IsCpo(r_1;r)')), '4b');
swapAt(split(cur).findIndex((x) => kk(x) === kk('r_10 \\Pu')), '5 Pu past Pc');
for (let g = 0; g < 6; g++) {
  const A = split(cur);
  const iOn = A.findIndex((x) => kk(x) === kk('r_10 \\On'));
  if (kk(A[iOn + 1]!) === kk('&Tm(r_10)')) break;
  if (!swapAt(iOn, `6 On ${kk(A[iOn + 1]!)}`)) break;
}
swapAt(split(cur).findIndex((x) => kk(x) === kk('Cpo(r_10)')), '7 Is(r1) left Cpo');
swapAt(split(cur).findIndex((x) => kk(x) === kk('r_10 \\Pu')), '8 Pu past Is(r1)');
swapAt(split(cur).findIndex((x) => kk(x) === kk('Cpo(r_10)')), '9 Cpo past Rcpo(r1)');
show('Pu|Rcpo(r1)|Cpo|Os|On|Tm');

// Move Cpo, Os, On, Tm left past Rcpo(r1) past Pu — until Rcpo(r1) is last
for (let g = 0; g < 30; g++) {
  const A = split(cur);
  const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  if (iR1 === A.length - 1) {
    console.log('Rcpo(r1) is last!');
    break;
  }
  if (iR1 === A.length - 2 && kk(A[A.length - 1]!) === kk('&Tm(r_10)')) {
    // try move Tm left past Rcpo
    if (!swapAt(iR1, `10 Tm left past Rcpo(r1)`)) {
      console.log('Tm cannot past Rcpo(r1)');
      // move Tm left past everything after by moving others first
    }
    continue;
  }
  // move item after Rcpo left past Rcpo (= swap at iR1)
  if (!swapAt(iR1, `10 left past Rcpo(r1): ${kk(A[iR1 + 1]!)}`)) {
    console.log('stuck', kk(A[iR1 + 1]!));
    break;
  }
}
show('after clear right of Rcpo(r1)');

{
  const A = split(cur);
  const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  console.log('Pu', iPu, 'R1', iR1, 'len', A.length);
  console.log(A.map(kk).join(' | '));
  // ensure adjacent and R1 last or only Tm after with Tm moved
  if (Math.abs(iPu - iR1) === 1 && iR1 === A.length - 1) {
    const n = [...A];
    n.splice(iR1, 1);
    go(join(n), '11 drop');
  } else if (Math.abs(iPu - iR1) === 1) {
    const n = [...A];
    n.splice(iR1, 1);
    go(join(n), '11 drop try');
  }
}
show('done');
