import fs from 'fs';
import { normalizeSpacing } from '../src/inferenceRules/utils';

const table = JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8')) as Record<string, string[]>;
const key = Object.keys(table).find((k) => k.includes('Subnode::122::'))!;
const steps = table[key]!;
const chunks: string[][] = [[]];
for (const st of steps) {
  const n = normalizeSpacing(st);
  if (n === ',' || n === '') {
    if (chunks[chunks.length - 1]!.length) chunks.push([]);
    continue;
  }
  chunks[chunks.length - 1]!.push(st);
}
const f1 = chunks.filter((c) => c.length >= 2)[1]!;
console.log('flat1 len', f1.length);
for (let i = 43; i <= 54; i++) {
  console.log('\n===', i, 'len', f1[i]!.length, '===');
  console.log(f1[i]);
}
