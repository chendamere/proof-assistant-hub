import fs from 'fs';
import { stepsFor, just, ensure, checkPath } from './ch19-lab';

const table = JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8')) as Record<string, string[]>;
const tk = Object.keys(table).find((k) => k.startsWith('Rules_of_Number_Equal_Relationship::145::'))!;
console.log('key', tk);
const s = stepsFor(145, 'flat');
console.log('n', s.length);
for (let i = 0; i < s.length; i++) {
  console.log(`S${i}`, ensure(s[i]!));
}
console.log('\nPASS hops:');
for (let i = 0; i < s.length - 1; i++) {
  const j = just(145, s[i]!, s[i + 1]!);
  if (j) console.log(`${i}->${i + 1}`, j);
}
