import { just, ensure, stepsFor, fingerprint as fp } from './ch27-lab';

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

function show(lab: string, a: string, b: string) {
  const j = just(80, a, b, null);
  console.log(lab, j ?? 'FAIL');
  return j;
}

const steps = stepsFor(80, 'base');
const L = steps[25]!,
  R = steps[26]!;
let cur = L;

// 1 drop r1 nPc
{
  const A = split(cur);
  A.splice(
    A.findIndex((x) => kk(x) === 'r_1\\nPcr'),
    1
  );
  if (!show('1 drop nPc', cur, join(A))) process.exit(1);
  cur = join(A);
}
// 2 bubble Ps next to IsCpo if needed, transfer IsCpo r1->r10
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === 'IsCpo(r_1;r)');
  A[iIs] = 'IsCpo(r_10;r)';
  if (!show('2 IsCpo->r10', cur, join(A))) {
    // bubble Ps adjacent
    console.log(' need bubble; state', split(cur).map(kk));
    process.exit(1);
  }
  cur = join(A);
}
// 3 add r10 nPc
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === 'IsCpo(r_10;r)');
  A.splice(iIs + 1, 0, 'r_10 \\nPc r');
  if (!show('3 add r10 nPc after IsCpo', cur, join(A))) {
    // try other positions
    let ok = false;
    for (let p = 0; p <= split(cur).length; p++) {
      const n = split(cur);
      n.splice(p, 0, 'r_10 \\nPc r');
      if (show(`3b add at ${p}`, cur, join(n))) {
        cur = join(n);
        ok = true;
        break;
      }
    }
    if (!ok) process.exit(1);
  } else cur = join(A);
}
// 4 transfer IsCpo r10->r1 (rcpo-7 reverse)
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === 'IsCpo(r_10;r)');
  A[iIs] = 'IsCpo(r_1;r)';
  if (!show('4 IsCpo->r1', cur, join(A))) process.exit(1);
  cur = join(A);
}
console.log('match R?', fp(cur) === fp(R));
if (fp(cur) !== fp(R)) {
  console.log('cur', split(cur).map(kk).join(' | '));
  console.log('R  ', split(R).map(kk).join(' | '));
  console.log('reorder?', just(80, cur, R, null));
}

// === drop Ps fail 43 ===
console.log('\n=== drop Ps ===');
const L2 = steps[43]!,
  R2 = steps[44]!;
cur = L2;
console.log('L', split(L2).map(kk).join(' | '));
// drop Pc via 193rev (Ps, Pc => Ps)
{
  const A = split(cur);
  // make Ps and Pc adjacent?
  const iPc = A.findIndex((x) => kk(x) === 'r_1\\Pcr_10');
  A.splice(iPc, 1);
  if (!show('drop Pc', cur, join(A))) {
    console.log('try bubble Ps next to Pc first');
  } else {
    cur = join(A);
    // 196: Pu Pu Ps => Pu Pu Pc
    const B = split(cur);
    // ensure order Pu Pu Ps
    const iPs = B.findIndex((x) => kk(x) === 'r_1\\Psr_10');
    B[iPs] = 'r_1 \\Pc r_10';
    show('196 Ps->Pc', cur, join(B));
  }
}
