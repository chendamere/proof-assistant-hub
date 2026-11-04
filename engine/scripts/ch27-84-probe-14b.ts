import { just, fingerprint as fp, ensure, stepsFor } from './ch27-lab';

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
  return just(84, a, b) ?? null;
}

// Verify soft add specificity
console.log('=== soft add specificity ===');
console.log('add i nPc (match)', hop(fp(',IsCpo(i;r_10),'), fp(',IsCpo(i;r_10),i \\nPc r_10,')));
console.log('add k2 nPc (mismatch?)', hop(fp(',IsCpo(i;r_10),'), fp(',IsCpo(i;r_10),k_2 \\nPc r_10,')));
console.log('add j nPc', hop(fp(',IsCpo(i;r_10),'), fp(',IsCpo(i;r_10),j \\nPc r_10,')));
console.log('add i nPc r20', hop(fp(',IsCpo(i;r_10),'), fp(',IsCpo(i;r_10),i \\nPc r_20,')));

// Soft add Pu for i vs k2
console.log('add r10 Pu', hop(fp(',IsCpo(i;r_10),'), fp(',IsCpo(i;r_10),r_10 \\Pu,')));
console.log('add k2 Pu', hop(fp(',IsCpo(i;r_10),'), fp(',IsCpo(i;r_10),k_2 \\Pu,')));
console.log('add i Pu', hop(fp(',IsCpo(i;r_10),'), fp(',IsCpo(i;r_10),i \\Pu,')));

// Dup IsCpo soft
console.log('dup IsCpo', hop(fp(',IsCpo(i;r_10),Rcpo(i;r_10),'), fp(',IsCpo(i;r_10),IsCpo(i;r_10),Rcpo(i;r_10),')));
console.log('rcpo52 reverse add Rcpo', hop(fp(',IsCpo(i;r_10),'), fp(',IsCpo(i;r_10),Rcpo(i;r_10),')));

// Path: soft add i nPc from IsCpo(i), transfer to k2 via Ps?
console.log('\n=== nPc transfer along Ps ===');
console.log(
  'k1 Ps k2, k1 nPc r -> k2 nPc?',
  hop(
    fp(',k_1 \\Ps k_2,k_1 \\nPc r_10,'),
    fp(',k_1 \\Ps k_2,k_2 \\nPc r_10,')
  )
);
console.log(
  'with IsCpo(k1)',
  hop(
    fp(',IsCpo(k_1;r_10),k_1 \\Ps k_2,k_1 \\nPc r_10,'),
    fp(',IsCpo(k_1;r_10),k_1 \\Ps k_2,k_2 \\nPc r_10,')
  )
);
console.log(
  'soft add k1 nPc keep',
  hop(
    fp(',IsCpo(k_1;r_10),k_1 \\Ps k_2,'),
    fp(',IsCpo(k_1;r_10),k_1 \\Ps k_2,k_1 \\nPc r_10,')
  )
);

// Keep both Pus: soft add k2 Pu somehow
console.log('\n=== keep both Pus ===');
console.log(
  'identical keep both? soft',
  hop(fp(',k_1 \\Ps k_2,k_1 \\Pu,'), fp(',k_1 \\Ps k_2,k_1 \\Pu,k_2 \\Pu,'))
);
// After soft-add k1 nPc from IsCpo(k1), soft-add k1 Pu? then identical?
console.log(
  'IsCpo soft i Pu',
  hop(fp(',IsCpo(k_1;r_10),'), fp(',IsCpo(k_1;r_10),k_1 \\Pu,'))
);

// Build full path from L toward R
const L = stepsFor(84, 'base').map(fp)[14]!;
const R = stepsFor(84, 'base').map(fp)[15]!;
let cur = L;
function go(next: string, label: string) {
  const j = hop(cur, next);
  console.log(label, j ?? 'NO');
  if (!j) return false;
  cur = fp(next);
  return true;
}

console.log('\n=== attempt full 14->15 ===');
// 1. soft add k1 nPc from IsCpo(k1)
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(k_1;r_10)'));
  const n = A.slice();
  n.splice(i + 1, 0, 'k_1 \\nPc r_10');
  go(join(n), 'add k1 nPc');
}
// 2. bubble Ps next to nPc, transfer?
{
  let guard = 0;
  while (guard++ < 20) {
    const A = split(cur);
    const iPs = A.findIndex((x) => kk(x) === kk('k_1 \\Ps k_2'));
    const iNpc = A.findIndex((x) => kk(x) === kk('k_1 \\nPc r_10'));
    if (iPs < 0 || iNpc < 0) break;
    if (Math.abs(iPs - iNpc) === 1) break;
    if (iNpc > iPs) {
      const n = A.slice();
      [n[iNpc - 1], n[iNpc]] = [n[iNpc]!, n[iNpc - 1]!];
      if (!go(join(n), 'bubble nPc left')) break;
    } else {
      const n = A.slice();
      [n[iNpc], n[iNpc + 1]] = [n[iNpc + 1]!, n[iNpc]!];
      if (!go(join(n), 'bubble nPc right')) break;
    }
  }
}
console.log(
  'transfer nPc',
  hop(
    fp(cur),
    fp(
      join(
        split(cur).map((x) => (kk(x) === kk('k_1 \\nPc r_10') ? 'k_2 \\nPc r_10' : x))
      )
    )
  )
);

// Try soft add IsCpo(i) dup via rcpo-4 / soft
console.log('\nsoft add IsCpo(i) at end before Rcpo');
{
  const A = split(L);
  const iR = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  const n = A.slice();
  n.splice(iR, 0, 'IsCpo(i;r_10)');
  console.log('dup IsCpo before Rcpo', hop(L, join(n)));
}
{
  const A = split(L);
  const iR = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  const n = A.slice();
  n.splice(iR, 0, 'IsCpo(i;r_10)', 'k_2 \\nPc r_10', 'k_2 \\Pu');
  console.log('add all three before Rcpo', hop(L, join(n)));
}

// What if the intended soft is a big soft theorem from chapter?
import { theorems } from '../../src/data/theorems';
const hits = theorems.filter((t) => {
  const r = t.rightSide;
  return r.includes('k_2') === false && r.includes('\\nPc') && r.includes('\\Pu') && r.includes('IsCpo');
});
console.log('IsCpo+nPc+Pu theorems', hits.slice(0, 10).map((t) => t.id));

// Search for soft theorems that mention both IsCpo and Pu and nPc on right with ~
const soft = theorems.filter(
  (t) => t.rightSide.includes('\\sim') && t.leftSide.includes('IsCpo') && t.rightSide.includes('\\nPc')
);
console.log(
  'soft IsCpo~nPc',
  soft.map((t) => t.id + ' :: ' + t.rightSide)
);
