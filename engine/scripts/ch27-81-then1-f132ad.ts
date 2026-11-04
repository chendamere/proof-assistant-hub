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

function setupToCpoRpuPc() {
  {
    const A = split(cur);
    const n = [...A];
    n.splice(
      A.findIndex((x) => kk(x) === kk('r_10 \\Pu')),
      1
    );
    if (!go(join(n), '1 drop Pu')) return false;
  }
  if (!swapAt(split(cur).findIndex((x) => kk(x) === kk('IsCpo(i;r_10)')), '2 Is past Rcpo'))
    return false;
  {
    const A = split(cur);
    const j = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
    const n = [...A];
    n.splice(j, 1, 'i \\nPc r', 'r \\Pu');
    if (!go(join(n), '3 unfold')) return false;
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
    if (kk(A[iPc + 1]!) === kk('Cpo(r_10)')) {
      if (!swapAt(iPc, '7 Cpo left Pc')) return false;
    }
  }
  if (!swapAt(split(cur).findIndex((x) => kk(x) === kk('r \\Pu')), '8 Is past rPu')) return false;
  {
    const A = split(cur);
    const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
    if (kk(A[iPu + 1]!) === kk('Cpo(r_10)')) {
      if (!swapAt(iPu, '9 rPu past Cpo')) return false;
    }
  }
  return true;
}

if (!setupToCpoRpuPc()) process.exit(1);
show('base');

// Bubble rPu to Rcpo(r1) and drop
for (let g = 0; g < 10; g++) {
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  if (Math.abs(iPu - iR1) === 1) break;
  if (iPu > iR1) break;
  if (!swapAt(iPu, `10 rPu past ${kk(A[iPu + 1]!)}`)) {
    // move blocker
    break;
  }
}
show('rPu near Rcpo(r1)');
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  console.log('adj', iPu, iR1);
  if (Math.abs(iPu - iR1) === 1) {
    const n = [...A];
    n.splice(iR1, 1);
    if (!go(join(n), '11 drop Rcpo(r1)')) process.exit(1);
  } else {
    // try force: move Is(r1) if between
    console.log('state', A.map(kk).join(' | '));
  }
}
show('dropped r1');

// Now bubble rPu and Pc and On and Is(r1) and Os away from after Cpo until Cpo is alone before friendly end
for (let g = 0; g < 20; g++) {
  const A = split(cur);
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r_10)'));
  const after = kk(A[iC + 1]!);
  if (after === kk('&Tm(r_10)') || iC === A.length - 1) {
    console.log('Cpo terminal');
    break;
  }
  // move after rightward
  if (!swapAt(iC + 1 - 0, `12 move ${after}`) && false) {
  }
  // swap Cpo with after = move after left past Cpo — wrong. swap at iC moves Cpo past after (after left of Cpo)
  // We want after to move RIGHT: swap at iC+1 if possible
  if (iC + 2 <= A.length) {
    if (iC + 1 < A.length - 1) {
      if (!swapAt(iC + 1, `12 ${after} past ${kk(A[iC + 2]!)}`)) {
        console.log('cannot move', after);
        break;
      }
      continue;
    }
  }
  break;
}
show('Cpo cleared right?');

{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  console.log('around', A.slice(iIs, iIs + 3).map(kk).join(' | '));
  if (kk(A[iIs + 1]!) === kk('Cpo(r_10)')) {
    if (!swapAt(iIs, '13 Cpo past Is')) process.exit(1);
  }
}
show('after Cpo/Is');
console.log('tgt', split(TARGET).map(kk).join(' | '));
console.log('cur', split(cur).map(kk).join(' | '));
