import fs from 'fs';
import { stepsFor, just, ensure } from './ch19-lab';

const table = JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8')) as Record<string, string[]>;
const tk = Object.keys(table).find((k) => k.startsWith('Rules_of_Number_Equal_Relationship::148::'))!;
console.log('key', tk.slice(0, 120));
const s = stepsFor(148, 'flat');
console.log('n', s.length);
const fails: number[] = [];
const passes: string[] = [];
for (let i = 0; i < s.length - 1; i++) {
  const j = just(148, s[i]!, s[i + 1]!);
  if (!j) fails.push(i);
  else passes.push(`${i}->${i + 1} ${j}`);
}
console.log('fails', fails.join(','));
console.log('passes', passes.length);
for (const p of passes.slice(0, 15)) console.log(' ', p);
for (const i of fails.slice(0, 4)) {
  console.log(`\n=== FAIL ${i} ===`);
  console.log('A', ensure(s[i]!));
  console.log('B', ensure(s[i + 1]!));
}
