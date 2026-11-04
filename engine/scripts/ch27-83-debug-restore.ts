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

console.log(
  'Ps-Is2 alone',
  hop(fp(',i_1 \\Ps i_2,IsCpo(i_2;r_20),'), fp(',IsCpo(i_2;r_20),i_1 \\Ps i_2,'))
);
console.log(
  'Is2-nPc2 alone',
  hop(fp(',IsCpo(i_2;r_20),i_2 \\nPc r_20,'), fp(',i_2 \\nPc r_20,IsCpo(i_2;r_20),'))
);
console.log(
  'Ps Is nPc -> Ps nPc Is',
  hop(
    fp(',i_1 \\Ps i_2,IsCpo(i_2;r_20),i_2 \\nPc r_20,'),
    fp(',i_1 \\Ps i_2,i_2 \\nPc r_20,IsCpo(i_2;r_20),')
  )
);
console.log(
  'Ps Is nPc -> Is Ps nPc',
  hop(
    fp(',i_1 \\Ps i_2,IsCpo(i_2;r_20),i_2 \\nPc r_20,'),
    fp(',IsCpo(i_2;r_20),i_1 \\Ps i_2,i_2 \\nPc r_20,')
  )
);

// Full context after rcpo-7+add — reconstruct
let cur = fp(
  ',IsCpo(i_1;r_10),i_2 \\nPc r_10,r_10 \\Pu,IsCpo(j_1;r_10),IsCpo(j_2;r_10),j_1 \\Ps j_2,i_1 \\Ps i_2,IsCpo(i_2;r_20),i_2 \\nPc r_20,IsCpo(j_1;r_20),r_10 \\nPc r_20,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),'
);

console.log('\\nfull Ps-Is2', (() => {
  const A = split(cur);
  const iPs = A.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
  const B = A.slice();
  [B[iPs], B[iPs + 1]] = [B[iPs + 1]!, B[iPs]!];
  return hop(cur, join(B));
})());

console.log('full Is-nPc', (() => {
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_20)'));
  const B = A.slice();
  [B[iIs], B[iIs + 1]] = [B[iIs + 1]!, B[iIs]!];
  return hop(cur, join(B));
})());

// Add nPc BEFORE Is (after Ps): Ps, nPc, Is
{
  const A = split(cur);
  // remove existing nPc and re-add after Ps
  const iNpc = A.findIndex((x) => kk(x) === kk('i_2 \\nPc r_20'));
  const B = A.slice();
  B.splice(iNpc, 1);
  const iPs = B.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
  B.splice(iPs + 1, 0, 'i_2 \\nPc r_20');
  console.log('reposition nPc after Ps', hop(cur, join(B)));
}

// Soft drop nPc then re-add after Ps
{
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('i_2 \\nPc r_20'));
  const B = A.slice();
  B.splice(iNpc, 1);
  console.log('drop nPc', hop(cur, join(B)));
  if (hop(cur, join(B))) {
    cur = fp(join(B));
    const C = split(cur);
    const iPs = C.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
    C.splice(iPs + 1, 0, 'i_2 \\nPc r_20');
    console.log('re-add after Ps', hop(cur, join(C)));
    if (hop(cur, join(C))) {
      cur = fp(join(C));
      // 111fwd
      const D = split(cur);
      const i = D.findIndex((x) => kk(x) === kk('i_2 \\nPc r_20'));
      D[i!] = 'i_1 \\nPc r_20';
      console.log('111fwd', hop(cur, join(D)));
      if (hop(cur, join(D))) {
        cur = fp(join(D));
        // need IsCpo(i2) before i1 nPc for rcpo-5
        let g = 0;
        while (g++ < 15) {
          const X = split(cur);
          const iIs = X.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_20)'));
          const iN = X.findIndex((x) => kk(x) === kk('i_1 \\nPc r_20'));
          console.log(`  prep Is@${iIs} nPc@${iN}`);
          if (iIs + 1 === iN) break;
          const si = iIs < iN ? iIs : iIs - 1;
          const Y = X.slice();
          [Y[si], Y[si + 1]] = [Y[si + 1]!, Y[si]!];
          const j = hop(cur, join(Y));
          console.log('  swap', j);
          if (!j) break;
          cur = fp(join(Y));
        }
        const X = split(cur);
        const iN = X.findIndex((x) => kk(x) === kk('i_1 \\nPc r_20'));
        const Y = X.slice();
        Y[iN!] = 'IsCpo(i_1;r_20)';
        console.log('rcpo-5', hop(cur, join(Y)));
        if (hop(cur, join(Y))) {
          cur = fp(join(Y));
          console.log(
            'SUCCESS',
            split(cur).filter((x) => x.startsWith('IsCpo'))
          );
        }
      }
    }
  }
}

// Alt: add nPc after Ps initially (not after Is)
console.log('\\n--- alt: add nPc after Ps ---');
{
  let c = fp(
    ',IsCpo(i_1;r_10),i_2 \\nPc r_10,r_10 \\Pu,IsCpo(j_1;r_10),IsCpo(j_2;r_10),j_1 \\Ps j_2,i_1 \\Ps i_2,IsCpo(i_2;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),'
  );
  const A = split(c);
  const iPs = A.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
  // IsCpo(i2) should be right after Ps for soft1 add beside IsCpo - soft1 adds nPc beside IsCpo
  // Try add after Ps (before Is)
  const B = A.slice();
  B.splice(iPs + 1, 0, 'i_2 \\nPc r_20');
  console.log('add nPc after Ps (Is after)', hop(c, join(B)));
  // Try add after Is
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_20)'));
  const C = A.slice();
  C.splice(iIs + 1, 0, 'i_2 \\nPc r_20');
  console.log('add nPc after Is', hop(c, join(C)));
  // Try add before Is (Ps, Is) -> insert between
  const D = A.slice();
  D.splice(iIs, 0, 'i_2 \\nPc r_20');
  console.log('add nPc before Is', hop(c, join(D)));
}
