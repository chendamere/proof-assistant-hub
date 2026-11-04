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
  return !!j;
}

const steps = stepsFor(80, 'base');
const L = steps[43]!,
  R = steps[44]!;
let cur = L;
console.log('start', split(cur).map(kk).join(' | '));
console.log('tgt  ', split(R).map(kk).join(' | '));

// Bubble Ps left next to Pc (Pc is at 0, Ps at 3)
while (true) {
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === 'r_1\\Pcr_10');
  const iPs = A.findIndex((x) => kk(x) === 'r_1\\Psr_10');
  if (Math.abs(iPc - iPs) === 1) break;
  if (iPs > iPc + 1) {
    const n = A.slice();
    [n[iPs - 1], n[iPs]] = [n[iPs]!, n[iPs - 1]!];
    if (!show(`bubble Ps left ${iPs}`, cur, join(n))) break;
    cur = join(n);
  } else break;
}
console.log('adj', split(cur).map(kk).join(' | '));

// 193rev: drop Pc when Ps present (sim reverse of Ps => add Pc)
{
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === 'r_1\\Pcr_10');
  A.splice(iPc, 1);
  if (!show('drop Pc', cur, join(A))) {
    // try other: drop Ps directly with various contexts
    console.log('trying alternate drops');
    const B = split(L);
    // 196 with Pu Pu Ps consecutive replacing to Pc - but already have Pc
    // Order: move to Pu, Pu, Ps, (Pc elsewhere) then drop Pc, then 196
  } else {
    cur = join(A);
  }
}

// If drop Pc worked: 196 Ps->Pc
if (!split(cur).some((x) => kk(x) === 'r_1\\Pcr_10')) {
  // arrange Pu Pu Ps
  let guard = 0;
  while (guard++ < 30) {
    const A = split(cur);
    const iPs = A.findIndex((x) => kk(x) === 'r_1\\Psr_10');
    const i1 = A.findIndex((x) => kk(x) === 'r_1\\Pu');
    const i2 = A.findIndex((x) => kk(x) === 'r_10\\Pu');
    if (i1 >= 0 && i2 >= 0 && iPs >= 0) {
      const idxs = [i1, i2, iPs].sort((a, b) => a - b);
      if (idxs[2]! - idxs[0]! === 2 && Math.max(i1, i2) < iPs) {
        A[iPs] = 'r_1 \\Pc r_10';
        if (show('196', cur, join(A))) {
          cur = join(A);
          break;
        }
      }
    }
    // bubble
    const n = A.slice();
    // move Ps right of both Pus
    if (iPs < Math.max(i1, i2)) {
      [n[iPs], n[iPs + 1]] = [n[iPs + 1]!, n[iPs]!];
      if (show('Ps right', cur, join(n))) {
        cur = join(n);
        continue;
      }
    }
    break;
  }
}

console.log('match?', fp(cur) === fp(R), just(80, cur, R, null));
console.log('cur', split(cur).map(kk).join(' | '));

// Alternate: use 196 forward on a copy without needing drop Pc first —
// replace Ps with nothing by: unfold? or rcpo property IsCpo => nPs then drop?
console.log('\n--- alt: drop Ps via IsCpo nPs property ---');
{
  let c = L;
  // add r1 nPs r10 via IsCpo? rcpo-2: IsCpo => sim nPs — but nPs of r, not r10
  // connectivity-194: nPc => add nPs (same pair)
  // We have Ps, want to drop it. 
  // Try: 196 with both Pu adjacent to Ps, replacing Ps with Pc — duplicate Pc — then drop one Pc
  const A = split(c);
  // reorder to r1Pu, r10Pu, r1Ps, r1Pc, ...
  const want = join([
    'r_1 \\Pu',
    'r_10 \\Pu',
    'r_1 \\Ps r_10',
    'r_1 \\Pc r_10',
    'IsCpo(r_1;r)',
    'Cpo(r_10)',
    'r_10 \\On',
    'Rcpo(r_1;r)',
  ]);
  console.log('to want', just(80, c, want, null) ?? 'FAIL');
  // stepwise
  // currently Pc, Pu, Pu, Ps, IsCpo, ...
  // swap to Pu, Pu, Ps, Pc
  c = L;
  const swaps = [
    [0, 1], // Pc <-> Pu => Pu, Pc, Pu, Ps
  ];
  void swaps;
  let a = split(c);
  [a[0], a[1]] = [a[1]!, a[0]!];
  if (show('s0', c, join(a))) c = join(a);
  a = split(c);
  // Pu, Pc, Pu, Ps -> Pu, Pu, Pc, Ps
  const iPc = a.findIndex((x) => kk(x) === 'r_1\\Pcr_10');
  [a[iPc], a[iPc + 1]] = [a[iPc + 1]!, a[iPc]!];
  if (show('s1', c, join(a))) c = join(a);
  a = split(c);
  // Pu, Pu, Pc, Ps -> Pu, Pu, Ps, Pc
  const iPc2 = a.findIndex((x) => kk(x) === 'r_1\\Pcr_10');
  [a[iPc2], a[iPc2 + 1]] = [a[iPc2 + 1]!, a[iPc2]!];
  if (show('s2', c, join(a))) c = join(a);
  console.log('now', split(c).map(kk).join(' | '));
  // drop Pc (193rev: Ps+Pc => Ps)
  a = split(c);
  a.splice(
    a.findIndex((x) => kk(x) === 'r_1\\Pcr_10'),
    1
  );
  if (show('dropPc', c, join(a))) {
    c = join(a);
    // 196 Ps->Pc
    a = split(c);
    a[a.findIndex((x) => kk(x) === 'r_1\\Psr_10')] = 'r_1 \\Pc r_10';
    if (show('196', c, join(a))) {
      c = join(a);
      console.log('match R?', fp(c) === fp(R), just(80, c, R, null));
      console.log('cur', split(c).map(kk).join(' | '));
      console.log('R  ', split(R).map(kk).join(' | '));
    }
  }
}
