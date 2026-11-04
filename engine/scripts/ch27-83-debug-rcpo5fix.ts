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
function trySwap(cur: string, i: number) {
  const A = split(cur);
  if (i < 0 || i + 1 >= A.length) return null;
  const B = A.slice();
  [B[i], B[i + 1]] = [B[i + 1]!, B[i]!];
  return hop(cur, join(B)) ? fp(join(B)) : null;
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
    if (i1 < 0 || i2 < 0) return split(c).some((x) => kk(x) === kk(is)) ? c : null;
    if (Math.abs(i1 - i2) === 1) {
      const lo = Math.min(i1, i2);
      const B = A.slice();
      B.splice(lo, 2, is);
      return hop(c, join(B)) ? fp(join(B)) : null;
    }
    const n = i1 < i2 ? trySwap(c, i1) : trySwap(c, i1 - 1);
    if (!n) return null;
    c = n;
  }
  return null;
}

// Reconstruct parked → unfold → add → bubble → 111 state carefully
let cur = fp(
  ',IsCpo(i_1;r_10),IsCpo(i_2;r_10),IsCpo(j_1;r_10),IsCpo(j_2;r_10),j_1 \\Ps j_2,IsCpo(i_1;r_20),IsCpo(j_1;r_20),i_1 \\Ps i_2,r_10 \\nPc r_20,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),'
);

// unfold i1;r10
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const B = A.slice();
  B.splice(i, 1, 'i_1 \\nPc r_10', 'r_10 \\Pu');
  cur = fp(join(B));
}
// add nPc20
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_20)'));
  const B = A.slice();
  B.splice(i + 1, 0, 'i_1 \\nPc r_20');
  cur = fp(join(B));
}
// bubble Ps left to nPc
for (let g = 0; g < 20; g++) {
  const A = split(cur);
  const iPs = A.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
  const iNpc = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_20'));
  if (iPs === iNpc + 1) {
    const n = trySwap(cur, iNpc);
    if (!n) throw new Error('swap');
    cur = n;
    break;
  }
  if (iPs + 1 === iNpc) break;
  const n = trySwap(cur, iPs - 1);
  if (!n) throw new Error('bubble ' + A[iPs - 1]);
  cur = n;
}
// 111rev
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_20'));
  const B = A.slice();
  B[i!] = 'i_2 \\nPc r_20';
  cur = fp(join(B));
}
console.log(
  'after 111',
  split(cur)
    .map((x, i) => `${i}:${x}`)
    .join(' | ')
);

// Fold i1;r10 first
{
  const n = foldOne(cur, 'i_1', 'r_10');
  console.log('fold i1;r10', n ? 'OK' : 'FAIL');
  if (n) cur = n;
}
console.log(
  'after fold',
  split(cur)
    .map((x, i) => `${i}:${x}`)
    .filter((s) => /IsCpo|Ps|nPc|Pu/.test(s))
    .join(' | ')
);

// Bring IsCpo(i1;r20) before i2 nPc — prefer moving nPc left
for (let g = 0; g < 25; g++) {
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_20)'));
  const iNpc = A.findIndex((x) => kk(x) === kk('i_2 \\nPc r_20'));
  console.log(`g=${g} Is@${iIs} nPc@${iNpc} between=${A.slice(iIs + 1, iNpc).join(';')}`);
  if (iIs + 1 === iNpc) break;
  // try nPc left
  if (iNpc > iIs + 1) {
    const n = trySwap(cur, iNpc - 1);
    if (n) {
      cur = n;
      continue;
    }
  }
  // try Is right
  if (iIs < iNpc) {
    const n = trySwap(cur, iIs);
    if (n) {
      cur = n;
      continue;
    }
  }
  console.log('stuck', A[iIs + 1], A[iNpc - 1]);
  break;
}

{
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('i_2 \\nPc r_20'));
  const B = A.slice();
  B[iNpc!] = 'IsCpo(i_2;r_20)';
  console.log('rcpo-5', hop(cur, join(B)));
  if (hop(cur, join(B))) {
    cur = fp(join(B));
    console.log(
      'SUCCESS',
      split(cur)
        .filter((x) => x.startsWith('IsCpo'))
        .join(', ')
    );
  }
}
