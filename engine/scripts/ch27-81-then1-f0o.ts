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
// Move Is(i;r10) left toward iOn
for (let g = 0; g < 8; g++) {
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const iIo = A.findIndex((x) => kk(x) === kk('i \\On'));
  if (iIs === iIo + 1) break;
  if (iIs > iIo + 1 && swapAt(iIs - 1, `Is10L ${kk(A[iIs - 1]!)}`)) continue;
  break;
}
show('Is10 moved');

// Move Pc, r10nPc, In right past Rcpo(i)
for (let g = 0; g < 12; g++) {
  const A = split(cur);
  const iIo = A.findIndex((x) => kk(x) === kk('i \\On'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r)'));
  if (iRc === iIo + 1 || (iRc === iIo + 2 && /^IsCpo/.test(A[iIo + 1]!))) {
    // allow IsCpo between iOn and Rcpo for rcpo25-with-IsCpo-in-middle? 
    // actually need exact contig without Is in middle for standard fold
  }
  if (iRc === iIo + 1) {
    console.log('contig gap clear');
    break;
  }
  if (!swapAt(iRc - 1, `preRc ${kk(A[iRc - 1]!)}`)) break;
}
show('gap');

{
  const A = split(cur);
  const a = A.map(kk);
  const iN = a.indexOf(kk('i \\nPu'));
  console.log('slice', a.slice(iN, iN + 6).join('|'));
  if (
    a[iN + 1] === kk('Cpo(r)') &&
    a[iN + 2] === kk('r \\On') &&
    a[iN + 3] === kk('i \\On') &&
    a[iN + 4] === kk('Rcpo(i;r)')
  ) {
    const n = A.slice();
    n.splice(iN + 1, 4, 'Rcpo(i;r)');
    go(join(n), 'rcpo25');
  } else if (
    a[iN + 1] === kk('Cpo(r)') &&
    a[iN + 2] === kk('r \\On') &&
    a[iN + 3] === kk('i \\On') &&
    /^IsCpo/.test(A[iN + 4]!) &&
    a[iN + 5] === kk('Rcpo(i;r)')
  ) {
    // try fold skipping IsCpo? won't work. Move Is past Rcpo first
    swapAt(iN + 4, 'Is past Rcpo');
  }
}
show('end');
