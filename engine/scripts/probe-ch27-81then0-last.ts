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
const kk = (x: string) => x.replace(/\s+/g, '');

const thm = 81;
const hyp = hypFor(thm, 0);
const steps = stepsFor(thm, 'then', 0).map(fp);
console.log('n=', steps.length, 'dump', dumpFails(thm, 'then', 0));
for (let i = 0; i + 1 < steps.length; i++) {
  if (just(thm, steps[i]!, steps[i + 1]!, hyp)) continue;
  console.log('\nFAIL', i);
  console.log('L', split(steps[i]!).map(kk).join(' | '));
  console.log('R', split(steps[i + 1]!).map(kk).join(' | '));
}
