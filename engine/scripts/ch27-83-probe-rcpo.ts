/**
 * Probe Rcpo unfold / IsCpo derivation paths from step 0.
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
  return just(83, a, b) ?? null;
}

const L = fp(stepsFor(83, 'flat')[0]!);
console.log('L', L);

// Try add nPu next to each Rcpo then unfold rcpo-25
for (const rcpo of split(L).filter((x) => x.startsWith('Rcpo'))) {
  const m = rcpo.match(/^Rcpo\(([^;]+);([^)]+)\)$/);
  if (!m) continue;
  const i = m[1]!,
    r = m[2]!;
  const A = split(L);
  const idx = A.findIndex((x) => kk(x) === kk(rcpo));
  // insert nPu before Rcpo
  const n = A.slice();
  n.splice(idx, 0, `${i} \\nPu`);
  const mid = join(n);
  const j1 = hop(L, mid);
  console.log('add nPu before', rcpo, j1);
  if (j1) {
    // unfold rcpo-25
    const n2 = split(mid);
    const ir = n2.findIndex((x) => kk(x) === kk(rcpo));
    n2.splice(ir, 0, `Cpo(${r})`, `${r} \\On`, `${i} \\On`);
    // wait rcpo-25: i nPu, Rcpo → i nPu, Cpo, r On, i On, Rcpo
    // so insert Cpo,rOn,iOn between nPu and Rcpo
    const n3 = split(mid);
    const iRc = n3.findIndex((x) => kk(x) === kk(rcpo));
    n3.splice(iRc, 0, `Cpo(${r})`, `${r} \\On`, `${i} \\On`);
    console.log('  unfold25', hop(mid, join(n3)));
  }
}

// Try drop Rcpo via ... need IsCpo. 
// Try: from L, can we get i Pu from Rcpo via rcpo-24/65?
console.log('\\n--- Pu from Rcpo ---');
{
  // i Pu, Rcpo → i Pu  (rcpo-24) needs Pu already
  // Maybe soft: IsCpo, Rcpo ~ i Pu, r Pu  (thm 27? line 70) — soft forbidden?
  const A = split(L);
  const idx = A.findIndex((x) => x.startsWith('Rcpo(i_1'));
  const n = A.slice();
  n.splice(idx, 0, 'i_1 \\Pu', 'r_10 \\Pu');
  console.log('add i1 Pu r10 Pu', hop(L, join(n)));
  // just i1 Pu
  const n2 = A.slice();
  n2.splice(idx, 0, 'i_1 \\Pu');
  console.log('add i1 Pu', hop(L, join(n2)));
}

// BFS shallow: generate all 1-hop neighbors from L
console.log('\\n--- BFS depth1 from L (sample) ---');
const seen = new Set<string>([fp(L)]);
const queue = [L];
const neigh: string[] = [];
const A0 = split(L);
// adjacent swaps
for (let i = 0; i + 1 < A0.length; i++) {
  const B = A0.slice();
  [B[i], B[i + 1]] = [B[i + 1]!, B[i]!];
  const nxt = join(B);
  if (hop(L, nxt) && !seen.has(fp(nxt))) {
    seen.add(fp(nxt));
    neigh.push(fp(nxt));
  }
}
// try drop each atom
for (let i = 0; i < A0.length; i++) {
  const B = A0.slice();
  B.splice(i, 1);
  const nxt = join(B);
  const j = hop(L, nxt);
  if (j) console.log('DROP', A0[i], j);
}
// try replace Rcpo with expanded forms
for (let i = 0; i < A0.length; i++) {
  const m = A0[i]!.match(/^Rcpo\(([^;]+);([^)]+)\)$/);
  if (!m) continue;
  const ii = m[1]!,
    r = m[2]!;
  // Bb unfold of Rcpo def - complex
  // try: Rcpo → IsCpo somehow?
  for (const repl of [
    `IsCpo(${ii};${r})`,
    `${ii} \\nPc ${r}`,
    `${r} \\Pu`,
    `${ii} \\Pu`,
    `${ii} \\nPu`,
  ]) {
    const B = A0.slice();
    B[i] = repl;
    const j = hop(L, join(B));
    if (j) console.log('REPL', A0[i], '->', repl, j);
  }
  // replace with two atoms
  for (const [a, b] of [
    [`${ii} \\nPc ${r}`, `${r} \\Pu`],
    [`IsCpo(${ii};${r})`, `${ii} \\Pu`],
    [`${ii} \\nPu`, `Cpo(${r})`],
  ] as const) {
    const B = A0.slice();
    B.splice(i, 1, a, b);
    const j = hop(L, join(B));
    if (j) console.log('EXPAND', A0[i], '->', a, '+', b, j);
  }
}
console.log('swap-neigh count', neigh.length);

// Check theorem 82 start for comparison
try {
  const s82 = stepsFor(82, 'flat');
  console.log('\\n82 flat n=', s82?.length);
} catch (e) {
  console.log('82 flat', (e as Error).message);
}
try {
  const { dumpFails } = await import('./ch27-lab');
} catch {}

// Look at how step1's IsCpos relate - maybe via a multi-rule derived transition?
console.log('\\n--- direct L->R', hop(L, stepsFor(83, 'flat').map(fp)[1]!));
