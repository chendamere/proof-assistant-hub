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
  ',i \\nPu,IsCpo(r_1;r),r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';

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

// Park IsCpo(i;r10) past Rcpo(i)
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (kk(A[i + 1]!) === kk('Rcpo(i;r)')) swapAt(i, 'Is(i;r10)/Rcpo(i)');
}
show('a');

// Park In past Rcpo(i) — now In|Rcpo(i)|IsCpo(i;r10)|...
{
  const A = split(cur);
  const iIn = A.findIndex((x) => /^\\In/.test(x));
  if (kk(A[iIn + 1]!) === kk('Rcpo(i;r)')) swapAt(iIn, 'In/Rcpo(i)');
}
show('b');

// Move Rcpo(i) left to iOn
for (let g = 0; g < 8; g++) {
  const A = split(cur);
  const iIo = A.findIndex((x) => kk(x) === kk('i \\On'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r)'));
  if (iRc === iIo + 1) break;
  if (!swapAt(iRc - 1, `Rcpo(i)L ${kk(A[iRc - 1]!)}`)) break;
}
show('c');

// Clear between nPu and Cpo: move IsCpo(r1), r10nPc, Pc, IsCpo(i) right past Cpo... or left of nPu
// Try move them right past the Cpo|Ons|Rcpo block to after Rcpo(i)
for (let g = 0; g < 20; g++) {
  const A = split(cur);
  const a = A.map(kk);
  const iN = a.indexOf(kk('i \\nPu'));
  const iC = a.indexOf(kk('Cpo(r)'));
  if (iC === iN + 1) {
    console.log('nPu|Cpo ready');
    break;
  }
  // token at iN+1 should move right (past Cpo eventually) or left past nPu
  const blk = iN + 1;
  // prefer moving blocker right if it's an IsCpo or Pc or nPc
  if (swapAt(blk, `blkR ${kk(A[blk]!)}`)) continue;
  if (swapAt(iN, `nPuR/blk ${kk(A[blk]!)}`)) continue; // nPu past blocker = blocker left of nPu
  show('clear stuck');
  break;
}
show('d');

// Check contig and fold
{
  const A = split(cur);
  const a = A.map(kk);
  const iN = a.indexOf(kk('i \\nPu'));
  console.log(
    'contig check',
    a.slice(iN, iN + 5).join('|'),
    'Rcpo(i) at',
    a.indexOf(kk('Rcpo(i;r)'))
  );
  if (
    a[iN + 1] === kk('Cpo(r)') &&
    a[iN + 2] === kk('r \\On') &&
    a[iN + 3] === kk('i \\On') &&
    a[iN + 4] === kk('Rcpo(i;r)')
  ) {
    const n = A.slice();
    n.splice(iN + 1, 4, 'Rcpo(i;r)');
    go(join(n), 'rcpo25 fold i');
  }
}
show('after fold');
console.log('R want', 'i\\nPu | r_10\\nPcr | Cpo(r) | r\\On | i\\On | \\In\\Pni | IsCpo(i;r) | IsCpo(i;r_10) | IsCpo(r_1;r) | r_1\\Pcr_10 | ...');
