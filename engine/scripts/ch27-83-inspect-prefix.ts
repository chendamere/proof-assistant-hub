import fs from 'fs';
import { fingerprint as fp, ensure, stepsFor, just, dumpFails } from './ch27-lab';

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
const kk = (x: string) => x.replace(/\s+/g, '');

const { steps, cur } = JSON.parse(
  fs.readFileSync('engine/scripts/ch27-83-prefix.json', 'utf8')
) as { steps: string[]; cur: string };

console.log('CUR:');
split(cur).forEach((x, i) => console.log(i, x));

const flat = stepsFor(83, 'flat').map(fp);
console.log('\nflat len', flat.length);
for (let i = 0; i < Math.min(6, flat.length); i++) {
  console.log(`\nFLAT[${i}]:`);
  split(flat[i]!).forEach((x, j) => console.log(' ', j, x));
}

console.log('\n--- dumpFails ---');
dumpFails(83, 'flat');
