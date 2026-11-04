import { just, stepsFor, hypFor, fingerprint as fp, ensure } from './ch27-lab';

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
let cur = steps[130]!;
const R = steps[131]!;

function go(next: string, label: string) {
  const h = just(81, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  return true;
}
function show(t: string) {
  console.log('>>', t, split(cur).map(kk).join(' | '));
}
function swapAt(i: number, label: string) {
  const A = split(cur);
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  return go(join(n), label);
}

show('L');
console.log('R', split(R).map(kk).join(' | '));

// Reverse rcpo-3 at IsCpo(i;r10)|Rcpo(i;r10)
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  console.log('Is10', iIs, 'Rc10', iRc);
  if (iRc === iIs + 1) {
    const n = A.slice();
    n.splice(iIs + 1, 0, 'r_10 \\Pu');
    go(join(n), 'rev rcpo-3');
  }
}
show('after add');
// Move r10 Pu past Rcpo to match R
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  if (iPu >= 0 && kk(A[iPu + 1]!) === kk('Rcpo(i;r_10)')) {
    swapAt(iPu, 'r10Pu past Rcpo');
  }
}
show('end');
console.log('MATCH', fp(cur) === fp(R));

// Also probe fail 131: drop Cpo(r), r On, r1 On — rcpo25 fold with r1?
console.log('\n=== fail 131 ===');
cur = steps[131]!;
const R2 = steps[132]!;
show('L131');
console.log('R131', split(R2).map(kk).join(' | '));

// Need to remove Cpo(r)|rOn and r1On — arrange nPu-like or use Rcpo(r1) fold
// Looking at R: keeps Cpo(r10)|r10On, drops Cpo(r)|rOn|r1On, Rcpo(r1) moves left
// Try: park r1On next to Cpo(r)|rOn|Rcpo(r1) for rcpo25 with r1 nPu? We don't have r1 nPu
// Or: unfold isn't right. Maybe drop via rcpo-25 using i nPu at front? But Ons are r On and i On, Rcpo is r1.

t131();
function t131() {
  // Bubble IsCpo(r1) next to arrange: Cpo(r)|rOn|r1On|Rcpo(r1) contiguous then fold?
  console.log(
    'rcpo25 r1 fold',
    just(
      81,
      ',r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),',
      ',r_1 \\nPu,Rcpo(r_1;r),',
      hyp
    ) ?? 'null'
  );
  console.log(
    'fold without nPu: Cpo rOn r1On Rcpo',
    just(
      81,
      ',IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),',
      ',IsCpo(r_1;r),Rcpo(r_1;r),',
      hyp
    ) ?? 'null'
  );
  // From L131 arrange Cpo|rOn|r1On|Rcpo by moving r1On left past Cpo10 cluster
  const A = split(cur);
  // ... IsCpo(r1) | Cpo(r) | rOn | Rcpo(r1) | Cpo10 | r10On | r1On | Os | Tm
  // Want r1On next to rOn before Rcpo: IsCpo(r1)|Cpo|rOn|r1On|Rcpo
  for (let g = 0; g < 8; g++) {
    const B = split(cur);
    const iR1 = B.findIndex((x) => kk(x) === kk('r_1 \\On'));
    const iRo = B.findIndex((x) => kk(x) === kk('r \\On'));
    if (iR1 === iRo + 1) break;
    if (iR1 > iRo + 1 && swapAt(iR1 - 1, `r1OnL ${kk(B[iR1 - 1]!)}`)) continue;
    break;
  }
  show('r1On parked');
  // Move Rcpo(r1) left to after r1On
  for (let g = 0; g < 6; g++) {
    const B = split(cur);
    const iR1 = B.findIndex((x) => kk(x) === kk('r_1 \\On'));
    const iRc = B.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
    if (iRc === iR1 + 1) break;
    if (iRc > iR1 + 1 && swapAt(iRc - 1, `Rcpo(r1)L ${kk(B[iRc - 1]!)}`)) continue;
    break;
  }
  show('Rcpo at r1On');
  // Now need r1 nPu — convert or use thm? Try fold with IsCpo(r1) before Cpo block
  {
    const B = split(cur);
    const a = B.map(kk);
    console.log('slice', a.join(' | '));
  }
}
