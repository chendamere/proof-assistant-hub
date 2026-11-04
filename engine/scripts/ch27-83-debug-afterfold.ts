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

const cur = fp(
  ',IsCpo(i_1;r_10),IsCpo(i_2;r_10),IsCpo(j_1;r_10),IsCpo(j_2;r_10),j_1 \\Ps j_2,i_1 \\Ps i_2,IsCpo(i_2;r_20),i_2 \\nPc r_20,IsCpo(j_1;r_20),r_10 \\nPc r_20,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),'
);

const A = split(cur);
const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_20)'));
const iNpc = A.findIndex((x) => kk(x) === kk('i_2 \\nPc r_20'));
const iPs = A.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
console.log('pos', iPs, iIs, iNpc);

{
  const B = A.slice();
  [B[iIs], B[iNpc]] = [B[iNpc]!, B[iIs]!];
  console.log('Is<->nPc', hop(cur, join(B)));
}
{
  const B = A.slice();
  [B[iPs], B[iIs]] = [B[iIs]!, B[iPs]!];
  console.log('Ps<->Is', hop(cur, join(B)));
}

// Remove IsCpo(i2;r10) from context — does it enable?
{
  const items = A.filter((x) => kk(x) !== kk('IsCpo(i_2;r_10)'));
  const a = fp(join(items));
  const X = split(a);
  const p = X.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
  const is = X.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_20)'));
  const B = X.slice();
  [B[p], B[is]] = [B[is]!, B[p]!];
  console.log('without IsCpo(i2;r10) Ps<->Is', hop(a, join(B)));
  const C = X.slice();
  const is2 = X.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_20)'));
  const n = X.findIndex((x) => kk(x) === kk('i_2 \\nPc r_20'));
  [C[is2], C[n]] = [C[n]!, C[is2]!];
  console.log('without IsCpo(i2;r10) Is<->nPc', hop(a, join(C)));
}

// Soft drop IsCpo(i2;r10) to nPc, then?
console.log(
  'soft IsCpo(i2;r10)->nPc',
  hop(
    fp(',IsCpo(i_2;r_10),IsCpo(i_2;r_20),i_2 \\nPc r_20,i_1 \\Ps i_2,'),
    fp(',i_2 \\nPc r_10,IsCpo(i_2;r_20),i_2 \\nPc r_20,i_1 \\Ps i_2,')
  )
);

// Drop i2 nPc r20 soft, move Is next to Ps differently, use 111 with add after reorder
console.log('drop nPc20', (() => {
  const B = A.slice();
  B.splice(iNpc, 1);
  return hop(cur, join(B));
})());

// After drop: get Ps|Is adjacent (already are), apply something else?
// Use connectivity to transfer WITHOUT nPc: only rcpo-7 which we already did.

// Try: unfold IsCpo(i2;r20) to nPc+Pu, then 111 with Ps before nPc
console.log('\\n--- unfold is2;r20 for 111 ---');
{
  let c = cur;
  // first drop the extra soft nPc
  const B = A.slice();
  B.splice(iNpc, 1);
  console.log('drop soft nPc', hop(c, join(B)));
  c = fp(join(B));
  // unfold IsCpo(i2;r20)
  const X = split(c);
  const idx = X.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_20)'));
  const Y = X.slice();
  Y.splice(idx, 1, 'i_2 \\nPc r_20', 'r_20 \\Pu');
  console.log('unfold', hop(c, join(Y)));
  c = fp(join(Y));
  console.log(
    'seq',
    split(c)
      .map((x, i) => `${i}:${x}`)
      .filter((s) => /Ps|nPc|Pu|IsCpo\(i/.test(s))
      .join(' | ')
  );
  // Want Ps before i2 nPc
  const Z = split(c);
  const p = Z.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
  const n = Z.findIndex((x) => kk(x) === kk('i_2 \\nPc r_20'));
  console.log('Ps@', p, 'nPc@', n);
  if (p + 1 === n) {
    const W = Z.slice();
    W[n] = 'i_1 \\nPc r_20';
    console.log('111fwd', hop(c, join(W)));
  } else if (n === p + 0) {
    /* same */
  } else {
    // Ps should be just before nPc — currently Ps, nPc, Pu if unfold replaced Is which was after Ps
    // Ps was before Is, unfold replaces Is with nPc,Pu → Ps, nPc, Pu
    const W = Z.slice();
    W[n] = 'i_1 \\nPc r_20';
    console.log('111fwd direct', hop(c, join(W)));
  }
}
