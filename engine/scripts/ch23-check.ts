/**
 * Fast per-theorem checker: npx tsx engine/scripts/ch23-check.ts 10 12 14 ...
 * Reads proof-steps-table.json (run extract-proof-steps.js after editing TeX).
 */
import fs from 'fs';
import { CHAPTER, just } from './ch23-lab';
import { normalizeSpacing } from '../src/inferenceRules/utils';

const table = JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8')) as Record<string, string[]>;
const nums = process.argv.slice(2).filter((a) => /^\d+$/.test(a)).map(Number);
const verbose = process.argv.includes('-v');
let totalFail = 0;
for (const thm of nums) {
  const tk = Object.keys(table).find((k) => k.startsWith(`${CHAPTER}::${thm}::`));
  if (!tk) {
    console.log(`thm ${thm}: no table entry`);
    continue;
  }
  const steps = table[tk]!;
  const chunks: string[][] = [[]];
  for (const st of steps) {
    const n = normalizeSpacing(st);
    if (n === ',' || n === '') {
      if (chunks[chunks.length - 1]!.length) chunks.push([]);
      continue;
    }
    chunks[chunks.length - 1]!.push(st);
  }
  const ne = chunks.filter((c) => c.length >= 2);
  let fails = 0;
  for (const [ci, c] of ne.entries()) {
    for (let i = 0; i < c.length - 1; i++) {
      const j = just(thm, c[i]!, c[i + 1]!);
      if (!j) {
        fails++;
        console.log(`  thm ${thm} chunk ${ci} step ${i} FAIL\n    L ${normalizeSpacing(c[i]!)}\n    R ${normalizeSpacing(c[i + 1]!)}`);
      } else if (verbose) console.log(`  thm ${thm} chunk ${ci} step ${i}: ${j}`);
    }
  }
  totalFail += fails;
  console.log(`thm ${thm}: ${fails === 0 ? 'PASS' : 'FAIL'} (${fails} failing steps) ${tk.slice(0, 80)}`);
}
console.log(`total failing steps: ${totalFail}`);
