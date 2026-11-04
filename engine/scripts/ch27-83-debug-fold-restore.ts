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

function foldOne(cur: string, i: string, r: string): string | null {
  const npc = `${i} \\nPc ${r}`,
    pu = `${r} \\Pu`,
    is = `IsCpo(${i};${r})`;
  let c = cur;
  for (let g = 0; g < 40; g++) {
    const A = split(c);
    const i1 = A.findIndex((x) => kk(x) === kk(npc));
    const i2 = A.findIndex((x) => kk(x) === kk(pu));
    if (i1 < 0 || i2 < 0) return null;
    if (Math.abs(i1 - i2) === 1) {
      const lo = Math.min(i1, i2);
      const B = A.slice();
      B.splice(lo, 2, is);
      return hop(c, join(B)) ? fp(join(B)) : null;
    }
    const si = i1 < i2 ? i1 : i1 - 1;
    const B = A.slice();
    [B[si], B[si + 1]] = [B[si + 1]!, B[si]!];
    if (!hop(c, join(B))) return null;
    c = fp(join(B));
  }
  return null;
}

let cur = fp(
  ',IsCpo(i_1;r_10),i_2 \\nPc r_10,r_10 \\Pu,IsCpo(j_1;r_10),IsCpo(j_2;r_10),j_1 \\Ps j_2,i_1 \\Ps i_2,IsCpo(i_2;r_20),i_2 \\nPc r_20,IsCpo(j_1;r_20),r_10 \\nPc r_20,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),'
);

console.log('fold i2;r10', foldOne(cur, 'i_2', 'r_10') ? 'OK' : 'FAIL');
cur = foldOne(cur, 'i_2', 'r_10')!;
console.log(
  'after fold',
  split(cur)
    .map((x, i) => `${i}:${x}`)
    .filter((s) => /Ps|IsCpo|nPc|Pu/.test(s))
    .join(' | ')
);

// Ps <-> Is
{
  const A = split(cur);
  const iPs = A.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
  const B = A.slice();
  [B[iPs], B[iPs + 1]] = [B[iPs + 1]!, B[iPs]!];
  console.log('Ps<->Is2', hop(cur, join(B)));
  if (hop(cur, join(B))) cur = fp(join(B));
}

// Now Is, Ps, nPc — 111 needs Ps before nPc: already Ps|nPc if we swapped
{
  const A = split(cur);
  console.log(
    'seq',
    A.map((x, i) => `${i}:${x}`)
      .filter((s) => /Ps|IsCpo\(i_2;r_20\)|i_2 \\nPc|i_1 \\nPc/.test(s))
      .join(' | ')
  );
  const iPs = A.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
  const iNpc = A.findIndex((x) => kk(x) === kk('i_2 \\nPc r_20'));
  console.log('Ps@', iPs, 'nPc@', iNpc);
  if (iPs + 1 !== iNpc) {
    // bubble
    if (iNpc === iPs - 1) {
      const B = A.slice();
      [B[iNpc], B[iPs]] = [B[iPs]!, B[iNpc]!];
      console.log('swap to Ps|nPc', hop(cur, join(B)));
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
  if (!hop(cur, join(B))) {
    console.log('try ensure Ps before nPc first');
    process.exit(1);
  }
  cur = fp(join(B));
}

// rcpo-5: IsCpo(i2) before i1 nPc → IsCpo(i1)
{
  let g = 0;
  while (g++ < 20) {
    const A = split(cur);
    const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_20)'));
    const iNpc = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_20'));
    console.log(`prep Is@${iIs} nPc@${iNpc}`);
    if (iIs + 1 === iNpc) break;
    const si = iIs < iNpc ? iIs : iIs - 1;
    const B = A.slice();
    [B[si], B[si + 1]] = [B[si + 1]!, B[si]!];
    const j = hop(cur, join(B));
    console.log(' swap', A[si], A[si + 1], j);
    if (!j) {
      process.exit(1);
    }
    cur = fp(join(B));
  }
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_20'));
  const B = A.slice();
  B[iNpc] = 'IsCpo(i_1;r_20)';
  console.log('rcpo-5', hop(cur, join(B)));
  cur = fp(join(B));
}

console.log(
  'DONE',
  split(cur).filter((x) => x.startsWith('IsCpo')),
  'has both',
  split(cur).some((x) => kk(x) === kk('IsCpo(i_1;r_20)')) &&
    split(cur).some((x) => kk(x) === kk('IsCpo(i_2;r_20)'))
);
