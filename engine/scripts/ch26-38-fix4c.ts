import { just, fingerprint, ensure, stepsFor } from './ch26-lab';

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
  return a.findIndex((x) => kk(x) === kk(tok));
}

const L = stepsFor(38, 'base')[45]!;
console.log('L', fp(L));

let cur = L;
const go = (next: string, lab: string) => {
  const j = hop(cur, next);
  console.log(lab, j ?? 'FAIL');
  if (!j) throw new Error(lab);
  cur = next;
};

// Strategy: for each side: f6 (Cpo past Oc), bubble nPu to Oc, ops5rev, then f6 back?
for (const [r, n] of [
  ['r_1', 'n_1'],
  ['r_2', 'n_2'],
] as const) {
  // f6: Cpo, Oc -> Oc, Cpo  (Cpo currently before Oc)
  {
    const a = split(cur);
    const iC = find(a, `Cpo(${r})`);
    const iOc = find(a, `${r} \\Oc ${n}`);
    console.log(` ${r} Cpo@${iC} Oc@${iOc}`);
    if (iC >= 0 && iOc === iC + 1) {
      [a[iC], a[iOc]] = [a[iOc]!, a[iC]!];
      go(join(a), `f6 ${r}`);
    }
  }
  // bubble n Pu left to sit after Oc (past On and possibly Cpo)
  {
    let guard = 0;
    while (guard++ < 8) {
      const a = split(cur);
      const iOc = find(a, `${r} \\Oc ${n}`);
      const iPu = find(a, `${n} \\Pu`);
      if (iPu === iOc + 1) break;
      if (iPu < 0 || iOc < 0) throw new Error('missing');
      // swap Pu left one step
      if (iPu === 0) throw new Error('Pu at 0');
      [a[iPu - 1], a[iPu]] = [a[iPu]!, a[iPu - 1]!];
      go(join(a), `bubble ${n} left ${guard}`);
    }
  }
  // ops5rev
  {
    const a = split(cur);
    const iOc = find(a, `${r} \\Oc ${n}`);
    const iPu = find(a, `${n} \\Pu`);
    if (iPu !== iOc + 1) throw new Error('not adj');
    a.splice(iPu, 1);
    a.splice(iOc, 0, `${r} \\Pu`);
    go(join(a), `ops5rev ${r}`);
  }
}
console.log('cur', fp(cur));
const R = stepsFor(38, 'base')[46]!;
console.log('R  ', fp(R));
console.log('eq', fp(cur) === fp(R), 'hop', hop(cur, R));

// If not equal, try adjacent swaps toward R
if (fp(cur) !== fp(R)) {
  let guard = 0;
  while (fp(cur) !== fp(R) && guard++ < 30) {
    const A = split(cur);
    const B = split(R);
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
        const jj = hop(cur, next);
        if (jj) {
          console.log('swap', i, A[i], '<->', A[i + 1], jj);
          cur = next;
          swapped = true;
          break;
        }
      }
      used.set(k0, u0 + 1);
    }
    if (!swapped) {
      console.log('stuck');
      break;
    }
  }
  console.log('final eq', fp(cur) === fp(R), hop(cur, R));
}
