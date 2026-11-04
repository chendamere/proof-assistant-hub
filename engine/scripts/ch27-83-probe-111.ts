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
function must(label: string, a: string, b: string) {
  const j = hop(a, b);
  console.log(label, j ?? 'FAIL');
  if (!j) throw new Error(label);
  return fp(b);
}

let cur = fp(
  ',IsCpo(i_1;r_10),IsCpo(j_1;r_10),IsCpo(i_1;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,i_1 \\Ps i_2,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),'
);

// 1. add i1 nPc after IsCpo(i1;r10)
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const B = A.slice();
  B.splice(i + 1, 0, 'i_1 \\nPc r_10');
  cur = must('1 add nPc', cur, join(B));
}

// 2. Bubble nPc right toward Ps (nPc can cross IsCpos?)
for (let k = 0; k < 15; k++) {
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_10'));
  const iPs = A.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
  console.log(`k=${k} nPc@${iNpc} Ps@${iPs} leftOfNpc=${A[iNpc - 1]} rightOfNpc=${A[iNpc + 1]}`);
  if (iPs >= 0 && iNpc >= 0 && Math.abs(iPs - iNpc) === 1) {
    console.log('adjacent nPc-Ps');
    // ensure Ps before nPc for 111rev: i Ps j, i nPc
    if (iPs + 1 === iNpc) break;
    // nPc before Ps — swap
    const B = A.slice();
    [B[iNpc], B[iPs]] = [B[iPs]!, B[iNpc]!];
    cur = must('2 swap to Ps before nPc', cur, join(B));
    break;
  }
  if (iNpc < iPs) {
    const B = A.slice();
    [B[iNpc], B[iNpc + 1]] = [B[iNpc + 1]!, B[iNpc]!];
    const j = hop(cur, join(B));
    console.log(`  nPc right past ${A[iNpc + 1]}`, j ?? 'FAIL');
    if (!j) {
      // try bubbling Ps left instead
      const C = A.slice();
      [C[iPs - 1], C[iPs]] = [C[iPs]!, C[iPs - 1]!];
      const j2 = hop(cur, join(C));
      console.log(`  Ps left past ${A[iPs - 1]}`, j2 ?? 'FAIL');
      if (!j2) throw new Error('stuck');
      cur = fp(join(C));
    } else cur = fp(join(B));
  } else {
    const B = A.slice();
    [B[iPs], B[iPs + 1]] = [B[iPs + 1]!, B[iPs]!];
    cur = must(`2 Ps right`, cur, join(B));
  }
}

console.log('before 111:', split(cur).slice(0, 10).join(' | '));

// 3. 111rev: i1 nPc → i2 nPc
{
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_10'));
  const B = A.slice();
  B[iNpc] = 'i_2 \\nPc r_10';
  cur = must('3 111rev', cur, join(B));
}

// 4. rcpo-5: need IsCpo(i1;r10) and i2 nPc → replace nPc with IsCpo(i2)
{
  // may need IsCpo before nPc adjacent
  let guard = 0;
  while (guard++ < 25) {
    const A = split(cur);
    const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    const iNpc = A.findIndex((x) => kk(x) === kk('i_2 \\nPc r_10'));
    console.log(`rcpo5 prep Is@${iIs} nPc@${iNpc}`);
    if (iIs >= 0 && iNpc === iIs + 1) break;
    if (iIs < iNpc) {
      // bubble Is right or nPc left
      const B = A.slice();
      [B[iIs], B[iIs + 1]] = [B[iIs + 1]!, B[iIs]!];
      const j = hop(cur, join(B));
      if (j) {
        cur = fp(join(B));
        console.log('  Is right', j);
        continue;
      }
      const C = A.slice();
      [C[iNpc - 1], C[iNpc]] = [C[iNpc]!, C[iNpc - 1]!];
      cur = must('  nPc left', cur, join(C));
    } else {
      const B = A.slice();
      [B[iIs - 1], B[iIs]] = [B[iIs]!, B[iIs - 1]!];
      cur = must('  Is left', cur, join(B));
    }
  }
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('i_2 \\nPc r_10'));
  const B = A.slice();
  B[iNpc] = 'IsCpo(i_2;r_10)';
  cur = must('4 rcpo-5', cur, join(B));
}

console.log('SUCCESS');
console.log('has i1', split(cur).some((x) => kk(x) === kk('IsCpo(i_1;r_10)')));
console.log('has i2', split(cur).some((x) => kk(x) === kk('IsCpo(i_2;r_10)')));
console.log(cur);
