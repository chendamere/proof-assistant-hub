import { stepsFor, fingerprint as fp, ensure, just, hypFor } from './ch27-lab';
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
const kk = (x: string) => x.replace(/\s+/g, '');
const steps = stepsFor(81, 'then', 1).map(fp);
const hyp = hypFor(81, 1);
console.log('n', steps.length);
for (let i = 132; i < steps.length; i++) {
  console.log(i, split(steps[i]!).map(kk).join(' | '));
}
// Probe reachable alt133 candidates from L132
const L = steps[132]!;
function tryPath(name: string, build: (A: string[]) => string[] | null) {
  let cur = L;
  const A0 = split(cur);
  const seq = build(A0);
  if (!seq) return;
  // apply as successive adjacent diffs from cur — too heavy; just test final just from L to join(seq) 
  const R = ',' + seq.join(',') + ',';
  console.log(name, just(81, cur, R, hyp) ?? 'null (need mids)');
}
