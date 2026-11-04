import { stepsFor, fingerprint as fp, dumpFails, ensure } from './ch27-lab';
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
console.log('fails', dumpFails(81, 'then', 1));
for (const i of [48, 49, 50, 51, 52, 129, 130, 131, 132, 133, 134]) {
  if (!steps[i]) continue;
  console.log('---', i, '---');
  console.log(split(steps[i]!).map(kk).join(' | '));
}
