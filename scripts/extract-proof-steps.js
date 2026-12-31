/**
 * Extract proof-step expressions from LaTeX theorem files.
 * Outputs a table: "chapter::number::statement" -> [proof steps].
 * A bare "," between two chains separates them (second proof, or one case of a split).
 * Run: node scripts/extract-proof-steps.js
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { loadBook, flatSteps } from './manuscript.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function main() {
  const table = {};
  let withSteps = 0;
  for (const chapter of loadBook()) {
    for (const rule of chapter.rules) {
      table[rule.key] = flatSteps(rule);
      if (table[rule.key].length) withSteps++;
    }
  }
  const total = Object.keys(table).length;
  console.log(`Theorems with proof steps: ${withSteps}`);
  console.log(`Theorems without proof steps: ${total - withSteps}`);
  console.log(`Total theorems in table: ${total}`);

  const outPath = path.join(__dirname, '..', 'proof-steps-table.json');
  const publicPath = path.join(__dirname, '..', 'public', 'data', 'proof-steps-table.json');
  const json = JSON.stringify(table, null, 2);
  // Atomic write + retry: Windows often locks proof-steps-table.json while the
  // verifier or IDE has it open (UNKNOWN errno on writeFileSync).
  const writeAtomic = (dest) => {
    const tmp = dest + '.tmp';
    let lastErr;
    for (let i = 0; i < 8; i++) {
      try {
        fs.writeFileSync(tmp, json, 'utf-8');
        fs.renameSync(tmp, dest);
        return;
      } catch (e) {
        lastErr = e;
        const waitUntil = Date.now() + 150 * (i + 1);
        while (Date.now() < waitUntil) {
          /* spin for Windows lock release */
        }
      }
    }
    // Fallback: direct write after retries
    try {
      fs.writeFileSync(dest, json, 'utf-8');
    } catch (e) {
      throw lastErr || e;
    }
  };
  writeAtomic(outPath);
  writeAtomic(publicPath);
  console.log(`Table written to ${outPath} and ${publicPath}`);
}

main();
