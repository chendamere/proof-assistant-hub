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
function go(label: string, a: string, b: string) {
  const j = hop(a, b);
  console.log(label, j ?? 'FAIL');
  return j ? fp(b) : null;
}

let cur = fp(
  ',IsCpo(i_1;r_10),IsCpo(j_1;r_10),IsCpo(i_1;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,i_1 \\Ps i_2,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),'
);

// Path A: add i1 nPc beside IsCpo (duplicate fact)
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const B = A.slice();
  B.splice(i + 1, 0, 'i_1 \\nPc r_10');
  const n = go('A1 add i1 nPc beside IsCpo', cur, join(B));
  if (n) cur = n;
}

// Reset
cur = fp(
  ',IsCpo(i_1;r_10),IsCpo(j_1;r_10),IsCpo(i_1;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,i_1 \\Ps i_2,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),'
);

// Path B: unfold IsCpo(i1;r10)
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const B = A.slice();
  B.splice(i, 1, 'i_1 \\nPc r_10', 'r_10 \\Pu');
  const n = go('B1 unfold IsCpo(i1;r10)', cur, join(B));
  if (!n) process.exit(1);
  cur = n;
}

// B2: try connectivity-111 reverse? i Ps j, i nPc m → i Ps j, j nPc m
{
  const A = split(cur);
  // replace i1 nPc r10 with i2 nPc r10 given i1 Ps i2
  const i = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_10'));
  const B = A.slice();
  B[i] = 'i_2 \\nPc r_10';
  go('B2a transfer nPc i1->i2 (replace)', cur, join(B));
  // ADD i2 nPc keeping i1
  const C = A.slice();
  C.splice(i + 1, 0, 'i_2 \\nPc r_10');
  go('B2b add i2 nPc beside i1 nPc', cur, join(C));
}

// B3: rcpo-7 style needs IsCpo - try fold first then... 
// Instead: get IsCpo back by folding, but first duplicate nPc

// Check connectivity rules that ADD nPc
console.log('\\n=== probe add i2 nPc with Ps ===');
{
  const mini = fp(',i_1 \\Ps i_2,i_1 \\nPc r_10,');
  console.log(
    'add i2 nPc',
    hop(mini, fp(',i_1 \\Ps i_2,i_1 \\nPc r_10,i_2 \\nPc r_10,'))
  );
  console.log(
    'replace with i2',
    hop(mini, fp(',i_1 \\Ps i_2,i_2 \\nPc r_10,'))
  );
  // reverse of 111: i Ps j, i nPc → i Ps j, j nPc
  console.log(
    '111rev',
    hop(fp(',i_1 \\Ps i_2,i_1 \\nPc r_10,'), fp(',i_1 \\Ps i_2,i_2 \\nPc r_10,'))
  );
  console.log(
    '111fwd',
    hop(fp(',i_1 \\Ps i_2,i_2 \\nPc r_10,'), fp(',i_1 \\Ps i_2,i_1 \\nPc r_10,'))
  );
}

// Path C: rcpo-7 replace then somehow get IsCpo(i1) back via rcpo-5?
console.log('\\n=== Path C: rcpo-7 then restore ===');
cur = fp(
  ',IsCpo(i_1;r_10),i_1 \\Ps i_2,r_10 \\nPc r_20,Rcpo(i_1;r_10),'
);
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const B = A.slice();
  B[i] = 'IsCpo(i_2;r_10)';
  const n = go('C1 rcpo-7', cur, join(B));
  if (n) {
    cur = n;
    // Now have IsCpo(i2). Unfold to get i2 nPc, fold? 
    // To get IsCpo(i1) back: need i1 nPc. Use 111fwd: i1 Ps i2, i2 nPc → i1 nPc
    const A2 = split(cur);
    const i2 = A2.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_10)'));
    const B2 = A2.slice();
    B2.splice(i2, 1, 'i_2 \\nPc r_10', 'r_10 \\Pu');
    const n2 = go('C2 unfold IsCpo(i2)', cur, join(B2));
    if (n2) {
      cur = n2;
      // 111fwd: replace i2 nPc with i1 nPc
      const A3 = split(cur);
      const iNpc = A3.findIndex((x) => kk(x) === kk('i_2 \\nPc r_10'));
      const B3 = A3.slice();
      B3[iNpc] = 'i_1 \\nPc r_10';
      const n3 = go('C3 111fwd to i1 nPc', cur, join(B3));
      if (n3) {
        cur = n3;
        // fold i1 nPc + r10 Pu → IsCpo(i1)
        const A4 = split(cur);
        // bubble them adjacent if needed
        const iNpc2 = A4.findIndex((x) => kk(x) === kk('i_1 \\nPc r_10'));
        const iPu = A4.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
        console.log('positions nPc', iNpc2, 'Pu', iPu);
        if (Math.abs(iNpc2 - iPu) === 1) {
          const lo = Math.min(iNpc2, iPu);
          const B4 = A4.slice();
          B4.splice(lo, 2, 'IsCpo(i_1;r_10)');
          const n4 = go('C4 fold IsCpo(i1)', cur, join(B4));
          if (n4) {
            cur = n4;
            // Now have IsCpo(i1) but LOST IsCpo(i2). Need i2 nPc for rcpo-5.
            // We lost i2 nPc when we did 111fwd.
          }
        }
      }
    }
  }
}

