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
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');

const thm = 81;
const hyp = hypFor(thm, 0);
const steps = stepsFor(thm, 'then', 0).map(fp);
console.log('dump', dumpFails(thm, 'then', 0));
for (let i = 0; i + 1 < steps.length; i++) {
  if (just(thm, steps[i]!, steps[i + 1]!, hyp)) continue;
  console.log('\nFAIL', i);
  console.log('L', fp(steps[i]!));
  console.log('R', fp(steps[i + 1]!));
  const A = split(steps[i]!);
  const B = split(steps[i + 1]!);
  // try all adjacent
  for (let j = 0; j + 1 < A.length; j++) {
    const n = A.slice();
    [n[j], n[j + 1]] = [n[j + 1]!, n[j]!];
    const h = just(thm, steps[i]!, join(n), hyp);
    if (h) console.log('  swap', j, kk(A[j]!), '<->', kk(A[j + 1]!), h);
  }
}
