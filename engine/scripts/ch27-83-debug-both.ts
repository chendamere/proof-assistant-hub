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

// After 111fwd from unfold path
let cur = fp(
  ',IsCpo(i_1;r_10),IsCpo(i_2;r_10),IsCpo(j_1;r_10),IsCpo(j_2;r_10),j_1 \\Ps j_2,i_1 \\Ps i_2,i_1 \\nPc r_20,r_20 \\Pu,IsCpo(j_1;r_20),r_10 \\nPc r_20,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),'
);

console.log('soft add IsCpo(i1) keeping nPc', (() => {
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_20'));
  const B = A.slice();
  B.splice(i, 0, 'IsCpo(i_1;r_20)');
  return hop(cur, join(B));
})());

console.log('fold to IsCpo(i1)', (() => {
  const A = split(cur);
  const i1 = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_20'));
  const i2 = A.findIndex((x) => kk(x) === kk('r_20 \\Pu'));
  const lo = Math.min(i1, i2);
  const B = A.slice();
  B.splice(lo, 2, 'IsCpo(i_1;r_20)');
  return hop(cur, join(B));
})());

// Fold to IsCpo(i1), then rcpo-7 to i2 — but lose i1 again.
// Instead: fold to IsCpo(i1), soft-add i1 nPc, 111rev, rcpo-5 → classic ADD path with Ps already before Is!
console.log('\\n=== classic add after restoring i1 via fold ===');
{
  // fold
  const A = split(cur);
  const lo = Math.min(
    A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_20')),
    A.findIndex((x) => kk(x) === kk('r_20 \\Pu'))
  );
  const B = A.slice();
  B.splice(lo, 2, 'IsCpo(i_1;r_20)');
  console.log('fold', hop(cur, join(B)));
  cur = fp(join(B));
  // Now: Ps, IsCpo(i1;r20) adjacent? check
  const X = split(cur);
  console.log(
    'seq',
    X.map((x, i) => `${i}:${x}`)
      .filter((s) => /i_1 \\Ps|IsCpo\(i_1;r_20\)|IsCpo\(i_2/.test(s))
      .join(' | ')
  );
  // soft add nPc after Is
  const iIs = X.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_20)'));
  const Y = X.slice();
  Y.splice(iIs + 1, 0, 'i_1 \\nPc r_20');
  console.log('add nPc', hop(cur, join(Y)));
  cur = fp(join(Y));
  // Need Ps before nPc: currently Ps, Is, nPc OR Is, Ps, nPc?
  const Z = split(cur);
  const iPs = Z.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
  const iNpc = Z.findIndex((x) => kk(x) === kk('i_1 \\nPc r_20'));
  const iIs2 = Z.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_20)'));
  console.log('Ps@', iPs, 'Is@', iIs2, 'nPc@', iNpc);
  // If Ps|Is|nPc: swap Is-nPc? or drop Is temporarily?
  if (iPs + 1 === iIs2 && iIs2 + 1 === iNpc) {
    // Try Is<->nPc
    const W = Z.slice();
    [W[iIs2], W[iNpc]] = [W[iNpc]!, W[iIs2]!];
    console.log('Is<->nPc', hop(cur, join(W)));
    // Try soft drop Is to allow Ps|nPc, then soft add Is back
    const W2 = Z.slice();
    W2.splice(iIs2, 1);
    console.log('soft drop Is', hop(cur, join(W2)));
    if (hop(cur, join(W2))) {
      let c2 = fp(join(W2));
      // 111rev
      const Q = split(c2);
      const n = Q.findIndex((x) => kk(x) === kk('i_1 \\nPc r_20'));
      Q[n!] = 'i_2 \\nPc r_20';
      console.log('111rev', hop(c2, join(Q)));
      c2 = fp(join(Q));
      // soft add IsCpo(i1) back beside... from nPc? or from nowhere
      // We need IsCpo(i1) for rcpo-5. Soft add from i1... we don't have i1 nPc anymore.
      // Soft: nPc ~ IsCpo means we can convert? 
      console.log(
        'add IsCpo(i1) from empty beside Ps',
        (() => {
          const R = split(c2);
          const p = R.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
          R.splice(p + 1, 0, 'IsCpo(i_1;r_20)');
          return hop(c2, join(R));
        })()
      );
    }
  }
}

// Better idea: BEFORE rcpo-7, do classic 111 path but with Ps already adjacent to IsCpo(i1;r20)
// Ps|Is(i1;r20) — soft add nPc after Is → Ps|Is|nPc
// Soft drop Is (rcpo-1) → Ps|nPc — then 111rev → Ps|nPc2
// Soft add Is back: need IsCpo(i1) for rcpo-5. From where?
// Soft add IsCpo from nPc alone: hop(,i2 nPc,, ,IsCpo(i2),) ?
console.log('\\nsoft nPc->IsCpo', hop(fp(',i_2 \\nPc r_20,'), fp(',IsCpo(i_2;r_20),')));
console.log(
  'soft keep nPc add Is',
  hop(fp(',i_2 \\nPc r_20,'), fp(',IsCpo(i_2;r_20),i_2 \\nPc r_20,'))
);

// rcpo-5 needs IsCpo(i1)+i2 nPc. If we soft-drop Is then 111rev, we need IsCpo(i1) again.
// KEEP a copy: soft-add nPc first (dup), then soft-drop Is? 
// Start: Ps|Is. Add nPc → Ps|Is|nPc. 
// Can we soft-add SECOND nPc? 
console.log(
  'dup nPc',
  hop(
    fp(',IsCpo(i_1;r_20),i_1 \\nPc r_20,'),
    fp(',IsCpo(i_1;r_20),i_1 \\nPc r_20,i_1 \\nPc r_20,')
  )
);
