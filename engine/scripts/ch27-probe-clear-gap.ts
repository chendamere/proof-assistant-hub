import { just, hypFor, fingerprint as fp, ensure } from './ch27-lab';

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
let cur =
  ',IsCpo(r_1;r),IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,r_1 \\Pc r_10,r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';

function go(next: string, label: string) {
  const h = just(81, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  return true;
}
function swapAt(i: number, label: string) {
  const A = split(cur);
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  return go(join(n), label);
}
function show(t: string) {
  console.log('>>', t, split(cur).map(kk).join(' | '));
}

show('start');
// List legal at Is(i;r10)|Rcpo(i) region
{
  const A = split(cur);
  for (let i = 5; i + 1 < A.length; i++) {
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const h = just(81, cur, join(n), hyp);
    if (h) console.log(`  ${i}: ${kk(A[i]!)}↔${kk(A[i + 1]!)} ${h}`);
  }
}

// Move blockers right past Rcpo(i) one by one from the left of Rcpo
for (let g = 0; g < 12; g++) {
  const A = split(cur);
  const iIo = A.findIndex((x) => kk(x) === kk('i \\On'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r)'));
  if (iRc === iIo + 1) {
    console.log('CLEARED');
    break;
  }
  if (!swapAt(iRc - 1, `preRc ${kk(A[iRc - 1]!)}`)) {
    // unfold Is(i;r10) if that's the blocker
    if (kk(A[iRc - 1]!) === kk('IsCpo(i;r_10)')) {
      const n = A.slice();
      n.splice(iRc - 1, 1, 'i \\nPc r_10', 'r_10 \\Pu');
      // wait IsCpo(i;r_10) unfolds to i nPc r_10 + r_10 Pu
      n.splice(iRc - 1, 1, 'i \\nPc r_10', 'r_10 \\Pu');
      if (go(join(n), 'unfold Is(i;r10)')) continue;
      // correct unfold
      const n2 = A.slice();
      n2.splice(iRc - 1, 1, 'i \\nPc r_10', 'r_10 \\Pu');
    }
    show('stuck preRc');
    break;
  }
}
show('after');

// Fix unfold - IsCpo(i;r_10) -> i nPc r_10, r_10 Pu
cur =
  ',IsCpo(r_1;r),IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,r_1 \\Pc r_10,r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const n = A.slice();
  n.splice(i, 1, 'i \\nPc r_10', 'r_10 \\Pu');
  go(join(n), 'unfold correct');
}
show('u');
for (let g = 0; g < 15; g++) {
  const A = split(cur);
  const iIo = A.findIndex((x) => kk(x) === kk('i \\On'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r)'));
  if (iRc === iIo + 1) {
    console.log('CLEARED');
    break;
  }
  if (!swapAt(iRc - 1, `preRc ${kk(A[iRc - 1]!)}`)) break;
}
show('end');
