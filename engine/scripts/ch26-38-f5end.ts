import { just, stepsFor, fingerprint, ensure } from './ch26-lab';

function hop(a: string, b: string) {
  const j = just(38, a, b, null);
  return j && j !== 'thm-empty-branch-null' ? j : null;
}
function split(expr: string): string[] {
  const s = ensure(expr);
  const items: string[] = [];
  let depth = 0;
  let start = 0;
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
function join(items: string[]): string {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');
const fp = fingerprint;
function find(a: string[], tok: string) {
  const i = a.findIndex((x) => kk(x) === kk(tok));
  if (i < 0) throw new Error('missing ' + tok);
  return i;
}

// Confirm adjacency requirement
console.log(
  'adj Cpo after Ps',
  hop(
    ',r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,Cpo(r_1),r_2 \\Pu,r_20 \\Pu,r_2 \\Ps r_20,Cpo(r_2),',
    ',r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,Cpo(r_10),r_2 \\Pu,r_20 \\Pu,r_2 \\Ps r_20,Cpo(r_2),'
  )
);

const steps = stepsFor(38, 'base');
const target = fp(steps[steps.length - 1]!);
let cur = fp(steps[74]!); // clean but wrong order
console.log('start', cur);

const path: string[] = [];
const go = (next: string, lab: string) => {
  const j = hop(cur, next);
  console.log(lab, j ?? 'FAIL');
  if (!j) throw new Error(lab);
  cur = fp(next);
  path.push(cur);
};

// Bubble to: r1 Pu, r10 Pu, r1 Ps r10, Cpo(r1), r2 Pu, r20 Pu, r2 Ps r20, Cpo(r2), nPc, Pne, Pne?
// Current 74: Pne, Ps r10, Ps r20, r10 Pu, r20 Pu, r1 Pu, r2 Pu, nPc, Cpo r1, Cpo r2, Pne
// Desired local clusters

// Use target-guided bubble toward a known-good arrangement
const desired =
  ',r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,Cpo(r_1),r_2 \\Pu,r_20 \\Pu,r_2 \\Ps r_20,Cpo(r_2),r_1 \\nPc r_2,r_1 \\Pne r_2,r_1 \\Pne r_2,';

// stepwise: move r1 Pu before r10 Pu before Ps, Cpo after Ps
function bubbleToward(goal: string) {
  let guard = 0;
  while (fp(cur) !== fp(goal) && guard++ < 60) {
    const A = split(cur);
    const B = split(goal);
    // If multisets differ, can't
    const pos = new Map<string, number[]>();
    B.forEach((g, i) => {
      const k = kk(g);
      if (!pos.has(k)) pos.set(k, []);
      pos.get(k)!.push(i);
    });
    const used = new Map<string, number>();
    let swapped = false;
    for (let i = 0; i + 1 < A.length; i++) {
      const k0 = kk(A[i]!);
      const k1 = kk(A[i + 1]!);
      const u0 = used.get(k0) ?? 0;
      const u1 = used.get(k1) ?? 0;
      const p0 = pos.get(k0)?.[u0];
      const p1 = pos.get(k1)?.[u1];
      if (p0 != null && p1 != null && p0 > p1) {
        const n = A.slice();
        [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
        const next = join(n);
        if (hop(cur, next)) {
          go(next, `swap ${i}`);
          swapped = true;
          break;
        }
      }
      used.set(k0, u0 + 1);
    }
    if (!swapped) {
      console.log('stuck bubbling', fp(cur));
      break;
    }
  }
}

bubbleToward(desired);
console.log('after bubble eq desired?', fp(cur) === fp(desired), hop(cur, desired));

// Try f5 from whatever order we have if clusters form
{
  const a = split(cur);
  // Check if we have r1 Pu, r10 Pu, r1 Ps, Cpo(r1) as contiguous subsequence (not necessarily starting at 0)
  const iPs = find(a, 'r_1 \\Ps r_10');
  console.log(
    'around r1 Ps',
    a.slice(Math.max(0, iPs - 2), iPs + 3)
  );
  if (kk(a[iPs - 2] ?? '') === 'r_1\\Pu' && kk(a[iPs - 1] ?? '') === 'r_10\\Pu' && kk(a[iPs + 1] ?? '') === 'Cpo(r_1)') {
    a[iPs + 1] = 'Cpo(r_10)';
    go(join(a), 'f5 r1');
  } else {
    // force build the cluster by extracting items
    console.log('need manual cluster build');
  }
}
