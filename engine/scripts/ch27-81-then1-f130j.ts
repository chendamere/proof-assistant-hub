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
const L = steps[130]!;
const R = steps[131]!;

let cur = L;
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
  if (i < 0 || i + 1 >= A.length) return false;
  const n = [...A];
  [n[i], n[i + 1]] = [n[i + 1], n[i]];
  return go(join(n), label);
}
function show() {
  console.log('>>', split(cur).map(kk).join(' | '));
}

console.log('R', split(R).map(kk).join(' | '));
show();

// Probes for rcpo-39 shapes
console.log(
  'rcpo39 min',
  just(
    81,
    ',IsCpo(i;r_10),r_10 \\nPc r,r_10 \\Pu,Rcpo(i;r_10),',
    ',IsCpo(i;r_10),r_10 \\nPc r,Rcpo(i;r_10),r_10 \\Pu,',
    hyp
  ) ?? 'null'
);
console.log(
  'rcpo39 +Pc',
  just(
    81,
    ',IsCpo(i;r_10),r_10 \\nPc r,r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,',
    ',IsCpo(i;r_10),r_10 \\nPc r,Rcpo(i;r_10),r_10 \\Pu,r_1 \\Pc r_10,',
    hyp
  ) ?? 'null'
);
console.log(
  'rcpo39 +Pc+Is(r1)',
  just(
    81,
    ',IsCpo(i;r_10),r_10 \\nPc r,r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),',
    ',IsCpo(i;r_10),r_10 \\nPc r,Rcpo(i;r_10),r_10 \\Pu,r_1 \\Pc r_10,IsCpo(r_1;r),',
    hyp
  ) ?? 'null'
);

// Path: Is left past nPcr
{
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('r_10 \\nPc r'));
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  console.log('nPcr/Is', iN, iIs);
  if (iN >= 0 && iIs === iN + 1) {
    if (!swapAt(iN, '1 Is left past nPcr (= nPcr past Is)')) process.exit(1);
  }
}
show();

// Now Is|nPcr|Rcpo|Pc — park Pc? or add Pu between nPcr and Rcpo
{
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('r_10 \\nPc r'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  console.log('nPcr/Rcpo contig', iN, iRc, iRc === iN + 1);
  if (iN >= 0 && iRc === iN + 1) {
    const n = [...A];
    n.splice(iN + 1, 0, 'r_10 \\Pu');
    if (!go(join(n), '2 add Pu → Is|nPcr|Pu|Rcpo')) {
      // try Rcpo past Pc first then add
      console.log('add failed; try Rcpo past Pc first');
    }
  }
}
show();

// If still Is|nPcr|Rcpo|Pc without Pu:
if (!split(cur).some((x) => kk(x) === kk('r_10 \\Pu'))) {
  const A = split(cur);
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  if (!swapAt(iRc, '2b Rcpo past Pc')) process.exit(1);
  show();
  const B = split(cur);
  const iN = B.findIndex((x) => kk(x) === kk('r_10 \\nPc r'));
  const n = [...B];
  n.splice(iN + 1, 0, 'r_10 \\Pu');
  if (!go(join(n), '2c add Pu after Rcpo parked')) process.exit(1);
  show();
}

// Apply rcpo-39 if Is|nPcr|Pu|Rcpo
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const iN = A.findIndex((x) => kk(x) === kk('r_10 \\nPc r'));
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  console.log('positions Is/n/Pu/Rc', iIs, iN, iPu, iRc);
  if (iIs >= 0 && iN === iIs + 1 && iPu === iN + 1 && iRc === iPu + 1) {
    const n = [...A];
    [n[iPu], n[iRc]] = [n[iRc], n[iPu]];
    if (!go(join(n), '3 rcpo-39 Pu past Rcpo')) process.exit(1);
  } else {
    console.log('not in rcpo-39 shape');
  }
}
show();

// Restore nPcr left of Is: Is|nPcr|Rcpo|Pu|... → nPcr|Is|Rcpo|Pu
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const iN = A.findIndex((x) => kk(x) === kk('r_10 \\nPc r'));
  if (iIs >= 0 && iN === iIs + 1) {
    if (!swapAt(iIs, '4 nPcr left past Is')) process.exit(1);
  }
}
show();

// Bring Pc next to Pu if needed
for (let k = 0; k < 15; k++) {
  if (fp(cur) === fp(R)) break;
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (iPu < 0 || iPc < 0) break;
  if (iPc === iPu + 1) break;
  if (iPc > iPu + 1) {
    if (!swapAt(iPc - 1, `Pc left ${kk(A[iPc - 1]!)}`)) break;
  } else if (!swapAt(iPc, `Pc right ${kk(A[iPc + 1]!)}`)) break;
}
console.log('final', split(cur).map(kk).join(' | '));
console.log('MATCH', fp(cur) === fp(R));
if (fp(cur) !== fp(R)) console.log('R    ', split(R).map(kk).join(' | '));
