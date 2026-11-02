import fs from 'fs';
import { normalizeSpacing } from '../src/inferenceRules/utils';

const table = JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8')) as Record<string, string[]>;
const key = Object.keys(table).find((k) =>
  k.startsWith('Rules_of_Relationship_of_Subnode::122::')
)!;
const steps = table[key]!;
console.log('total', steps.length);
for (let i = 20; i <= 35; i++) {
  const s = steps[i] ?? '<missing>';
  console.log(i, JSON.stringify(s).slice(0, 200));
}
console.log('\n-- around converse --');
for (let i = 0; i < steps.length; i++) {
  if (steps[i] === ',' || normalizeSpacing(steps[i]!) === ',') console.log('bare comma at', i);
}
