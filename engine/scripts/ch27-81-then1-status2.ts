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

console.log('then0', dumpFails(81, 'then', 0));
console.log('then1', dumpFails(81, 'then', 1));
const hyp = hypFor(81, 1);
const steps = stepsFor(81, 'then', 1).map(fp);
for (let i = 0; i + 1 < steps.length; i++) {
  if (!just(81, steps[i]!, steps[i + 1]!, hyp)) {
    console.log('\nFAIL', i, '->', i + 1);
    console.log('L', split(steps[i]!).map(kk).join(' | '));
    console.log('R', split(steps[i + 1]!).map(kk).join(' | '));
  }
}
