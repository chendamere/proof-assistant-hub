/**
 * Build mid-path for base 14->15: need contiguous identical-80 then soft adds.
 */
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

const L = stepsFor(84, 'base').map(fp)[14]!;
const R = stepsFor(84, 'base').map(fp)[15]!;
console.log('L items', split(L).map(kk).join(' ; '));
console.log('R items', split(R).map(kk).join(' ; '));

let cur = L;
const path: string[] = [];
function go(next: string, label: string) {
  const j = hop(cur, next);
  console.log(label, j ?? 'NO', '->', split(next).length);
  if (!j) return false;
  cur = fp(next);
  path.push(cur);
  return true;
}

// Bubble k1 Pu next to k1 Ps k2
{
  let guard = 0;
  while (guard++ < 30) {
    const A = split(cur);
    const iPs = A.findIndex((x) => kk(x) === kk('k_1 \\Ps k_2'));
    const iPu = A.findIndex((x) => kk(x) === kk('k_1 \\Pu'));
    if (iPs < 0 || iPu < 0) break;
    if (iPu === iPs + 1) break;
    if (iPu > iPs + 1) {
      const n = A.slice();
      [n[iPu - 1], n[iPu]] = [n[iPu]!, n[iPu - 1]!];
      if (!go(join(n), `bubble Pu left ${iPu}`)) break;
    } else {
      const n = A.slice();
      [n[iPu], n[iPu + 1]] = [n[iPu + 1]!, n[iPu]!];
      if (!go(join(n), `bubble Pu right ${iPu}`)) break;
    }
  }
}

// identical-80: k1 Ps k2, k1 Pu -> k1 Ps k2, k2 Pu
{
  const A = split(cur);
  const iPs = A.findIndex((x) => kk(x) === kk('k_1 \\Ps k_2'));
  const iPu = A.findIndex((x) => kk(x) === kk('k_1 \\Pu'));
  console.log('contig', iPs, iPu);
  if (iPs >= 0 && iPu === iPs + 1) {
    const n = A.slice();
    n[iPu] = 'k_2 \\Pu';
    go(join(n), 'identical-80 -> k2 Pu');
  }
}

// soft add k2 nPc r10 from IsCpo(k1)? or from soft?
console.log(
  'soft add k2 nPc from IsCpo(k1)',
  hop(fp(',IsCpo(k_1;r_10),k_1 \\Ps k_2,'), fp(',IsCpo(k_1;r_10),k_1 \\Ps k_2,k_2 \\nPc r_10,'))
);
console.log(
  'soft add k2 nPc from IsCpo(i)',
  hop(fp(',IsCpo(i;r_10),'), fp(',IsCpo(i;r_10),k_2 \\nPc r_10,'))
);
console.log(
  'rcpo-1 soft add i nPc',
  hop(fp(',IsCpo(i;r_10),'), fp(',IsCpo(i;r_10),i \\nPc r_10,'))
);
console.log(
  'rcpo-3 soft add r Pu',
  hop(fp(',IsCpo(i;r_10),'), fp(',IsCpo(i;r_10),r_10 \\Pu,'))
);
console.log(
  'rcpo-4 soft dup IsCpo',
  hop(fp(',IsCpo(i;r_10),'), fp(',IsCpo(i;r_10),IsCpo(i;r_10),'))
);

// After k2 Pu: can we soft-add k2 nPc via connectivity / IsCpo?
console.log(
  'with k2 Pu add nPc',
  hop(
    fp(',IsCpo(k_1;r_10),k_1 \\Ps k_2,k_2 \\Pu,'),
    fp(',IsCpo(k_1;r_10),k_1 \\Ps k_2,k_2 \\nPc r_10,k_2 \\Pu,')
  )
);

// Look at what soft theorems match adding nPc for k2 when IsCpo(k1) and Ps
import { theorems } from '../../src/data/theorems';
const softNpc = theorems.filter(
  (t) =>
    (t.rightSide.includes('\\nPc') || t.leftSide.includes('\\nPc')) &&
    (t.leftSide.includes('\\Ps') || t.rightSide.includes('IsCpo')) &&
    t.id.includes('rcpo') ||
    t.id.includes('cpo') ||
    t.id.includes('identical') ||
    t.id.includes('connectivity')
);
// narrower
const hits = theorems.filter((t) => {
  const L = t.leftSide + t.rightSide;
  return L.includes('\\Ps') && L.includes('\\nPc') && (L.includes('IsCpo') || L.includes('Rcpo'));
});
console.log('\nPs+nPc+IsCpo/Rcpo theorems', hits.length);
for (const t of hits.slice(0, 20)) {
  console.log(t.id);
  console.log(' ', t.leftSide.slice(0, 90));
  console.log(' ', t.rightSide.slice(0, 90));
}
