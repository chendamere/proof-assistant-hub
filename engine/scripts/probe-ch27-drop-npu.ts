import { just, stepsFor, hypFor, fingerprint as fp, ensure, dumpFails } from './ch27-lab';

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

const thm = 81;
const hyp = hypFor(thm, 0);
const steps = stepsFor(thm, 'then', 0).map(fp);
console.log('dumpFails then0', dumpFails(thm, 'then', 0));
for (let i = 0; i + 1 < steps.length; i++) {
  if (just(thm, steps[i]!, steps[i + 1]!, hyp)) continue;
  const A = split(steps[i]!);
  const B = split(steps[i + 1]!);
  const ca = new Map<string, number>();
  const cb = new Map<string, number>();
  A.forEach((x) => ca.set(kk(x), (ca.get(kk(x)) ?? 0) + 1));
  B.forEach((x) => cb.set(kk(x), (cb.get(kk(x)) ?? 0) + 1));
  const drops = [...ca].filter(([k, n]) => n > (cb.get(k) ?? 0));
  const adds = [...cb].filter(([k, n]) => n > (ca.get(k) ?? 0));
  console.log(`\nfail ${i} drops=${drops.map((d) => d[0]).join(',')} adds=${adds.map((a) => a[0]).join(',')}`);
  if (drops.length === 1 && adds.length === 0) {
    const k = drops[0]![0];
    const idxs = A.map((x, j) => (kk(x) === k ? j : -1)).filter((j) => j >= 0);
    for (const j of idxs) {
      const n = A.slice();
      n.splice(j, 1);
      console.log('  drop at', j, just(thm, steps[i]!, join(n), hyp), 'toR', just(thm, join(n), steps[i + 1]!, hyp));
    }
  }
}
