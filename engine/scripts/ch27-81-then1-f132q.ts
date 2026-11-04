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

function setupToCpoOnStuck() {
  {
    const A = split(cur);
    const n = [...A];
    n.splice(
      A.findIndex((x) => kk(x) === kk('r_10 \\Pu')),
      1
    );
    if (!go(join(n), '1 drop Pu')) return false;
  }
  {
    const A = split(cur);
    if (!swapAt(A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)')), '2 Is past Rcpo'))
      return false;
  }
  for (const label of ['Cpo(r_10)', 'r_10 \\On', 'Rcpo(r_1;r)']) {
    while (true) {
      const B = split(cur);
      const j = B.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
      const k = B.findIndex((x) => kk(x) === kk(label));
      if (j < 0 || k < 0 || j > k) break;
      if (!swapAt(j, `3 Is(r1) past ${kk(B[j + 1]!)}`)) return false;
    }
  }
  {
    const A = split(cur);
    const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
    if (kk(A[iPc + 1]!) === kk('Cpo(r_10)')) {
      if (!swapAt(iPc, '4 Cpo left past Pc')) return false;
    }
  }
  {
    const A = split(cur);
    const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
    if (kk(A[iPc + 1]!) === kk('r_10 \\On')) {
      if (!swapAt(iPc, '5 On left past Pc')) return false;
    }
  }
  return true;
}

if (!setupToCpoOnStuck()) process.exit(1);
show('at Is|Cpo|On|Pc|Rcpo(r1)');

// Park nPu past iOn, nPcr, Rcpo to after Rcpo (before Is) so Is↔Cpo works
{
  for (let g = 0; g < 8; g++) {
    const A = split(cur);
    const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
    const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
    if (iN < 0 || iN > iRc) break;
    if (!swapAt(iN, `6 nPu past ${kk(A[iN + 1]!)}`)) {
      console.log('nPu stuck');
      break;
    }
  }
}
show('nPu parked');

// Now Cpo past Is?
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (kk(A[iIs + 1]!) === kk('Cpo(r_10)')) {
    if (!swapAt(iIs, '7 Cpo past Is')) process.exit(1);
  }
}
show('Cpo past Is');

// On past Is (now Cpo|Is|On|Pc or Is|On if Cpo left of Is)
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (kk(A[iIs + 1]!) === kk('r_10 \\On')) {
    if (!swapAt(iIs, '8 On past Is')) process.exit(1);
  } else if (kk(A[iIs + 1]!) === kk('Cpo(r_10)')) {
    // Cpo still after Is — already swapped?
  }
}
show('after On');

// Move Cpo and On past Rcpo to the left
{
  for (let g = 0; g < 6; g++) {
    const A = split(cur);
    const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
    // if Cpo or On just after Rcpo, move them left past Rcpo
    if (kk(A[iRc + 1]!) === kk('Cpo(r_10)') || kk(A[iRc + 1]!) === kk('r_10 \\On') || kk(A[iRc + 1]!) === kk('i \\nPu')) {
      if (!swapAt(iRc, `9 past Rcpo ${kk(A[iRc + 1]!)}`)) break;
      continue;
    }
    break;
  }
}
show('prefix');

// Get Is|Pc adjacent and clear right of Pc
{
  for (let g = 0; g < 15; g++) {
    const A = split(cur);
    const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
    const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
    if (iIs + 1 === iPc) {
      const right = kk(A[iPc + 1]!);
      if (right === kk('r_1 \\Os') || right === kk('&Tm(r_10)')) {
        if (!swapAt(iIs, '10 Is past Pc')) process.exit(1);
        break;
      }
      if (right === kk('IsCpo(r_1;r)')) {
        // move Is(r1) left first
        if (!swapAt(iPc, '10a Is(r1) left past Pc')) continue;
        continue;
      }
      if (!swapAt(iPc, `10b clear ${right}`)) {
        console.log('cannot clear', right);
        break;
      }
      continue;
    }
    // Is not next to Pc — move intervening left past Is or Pc left
    if (iIs < iPc) {
      if (!swapAt(iIs, `10c Is past ${kk(A[iIs + 1]!)}`)) {
        // try Pc left
        if (!swapAt(iPc - 1, `10d Pc left past ${kk(A[iPc - 1]!)}`)) {
          console.log('cannot close Is-Pc gap');
          break;
        }
      }
    } else break;
  }
}
show('RESULT');
console.log('tgt', split(TARGET).map(kk).join(' | '));
console.log('cur', split(cur).map(kk).join(' | '));
