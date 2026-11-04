import { just, hypFor, stepsFor, fingerprint as fp, ensure } from './ch27-lab';
const hyp = hypFor(81, 1);
const steps = stepsFor(81, 'then', 1).map(fp);
function split(expr: string): string[] {
  const s = ensure(expr);
  const items: string[] = [];
  let d = 0,
    st = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '{') d++;
    else if (s[i] === '}') d--;
    else if (s[i] === ',' && d === 0) {
      const p = s.slice(st, i).trim();
      if (p) items.push(p);
      st = i + 1;
    }
  }
  return items;
}
const kk = (x: string) => x.replace(/\s+/g, '');
for (const idx of [49, 51]) {
  console.log('\n==', idx, '==');
  console.log('L', split(steps[idx]!).map(kk).join(' | '));
  console.log('R', split(steps[idx + 1]!).map(kk).join(' | '));
  console.log('direct', just(81, steps[idx]!, steps[idx + 1]!, hyp));
}