// Path D: the known transfer pattern from clear2 notes
// drop nPc (with IsCpo before), rcpo-7, add nPc, ...
console.log('\\n=== Path D: classic nPc transfer then rcpo-5 ===');
cur = fp(',IsCpo(i_1;r_10),i_1 \\nPc r_10,i_1 \\Ps i_2,');
console.log('start D', cur);
{
  // drop nPc with IsCpo before
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_10'));
  const B = A.slice();
  B.splice(iNpc, 1);
  const n = go('D1 drop nPc', cur, join(B));
  if (n) {
    cur = n;
    const A2 = split(cur);
    const iIs = A2.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    const B2 = A2.slice();
    B2[iIs] = 'IsCpo(i_2;r_10)';
    const n2 = go('D2 rcpo-7', cur, join(B2));
    if (n2) {
      cur = n2;
      const A3 = split(cur);
      const iIs2 = A3.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_10)'));
      const B3 = A3.slice();
      B3.splice(iIs2 + 1, 0, 'i_2 \\nPc r_10');
      const n3 = go('D3 add i2 nPc', cur, join(B3));
      if (n3) {
        cur = n3;
        // Ps sym
        const A4 = split(cur);
        const iPs = A4.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
        const B4 = A4.slice();
        B4[iPs] = 'i_2 \\Ps i_1';
        const n4 = go('D4 Ps sym', cur, join(B4));
        if (n4) {
          cur = n4;
          const A5 = split(cur);
          const iIs3 = A5.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_10)'));
          const B5 = A5.slice();
          B5[iIs3] = 'IsCpo(i_1;r_10)';
          const n5 = go('D5 rcpo-7 back', cur, join(B5));
          if (n5) {
            cur = n5;
            const A6 = split(cur);
            const iPs2 = A6.findIndex((x) => kk(x) === kk('i_2 \\Ps i_1'));
            const B6 = A6.slice();
            B6[iPs2] = 'i_1 \\Ps i_2';
            const n6 = go('D6 Ps sym back', cur, join(B6));
            if (n6) {
              cur = n6;
              console.log('after transfer', cur);
              // Now: IsCpo(i1), i2 nPc, Ps — apply rcpo-5
              const A7 = split(cur);
              const iNpc2 = A7.findIndex((x) => kk(x) === kk('i_2 \\nPc r_10'));
              const B7 = A7.slice();
              B7.splice(iNpc2 + 1, 0, 'IsCpo(i_2;r_10)');
              go('D7 rcpo-5 add IsCpo(i2)', cur, join(B7));
            }
          }
        }
      }
    }
  }
}

// How to get initial i1 nPc WITH IsCpo? Unfold creates it but removes IsCpo.
// Soft? Or addNpc when IsCpo present?
console.log('\\n=== add nPc with IsCpo present ===');
console.log(
  'addNpc',
  hop(fp(',IsCpo(i_1;r_10),'), fp(',IsCpo(i_1;r_10),i_1 \\nPc r_10,'))
);
console.log(
  'addNpc before',
  hop(fp(',IsCpo(i_1;r_10),'), fp(',i_1 \\nPc r_10,IsCpo(i_1;r_10),'))
);
// unfold then undup-fold trick: unfold → have nPc,Pu; somehow re-add IsCpo?
console.log(
  're-add IsCpo after unfold',
  hop(
    fp(',i_1 \\nPc r_10,r_10 \\Pu,'),
    fp(',IsCpo(i_1;r_10),i_1 \\nPc r_10,r_10 \\Pu,')
  )
);
console.log(
  'dup IsCpo soft4?',
  hop(fp(',IsCpo(i_1;r_10),'), fp(',IsCpo(i_1;r_10),IsCpo(i_1;r_10),'))
);
