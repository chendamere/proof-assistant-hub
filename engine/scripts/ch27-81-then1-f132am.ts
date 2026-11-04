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

// Fast-forward to after Cpo past Rcpo in al (copy setup + key steps)
function setup() {
  {
    const A = split(cur);
    const n = [...A];
    n.splice(
      A.findIndex((x) => kk(x) === kk('r_10 \\Pu')),
      1
    );
    if (!go(join(n), '1')) return false;
  }
  if (!swapAt(split(cur).findIndex((x) => kk(x) === kk('IsCpo(i;r_10)')), '2')) return false;
  {
    const A = split(cur);
    const n = [...A];
    n.splice(
      A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)')) + 1,
      0,
      'r_10 \\Pu'
    );
    if (!go(join(n), '3')) return false;
  }
  if (!swapAt(split(cur).findIndex((x) => kk(x) === kk('IsCpo(r_1;r)')), '4a')) return false;
  if (!swapAt(split(cur).findIndex((x) => kk(x) === kk('IsCpo(r_1;r)')), '4b')) return false;
  for (let g = 0; g < 4; g++) {
    const A = split(cur);
    const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
    if (iR1 === A.length - 1) break;
    if (!swapAt(iR1, `5 ${kk(A[iR1 + 1]!)}`)) break;
  }
  if (!swapAt(split(cur).findIndex((x) => kk(x) === kk('r_10 \\Pu')), '6')) return false;
  {
    const A = split(cur);
    const iOn = A.findIndex((x) => kk(x) === kk('r_10 \\On'));
    if (kk(A[iOn + 1]!) === kk('IsCpo(r_1;r)')) swapAt(iOn, '7a');
  }
  {
    const A = split(cur);
    const iOn = A.findIndex((x) => kk(x) === kk('r_10 \\On'));
    if (kk(A[iOn + 1]!) === kk('r_1 \\Os')) swapAt(iOn, '7b');
  }
  if (!swapAt(split(cur).findIndex((x) => kk(x) === kk('Cpo(r_10)')), '8')) return false;
  if (!swapAt(split(cur).findIndex((x) => kk(x) === kk('r_10 \\Pu')), '9')) return false;
  // Tm past Rcpo, On past Rcpo, Cpo past Os, Cpo past Rcpo
  {
    const A = split(cur);
    const iTm = A.findIndex((x) => kk(x) === kk('&Tm(r_10)'));
    if (kk(A[iTm + 1]!) === kk('Rcpo(r_1;r)')) {
      if (!swapAt(iTm, '10')) return false;
    }
  }
  {
    const A = split(cur);
    const iOn = A.findIndex((x) => kk(x) === kk('r_10 \\On'));
    if (kk(A[iOn + 1]!) === kk('Rcpo(r_1;r)')) {
      if (!swapAt(iOn, '11')) return false;
    }
  }
  {
    const A = split(cur);
    const iC = A.findIndex((x) => kk(x) === kk('Cpo(r_10)'));
    if (kk(A[iC + 1]!) === kk('r_1 \\Os')) {
      if (!swapAt(iC, '12 Cpo past Os')) return false;
    }
  }
  {
    const A = split(cur);
    const iC = A.findIndex((x) => kk(x) === kk('Cpo(r_10)'));
    if (kk(A[iC + 1]!) === kk('Rcpo(r_1;r)')) {
      if (!swapAt(iC, '13 Cpo past Rcpo')) return false;
    }
  }
  // Os past Pu
  {
    const A = split(cur);
    const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
    if (kk(A[iPu + 1]!) === kk('r_1 \\Os')) {
      if (!swapAt(iPu, '14 Os past Pu')) return false;
    }
  }
  return true;
}

if (!setup()) process.exit(1);
show('Os|Pu|Rcpo|Cpo|On|Tm');

// From Os|Pu|Rcpo|Cpo|On|Tm: Cpo past On, then try to get Cpo|On|Tm left of Pu
{
  const A = split(cur);
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r_10)'));
  if (kk(A[iC + 1]!) === kk('r_10 \\On')) {
    if (!swapAt(iC, '15 Cpo past On')) process.exit(1);
  }
}
show('after Cpo past On');

// Now Pu|Rcpo|On|Cpo|Tm or Os|Pu|Rcpo|On|Cpo|Tm
// On past Rcpo left: On between Pu and Rcpo — then On past Pu
{
  const A = split(cur);
  const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  if (kk(A[iR1 + 1]!) === kk('r_10 \\On')) {
    if (!swapAt(iR1, '16 On left past Rcpo')) process.exit(1);
  }
}
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  if (kk(A[iPu + 1]!) === kk('r_10 \\On')) {
    if (!swapAt(iPu, '17 On past Pu')) process.exit(1);
  }
}
show('On left of Pu');

// Similarly Cpo and Tm
{
  for (let g = 0; g < 15; g++) {
    const A = split(cur);
    const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
    const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
    if (iPu + 1 === iR1 && iR1 === A.length - 1) {
      console.log('PERFECT');
      break;
    }
    if (iR1 < A.length - 1) {
      // move after Rcpo left past Rcpo
      if (!swapAt(iR1, `18 past Rcpo ${kk(A[iR1 + 1]!)}`)) {
        console.log('stuck after Rcpo', kk(A[iR1 + 1]!));
        break;
      }
      continue;
    }
    if (iPu + 1 < iR1) {
      if (!swapAt(iPu, `19 past Pu ${kk(A[iPu + 1]!)}`)) {
        console.log('stuck past Pu', kk(A[iPu + 1]!));
        break;
      }
      continue;
    }
    break;
  }
}
show('pre-drop');
{
  const A = split(cur);
  console.log(A.map(kk).join(' | '));
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  if (iPu + 1 === iR1 && iR1 === A.length - 1) {
    const n = [...A];
    n.splice(iR1, 1);
    if (!go(join(n), '20 DROP ★★★')) process.exit(1);
  } else {
    console.log('not ready', iPu, iR1, A.length - 1);
  }
}
show('RESULT');
console.log('tgt', split(TARGET).map(kk).join(' | '));
console.log('cur', split(cur).map(kk).join(' | '));
console.log('match?', fp(cur) === fp(TARGET));
