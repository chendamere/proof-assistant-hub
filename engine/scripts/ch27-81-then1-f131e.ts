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

const alt131 = fp(
  join(
    (() => {
      const A = split(steps[130]!);
      const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
      const n = [...A];
      n.splice(iIs + 1, 0, 'r_10 \\Pu');
      return n;
    })()
  )
);

let cur = alt131;
const path: string[] = [cur];
function go(nxt: string, label: string) {
  const j = just(81, cur, nxt, hyp);
  console.log(label, j ?? 'FAIL');
  if (!j) {
    console.log('  ', split(cur).map(kk).join(' | '));
    console.log('  ', split(nxt).map(kk).join(' | '));
    return false;
  }
  cur = fp(nxt);
  path.push(cur);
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

console.log('goal132', split(steps[132]!).map(kk).join(' | '));
show();

// 1) unfold Is(r1)
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  const n = [...A];
  n.splice(i, 1, 'r_1 \\nPc r', 'r \\Pu');
  if (!go(join(n), '1 unfold Is(r1)')) process.exit(1);
}
show();

// 2) undup rev nPc: nPc|Pu → nPc|nPc|Pu
{
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
  const n = [...A];
  n.splice(iN + 1, 0, 'r_1 \\nPc r');
  if (!go(join(n), '2 dup nPc')) process.exit(1);
}
show();

// 3) nPc|nPc|Pu → nPc|Pu|nPc
{
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
  // second nPc at iN+1, Pu at iN+2
  if (!swapAt(iN + 1, '3 nPc past Pu? wait swap 2nd nPc with Pu')) process.exit(1);
}
show();

// 4) fold first nPc|Pu → Is, leaving Is|nPc|...
{
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  console.log('fold at', iN, iPu, 'contig', iPu === iN + 1);
  if (iPu === iN + 1) {
    const n = [...A];
    n.splice(iN, 2, 'IsCpo(r_1;r)');
    if (!go(join(n), '4 fold Is keep spare nPc')) process.exit(1);
  }
}
show();

// Now expect Is|nPc|Cpo|rOn|Rcpo|...|r1On
// Use rcpo-54 or park Cpo|rOn past, get Is|nPc|...|r1On|Rcpo

// Bring r1On to after nPc: Is|nPc|r1On|Rcpo for rcpo-34
// First park Cpo|rOn past Rcpo if Is|nPc|Cpo|rOn|Rcpo — rcpo-34 needs nPc|On|Rcpo without Cpo between

// Move Cpo|rOn past Rcpo using rcpo-54 but that needs Is|Cpo|rOn|Rcpo without nPc between.
// So: move nPc past Cpo|rOn|Rcpo first? or move nPc right past Rcpo then back with On

// Try: Is|nPc|Cpo|rOn|Rcpo → move nPc past Cpo, rOn: Is|Cpo|rOn|nPc|Rcpo
{
  for (const tok of ['Cpo(r)', 'r \\On']) {
    const A = split(cur);
    const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
    if (iN >= 0 && iN + 1 < A.length && kk(A[iN + 1]!) === kk(tok)) {
      if (!swapAt(iN, `5 nPc past ${tok}`)) break;
    }
  }
}
show();

// Now Is|Cpo|rOn|nPc|Rcpo — apply something?
// Move r1On left to after nPc
{
  for (let k = 0; k < 12; k++) {
    const A = split(cur);
    const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
    const iOn = A.findIndex((x) => kk(x) === kk('r_1 \\On'));
    if (iN < 0 || iOn < 0) break;
    if (iOn === iN + 1) {
      console.log('nPc|r1On contig');
      break;
    }
    if (iOn > iN + 1) {
      if (!swapAt(iOn - 1, `6 r1On left ${kk(A[iOn - 1]!)}`)) break;
    } else break;
  }
}
show();

// If Is|Cpo|rOn|nPc|r1On|Rcpo — rcpo-34 needs Is|nPc|r1On|Rcpo
// Move nPc|r1On left past rOn, Cpo to after Is
{
  for (let k = 0; k < 6; k++) {
    const A = split(cur);
    const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
    const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
    if (iIs < 0 || iN < 0) break;
    if (iN === iIs + 1) break;
    if (iN > iIs + 1) {
      if (!swapAt(iN - 1, `7 nPc left ${kk(A[iN - 1]!)}`)) break;
    } else break;
  }
}
show();

// Apply rcpo-34 if ready
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
  const iOn = A.findIndex((x) => kk(x) === kk('r_1 \\On'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  console.log('34 shape', iIs, iN, iOn, iRc);
  if (iN === iIs + 1 && iOn === iN + 1 && iRc === iOn + 1) {
    const n = [...A];
    [n[iOn], n[iRc]] = [n[iRc], n[iOn]];
    go(join(n), '8 rcpo-34');
  }
}
show();

// Also try: get r1 nPu by converting — or fold with nPu from transferring
// After we have Cpo|rOn|r1On|Rcpo contig with r1 nPu before Cpo

console.log('\npath length', path.length);
console.log('final', split(cur).map(kk).join(' | '));
