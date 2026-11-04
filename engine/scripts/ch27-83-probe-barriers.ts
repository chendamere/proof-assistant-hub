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

// After step1 of previous: what blocks Ps left?
let cur = fp(
  ',IsCpo(i_1;r_10),i_1 \\nPc r_10,IsCpo(j_1;r_10),IsCpo(i_1;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,i_1 \\Ps i_2,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),'
);
// Simulate two successful bubbles
cur = fp(
  hop(
    cur,
    join((() => {
      const A = split(cur);
      const iPs = A.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
      [A[iPs - 1], A[iPs]] = [A[iPs]!, A[iPs - 1]!];
      return A;
    })())
  )
    ? join((() => {
        const A = split(cur);
        const iPs = A.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
        [A[iPs - 1], A[iPs]] = [A[iPs]!, A[iPs - 1]!];
        return A;
      })())
    : cur
);

// Show current and what Ps is adjacent to
function show(c: string) {
  const A = split(c);
  const iPs = A.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
  console.log(
    'Ps at',
    iPs,
    'left',
    A[iPs - 1],
    'right',
    A[iPs + 1],
    'IsCpo(i1) at',
    A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'))
  );
}

// Rebuild cleanly
cur = fp(
  ',IsCpo(i_1;r_10),i_1 \\nPc r_10,IsCpo(j_1;r_10),IsCpo(i_1;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,i_1 \\Ps i_2,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),'
);
show(cur);

// Bubble Ps left once
for (let k = 0; k < 6; k++) {
  const A = split(cur);
  const iPs = A.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
  if (iPs <= 0) break;
  const B = A.slice();
  [B[iPs - 1], B[iPs]] = [B[iPs]!, B[iPs - 1]!];
  const j = hop(cur, join(B));
  console.log(`bubble ${k}: swap with`, A[iPs - 1], '→', j ?? 'FAIL');
  if (!j) {
    // Try rcpo-4 to move the blocker IsCpo
    const blocker = A[iPs - 1]!;
    console.log('  blocker is', blocker);
    // Can Ps swap with IsCpo via rcpo-4 if we rearrange?
    // Try moving IsCpo(i1;r10) - the target - using soft4 past things
    break;
  }
  cur = fp(join(B));
  show(cur);
}

// Mini probes: what can Ps cross?
console.log('\\n=== what can i1 Ps i2 cross? ===');
const partners = [
  'IsCpo(i_1;r_10)',
  'IsCpo(j_1;r_10)',
  'IsCpo(i_1;r_20)',
  'r_10 \\nPc r_20',
  'i_1 \\nPc r_10',
  'Rcpo(i_1;r_10)',
  'j_1 \\Ps j_2',
  'r_1 \\Ps r_10',
];
for (const p of partners) {
  const a = fp(`,${p},i_1 \\Ps i_2,`);
  const b = fp(`,i_1 \\Ps i_2,${p},`);
  console.log('Ps left past', p, hop(a, b));
  console.log('Ps right past', p, hop(b, a));
}

// rcpo-7 with correct order mini
console.log('\\n=== rcpo-7 order ===');
console.log(
  'Ps before Is',
  hop(fp(',i_1 \\Ps i_2,IsCpo(i_1;r_10),'), fp(',i_1 \\Ps i_2,IsCpo(i_2;r_10),'))
);
console.log(
  'Is before Ps',
  hop(fp(',IsCpo(i_1;r_10),i_1 \\Ps i_2,'), fp(',IsCpo(i_2;r_10),i_1 \\Ps i_2,'))
);

// Simpler path: don't move Ps to IsCpo — move IsCpo next to Ps via soft4
console.log('\\n=== move IsCpo to Ps via soft4 ===');
cur = fp(
  ',IsCpo(i_1;r_10),i_1 \\nPc r_10,IsCpo(j_1;r_10),IsCpo(i_1;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,i_1 \\Ps i_2,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),'
);
for (let k = 0; k < 10; k++) {
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const iPs = A.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
  if (iIs + 1 === iPs || iPs + 1 === iIs) {
    console.log('adjacent!', iIs, iPs);
    break;
  }
  // bubble IsCpo right toward Ps
  if (iIs < iPs) {
    const B = A.slice();
    [B[iIs], B[iIs + 1]] = [B[iIs + 1]!, B[iIs]!];
    const j = hop(cur, join(B));
    console.log(`Is right past`, A[iIs + 1], j ?? 'FAIL');
    if (!j) break;
    cur = fp(join(B));
  }
}

// Drop nPc first (cleanup), then move IsCpo to Ps
console.log('\\n=== drop nPc first then move Is to Ps ===');
cur = fp(
  ',IsCpo(i_1;r_10),i_1 \\nPc r_10,IsCpo(j_1;r_10),IsCpo(i_1;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,i_1 \\Ps i_2,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),'
);
{
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_10'));
  const B = A.slice();
  B.splice(iNpc, 1);
  const j = hop(cur, join(B));
  console.log('drop nPc', j);
  if (j) cur = fp(join(B));
}
for (let k = 0; k < 12; k++) {
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const iPs = A.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
  console.log(`k=${k} Is@${iIs} Ps@${iPs}`);
  if (iPs + 1 === iIs) {
    console.log('Ps before Is — ready for rcpo-7');
    break;
  }
  if (iIs + 1 === iPs) {
    // swap to get Ps before Is
    const B = A.slice();
    [B[iIs], B[iPs]] = [B[iPs]!, B[iIs]!];
    const j = hop(cur, join(B));
    console.log('swap Is-Ps', j);
    if (j) cur = fp(join(B));
    break;
  }
  if (iIs < iPs) {
    const B = A.slice();
    [B[iIs], B[iIs + 1]] = [B[iIs + 1]!, B[iIs]!];
    const j = hop(cur, join(B));
    console.log(`Is right past ${A[iIs + 1]}`, j ?? 'FAIL');
    if (!j) break;
    cur = fp(join(B));
  } else {
    const B = A.slice();
    [B[iPs], B[iPs + 1]] = [B[iPs + 1]!, B[iPs]!];
    const j = hop(cur, join(B));
    console.log(`Ps right past ${A[iPs + 1]}`, j ?? 'FAIL');
    if (!j) break;
    cur = fp(join(B));
  }
}
