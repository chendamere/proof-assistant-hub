import { just, hypFor, stepsFor, fingerprint as fp, ensure } from './ch27-lab';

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
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');
const hyp = hypFor(81, 1);
const steps = stepsFor(81, 'then', 1).map(fp);
const L = steps[130]!;
const R = steps[131]!;

function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

// From Is|Pu|Rcpo (post f130l fold): insert r10 nPc r10 between via what?
t(
  'add r10nPc between Is|Pu',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\nPc r_10,r_10 \\Pu,Rcpo(i;r_10),'
);

// Bring existing r_10 nPc r between Is and Pu, then change r to r_10?
t(
  'Is|nPcr|Pu|Rcpo with our nPc',
  ',IsCpo(i;r_10),r_10 \\nPc r,r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\nPc r,Rcpo(i;r_10),r_10 \\Pu,'
);

// rcpo-9 false friend with only Is Pu Rcpo — works. Can we temporarily remove all other tokens?
// Move all other tokens into a region that doesn't count? Unlikely.

// Use i Pu undup + null to drop Rcpo, reorder, re-add
t('add iPu undup from nothing - need existing iPu');
t(
  'i nPu undup then somehow',
  ',i \\nPu,',
  ',i \\nPu,i \\nPu,'
);

// After Is|Pu|Rcpo: drop Rcpo with iPu. Get iPu by:
// undup i Pu from... we don't have i Pu
// Transfer r_10 Pu to i Pu via Ps?
t(
  'Pu transfer Ps',
  ',i \\Ps r_10,r_10 \\Pu,',
  ',i \\Ps r_10,i \\Pu,'
);
t(
  'Pu transfer Ps reverse',
  ',i \\Ps r_10,i \\Pu,',
  ',i \\Ps r_10,r_10 \\Pu,'
);

// Create i Ps r_10?
t(
  'create Ps from On/connectivity',
  ',i \\On,r_10 \\On,',
  ',i \\On,r_10 \\On,i \\Ps r_10,'
);

// Look at 63 pattern carefully in base steps from TeX
const b63 = stepsFor(63, 'base').map(fp);
console.log('\n63 base fails/steps with Pu/Rcpo:');
for (let i = 0; i < b63.length; i++) {
  const s = split(b63[i]!).map(kk).join(' | ');
  if (/Pu|Rcpo|IsCpo/.test(s)) console.log(i, s);
}

// From current Is|Pu|Rcpo|Pc state — list ALL legal moves including non-adj
console.log('\n=== legal from Is|Pu|Rcpo|Pc full ===');
let cur = L;
// rebuild to Is|Pu|Rcpo state
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const n = [...A];
  n.splice(i, 1, 'i \\nPc r_10', 'r_10 \\Pu');
  cur = join(n);
  // assume just ok
  const B = split(cur);
  const iPu = B.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  B.splice(iPu + 1, 0, 'r_10 \\Pu');
  cur = join(B);
  const C = split(cur);
  const iN = C.findIndex((x) => kk(x) === kk('i \\nPc r_10'));
  C.splice(iN, 2, 'IsCpo(i;r_10)');
  cur = join(C);
}
console.log('state', split(cur).map(kk).join(' | '));
console.log('just to state', just(81, L, cur, hyp) ?? '(multi-step)');

{
  const A = split(cur);
  for (let i = 0; i < A.length - 1; i++) {
    const n = [...A];
    [n[i], n[i + 1]] = [n[i + 1], n[i]];
    const j = just(81, cur, join(n), hyp);
    if (j) console.log('swap', kk(A[i]!), '↔', kk(A[i + 1]!), j);
  }
  // drop Rcpo
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  const drop = [...A];
  drop.splice(iRc, 1);
  console.log('drop Rcpo', just(81, cur, join(drop), hyp) ?? 'null');
  // Pu past Rcpo
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  if (iPu + 1 === iRc) {
    const n = [...A];
    [n[iPu], n[iRc]] = [n[iRc], n[iPu]];
    console.log('Pu↔Rcpo', just(81, cur, join(n), hyp) ?? 'null');
  }
  // unfold Is again
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const u = [...A];
  u.splice(iIs, 1, 'i \\nPc r_10', 'r_10 \\Pu');
  console.log('unfold again', just(81, cur, join(u), hyp) ?? 'null');
}

// KEY: park Pc AND Is(r1) AND everything right of Rcpo to the LEFT of Is|Pu|Rcpo
// so that only Is|Pu|Rcpo remain contiguous at the right end — then bare rcpo-9?
t(
  'with left noise only',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,'
);
t(
  'with left noise bare-ish',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',r_10 \\nPc r,IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,'
);
t(
  'end of formula Is|Pu|Rcpo only at end',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,'
);
