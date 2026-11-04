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
function go(nxt: string, label: string) {
  const j = just(81, cur, nxt, hyp);
  console.log(label, j ?? 'FAIL');
  if (!j) {
    console.log('  ', split(cur).map(kk).join(' | '));
    console.log('  ', split(nxt).map(kk).join(' | '));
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
function show() {
  console.log('>>', split(cur).map(kk).join(' | '));
}

show();

// Get Is(r1)|Rcpo(r1) contiguous by parking Cpo|rOn past Rcpo via rcpo-54
// Need Is|Cpo|rOn|Rcpo → Is|Rcpo|Cpo|rOn
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r)'));
  const iRon = A.findIndex((x) => kk(x) === kk('r \\On'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  console.log('Is/Cpo/rOn/Rc', iIs, iC, iRon, iRc, 'shape', iC === iIs + 1 && iRon === iC + 1 && iRc === iRon + 1);
  if (iC === iIs + 1 && iRon === iC + 1 && iRc === iRon + 1) {
    // apply rcpo-54: move Cpo|rOn past Rcpo as block — as two swaps or one rule
    const n = [...A];
    // Is|Cpo|rOn|Rcpo → Is|Rcpo|Cpo|rOn
    n.splice(iC, 3, A[iRc]!, A[iC]!, A[iRon]!);
    go(join(n), '1 rcpo-54 Cpo|rOn past Rcpo');
  }
}
show();

// Add r1 nPc between Is and Rcpo
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  console.log('Is/Rc after', iIs, iRc, 'contig', iRc === iIs + 1);
  if (iRc === iIs + 1) {
    const n = [...A];
    n.splice(iIs + 1, 0, 'r_1 \\nPc r');
    go(join(n), '2 add r1 nPc');
  } else {
    // try add anyway between Is and next
    const n = [...A];
    n.splice(iIs + 1, 0, 'r_1 \\nPc r');
    go(join(n), '2b add r1 nPc after Is');
  }
}
show();

// Bring r1On next to nPc for rcpo-34: Is|nPc|r1On|Rcpo
{
  for (let k = 0; k < 15; k++) {
    const A = split(cur);
    const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
    const iOn = A.findIndex((x) => kk(x) === kk('r_1 \\On'));
    const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
    if (iN < 0 || iOn < 0) break;
    if (iOn === iN + 1 && iRc === iOn + 1) {
      console.log('rcpo-34 shape ready');
      break;
    }
    // move r1On left
    if (iOn > iN + 1) {
      if (!swapAt(iOn - 1, `3 r1On left ${kk(A[iOn - 1]!)}`)) break;
    } else break;
  }
}
show();

// Apply rcpo-34: Is|nPc|On|Rcpo → Is|nPc|Rcpo|On
{
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
  const iOn = A.findIndex((x) => kk(x) === kk('r_1 \\On'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  if (iOn === iN + 1 && iRc === iOn + 1) {
    const n = [...A];
    [n[iOn], n[iRc]] = [n[iRc], n[iOn]];
    go(join(n), '4 rcpo-34 On past Rcpo');
  }
}
show();

// Now need Cpo|rOn|r1On|Rcpo for fold — or r1 nPu|Cpo|rOn|r1On|Rcpo
// Drop nPc again? get r1 nPu?

console.log(
  '\nprobe: add r1 nPu via rcpo-1 style',
  just(
    81,
    ',IsCpo(r_1;r),Rcpo(r_1;r),',
    ',IsCpo(r_1;r),r_1 \\nPu,Rcpo(r_1;r),',
    hyp
  ) ?? 'null'
);
console.log(
  'probe rcpo-1 add nPc only',
  just(
    81,
    ',IsCpo(r_1;r),Rcpo(r_1;r),',
    ',IsCpo(r_1;r),r_1 \\nPc r,Rcpo(r_1;r),',
    hyp
  ) ?? 'null'
);
