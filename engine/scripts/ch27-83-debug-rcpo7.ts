import { just, fingerprint as fp, ensure } from './ch27-lab';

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
  const t = s.slice(start).trim();
  if (t) items.push(t);
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');
function hop(a: string, b: string) {
  return just(83, a, b) ?? null;
}

let cur = fp(
  ',i_1 \\Ps i_2,IsCpo(i_1;r_10),IsCpo(i_2;r_10),IsCpo(j_1;r_10),IsCpo(j_2;r_10),j_1 \\Ps j_2,IsCpo(i_1;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),'
);

// Bubble Ps right until before IsCpo(i1;r20)
for (let g = 0; g < 30; g++) {
  const A = split(cur);
  const iPs = A.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_20)'));
  console.log(`g=${g} Ps@${iPs} Is@${iIs} right=${A[iPs + 1]}`);
  if (iPs + 1 === iIs) {
    console.log('ADJACENT');
    break;
  }
  if (iPs >= iIs) {
    console.log('Ps past Is');
    break;
  }
  const B = A.slice();
  [B[iPs], B[iPs + 1]] = [B[iPs + 1]!, B[iPs]!];
  const j = hop(cur, join(B));
  console.log('  ', j);
  if (!j) {
    // unfold?
    const m = A[iPs + 1]!.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
    if (m) {
      const C = A.slice();
      C.splice(iPs + 1, 1, `${m[1]} \\nPc ${m[2]}`, `${m[2]} \\Pu`);
      const j2 = hop(cur, join(C));
      console.log('  unfold', A[iPs + 1], j2);
      if (j2) {
        cur = fp(join(C));
        continue;
      }
    }
    break;
  }
  cur = fp(join(B));
}

// rcpo-7
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_20)'));
  const B = A.slice();
  B[iIs] = 'IsCpo(i_2;r_20)';
  console.log('rcpo-7', hop(cur, join(B)));
  if (hop(cur, join(B))) cur = fp(join(B));
}

// add i2 nPc
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_20)'));
  const B = A.slice();
  B.splice(iIs + 1, 0, 'i_2 \\nPc r_20');
  console.log('add nPc2', hop(cur, join(B)));
  if (hop(cur, join(B))) cur = fp(join(B));
}

// ensure Ps before nPc2 for 111fwd
{
  const A = split(cur);
  console.log(
    'after add',
    A.map((x, i) => `${i}:${x}`).filter((s) => /Ps|IsCpo|nPc/.test(s)).join(' | ')
  );
  const iPs = A.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
  const iNpc = A.findIndex((x) => kk(x) === kk('i_2 \\nPc r_20'));
  console.log('Ps@', iPs, 'nPc2@', iNpc);
  if (iPs + 1 !== iNpc && iNpc >= 0) {
    // may have Is between: Ps, IsCpo(i2), nPc
    if (iPs + 1 < A.length && kk(A[iPs + 1]!).startsWith('IsCpo') && iPs + 2 === iNpc) {
      // swap Is with nPc or Ps with Is
      const B = A.slice();
      [B[iPs + 1], B[iNpc]] = [B[iNpc]!, B[iPs + 1]!];
      console.log('Is<->nPc', hop(cur, join(B)));
      if (hop(cur, join(B))) cur = fp(join(B));
    }
  }
}

// 111fwd
{
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('i_2 \\nPc r_20'));
  const B = A.slice();
  B[iNpc] = 'i_1 \\nPc r_20';
  console.log('111fwd', hop(cur, join(B)));
  if (hop(cur, join(B))) cur = fp(join(B));
}

// rcpo-5: need IsCpo(i2) before i1 nPc
{
  let guard = 0;
  while (guard++ < 20) {
    const A = split(cur);
    const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_20)'));
    const iNpc = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_20'));
    console.log(`rcpo5prep Is@${iIs} nPc@${iNpc}`);
    if (iIs + 1 === iNpc) break;
    if (iIs < 0 || iNpc < 0) break;
    const swapIdx = iIs < iNpc ? iIs : iIs - 1;
    const B = A.slice();
    [B[swapIdx], B[swapIdx + 1]] = [B[swapIdx + 1]!, B[swapIdx]!];
    const j = hop(cur, join(B));
    console.log('  swap', j);
    if (!j) break;
    cur = fp(join(B));
  }
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_20'));
  const B = A.slice();
  B[iNpc] = 'IsCpo(i_1;r_20)';
  console.log('rcpo-5 restore i1', hop(cur, join(B)));
  if (hop(cur, join(B))) cur = fp(join(B));
}

console.log(
  'final IsCpos',
  split(cur).filter((x) => x.startsWith('IsCpo'))
);
console.log('has i2;r20', split(cur).some((x) => kk(x) === kk('IsCpo(i_2;r_20)')));
console.log('has i1;r20', split(cur).some((x) => kk(x) === kk('IsCpo(i_1;r_20)')));
