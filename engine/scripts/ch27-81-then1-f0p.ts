import { just, hypFor, fingerprint as fp, ensure, stepsFor } from './ch27-lab';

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
const R = stepsFor(81, 'then', 1).map(fp)[50]!;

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

// 1. Is10 past Rcpo (In still left — probe said OK)
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (kk(A[i + 1]!) === kk('Rcpo(i;r)')) swapAt(i, 'Is10/Rcpo');
}
show('a');

// 2. In past Rcpo? null — move In left instead out of the gap
for (let g = 0; g < 10; g++) {
  const A = split(cur);
  const iIn = A.findIndex((x) => /^\\In/.test(x));
  const iIo = A.findIndex((x) => kk(x) === kk('i \\On'));
  if (iIn < 0 || iIn < iIo) break;
  if (!swapAt(iIn - 1, `InL ${kk(A[iIn - 1]!)}`)) break;
}
show('b In left');

// 3. Pc past Rcpo
for (let g = 0; g < 8; g++) {
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r)'));
  if (iPc > iRc) break;
  if (iPc === iRc - 1) {
    swapAt(iPc, 'Pc/Rcpo');
    break;
  }
  if (iPc < iRc - 1 && swapAt(iPc, `PcR ${kk(A[iPc + 1]!)}`)) continue;
  break;
}
show('c');

// 4. r10nPc — move left out of gap past iOn
for (let g = 0; g < 10; g++) {
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('r_10 \\nPc r'));
  const iIo = A.findIndex((x) => kk(x) === kk('i \\On'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r)'));
  if (iNpc < iIo || iNpc > iRc) break;
  if (!swapAt(iNpc - 1, `nPcL ${kk(A[iNpc - 1]!)}`)) break;
}
show('d');

{
  const A = split(cur);
  const a = A.map(kk);
  const iN = a.indexOf(kk('i \\nPu'));
  console.log('at nPu', a.slice(iN, iN + 6).join('|'));
  if (
    a[iN + 1] === kk('Cpo(r)') &&
    a[iN + 2] === kk('r \\On') &&
    a[iN + 3] === kk('i \\On') &&
    a[iN + 4] === kk('Rcpo(i;r)')
  ) {
    const n = A.slice();
    n.splice(iN + 1, 4, 'Rcpo(i;r)');
    go(join(n), 'rcpo25');
  }
}
show('after fold');

// Greedy toward R with expand
for (let guard = 0; guard < 100 && fp(cur) !== fp(R); guard++) {
  const A = split(cur);
  if (!A.some((x) => kk(x) === kk('Cpo(r)'))) {
    const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
    const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r)'));
    if (iRc === iN + 1) {
      const n = A.slice();
      n.splice(iRc, 1, 'Cpo(r)', 'r \\On', 'i \\On', 'Rcpo(i;r)');
      if (go(join(n), 'expand')) continue;
    } else if (iRc > iN + 1 && swapAt(iRc - 1, 'RcL')) continue;
  }
  const B = split(R);
  const pos = new Map<string, number[]>();
  B.forEach((g, i) => {
    const k = kk(g);
    if (!pos.has(k)) pos.set(k, []);
    pos.get(k)!.push(i);
  });
  const used = new Map<string, number>();
  let swapped = false;
  for (let i = 0; i + 1 < A.length; i++) {
    const k0 = kk(A[i]!),
      k1 = kk(A[i + 1]!);
    const u0 = used.get(k0) ?? 0;
    const p0 = pos.get(k0)?.[u0];
    const p1 = pos.get(k1)?.[used.get(k1) ?? 0];
    used.set(k0, u0 + 1);
    if (p0 == null || p1 == null || p0 <= p1) continue;
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    if (!just(81, cur, join(n), hyp)) continue;
    go(join(n), 'g');
    swapped = true;
    break;
  }
  if (!swapped) {
    console.log('STUCK', split(cur).map(kk).join(' | '));
    break;
  }
}
console.log('MATCH', fp(cur) === fp(R));
show('end');
console.log('R ', split(R).map(kk).join(' | '));
