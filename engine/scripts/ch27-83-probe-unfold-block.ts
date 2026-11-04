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
const path: string[] = [cur];
const step = (label: string, next: string) => {
  cur = must(label, cur, next);
  path.push(cur);
};

// 1 add i1 nPc
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const B = A.slice();
  B.splice(i + 1, 0, 'i_1 \\nPc r_10');
  step('1 add nPc', join(B));
}

// 2 unfold IsCpo(i1;r20) blocker
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_20)'));
  const B = A.slice();
  B.splice(i, 1, 'i_1 \\nPc r_20', 'r_20 \\Pu');
  step('2 unfold IsCpo(i1;r20)', join(B));
}

// 3 bubble Ps left until adjacent to i1 nPc r10 (after IsCpo i1;r10)
for (let k = 0; k < 20; k++) {
  const A = split(cur);
  const iPs = A.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
  const iNpc = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_10'));
  console.log(`3.${k} Ps@${iPs} nPc10@${iNpc} left=${A[iPs - 1]}`);
  if (iPs >= 0 && iNpc >= 0 && iPs === iNpc + 1) {
    console.log('Ps right after nPc10');
    break;
  }
  if (iPs === iNpc - 1) {
    // Ps before nPc — swap to nPc before Ps? 111 wants Ps before nPc
    console.log('Ps before nPc — good for 111');
    break;
  }
  // bubble Ps left
  const B = A.slice();
  [B[iPs - 1], B[iPs]] = [B[iPs]!, B[iPs - 1]!];
  step(`3 Ps left past ${A[iPs - 1]}`, join(B));
}

// Ensure Ps immediately before i1 nPc r10
{
  const A = split(cur);
  const iPs = A.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
  const iNpc = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_10'));
  if (iPs + 1 !== iNpc) {
    // if nPc before Ps with gap, or Ps after nPc
    if (iNpc + 1 === iPs) {
      // nPc, Ps — swap
      const B = A.slice();
      [B[iNpc], B[iPs]] = [B[iPs]!, B[iNpc]!];
      step('3b swap nPc-Ps', join(B));
    } else throw new Error(`bad positions Ps=${iPs} nPc=${iNpc}`);
  }
}

// 4 111rev
{
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_10'));
  const B = A.slice();
  B[iNpc] = 'i_2 \\nPc r_10';
  step('4 111rev', join(B));
}

// 5 bring IsCpo(i1;r10) before i2 nPc, apply rcpo-5
for (let k = 0; k < 25; k++) {
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const iNpc = A.findIndex((x) => kk(x) === kk('i_2 \\nPc r_10'));
  console.log(`5.${k} Is@${iIs} nPc2@${iNpc}`);
  if (iIs + 1 === iNpc) break;
  if (iIs < iNpc) {
    const B = A.slice();
    [B[iIs], B[iIs + 1]] = [B[iIs + 1]!, B[iIs]!];
    const j = hop(cur, join(B));
    if (j) {
      console.log(`  Is right past ${A[iIs + 1]}`, j);
      cur = fp(join(B));
      path.push(cur);
      continue;
    }
    const C = A.slice();
    [C[iNpc - 1], C[iNpc]] = [C[iNpc]!, C[iNpc - 1]!];
    step(`  nPc left past ${A[iNpc - 1]}`, join(C));
  } else {
    const B = A.slice();
    [B[iIs - 1], B[iIs]] = [B[iIs]!, B[iIs - 1]!];
    step(`  Is left past ${A[iIs - 1]}`, join(B));
  }
}
{
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('i_2 \\nPc r_10'));
  const B = A.slice();
  B[iNpc] = 'IsCpo(i_2;r_10)';
  step('5 rcpo-5', join(B));
}

// 6 fold IsCpo(i1;r20) back: need i1 nPc r20 adjacent to r20 Pu
for (let k = 0; k < 30; k++) {
  const A = split(cur);
  const i1 = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_20'));
  const i2 = A.findIndex((x) => kk(x) === kk('r_20 \\Pu'));
  if (i1 < 0 || i2 < 0) {
    console.log('fold atoms missing — maybe already folded?');
    break;
  }
  if (Math.abs(i1 - i2) === 1) {
    const lo = Math.min(i1, i2);
    const B = A.slice();
    B.splice(lo, 2, 'IsCpo(i_1;r_20)');
    step('6 fold IsCpo(i1;r20)', join(B));
    break;
  }
  if (i1 < i2) {
    const B = A.slice();
    [B[i1], B[i1 + 1]] = [B[i1 + 1]!, B[i1]!];
    step(`6 bubble nPc20 right`, join(B));
  } else {
    const B = A.slice();
    [B[i1 - 1], B[i1]] = [B[i1]!, B[i1 - 1]!];
    step(`6 bubble nPc20 left`, join(B));
  }
}

console.log('\\nSUCCESS steps', path.length);
console.log('IsCpo(i1;r10)', split(cur).filter((x) => kk(x).startsWith('IsCpo(i_1')).join(', '));
console.log('IsCpo(i2;r10)', split(cur).some((x) => kk(x) === kk('IsCpo(i_2;r_10)')));
console.log(cur);
