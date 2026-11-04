/**
 * Expand/remove informal <1> case-split markers in Rules_of_Number_Equal_Relationship.
 * Book form: seed Bb, then `\Rq <1>` / `%branch` / flat false-case steps / closing `<1>`.
 * We drop the markers (seed Bb already present; branch stays flat; re-wrap follows).
 *
 *   npx tsx engine/scripts/expand-ch19-placeholders.ts
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const texPath = path.join(__dirname, '../../src/data/theorems/Rules_of_Number_Equal_Relationship.tex');
const raw = fs.readFileSync(texPath, 'utf8');
const nl = raw.includes('\r\n') ? '\r\n' : '\n';
const lines = raw.split(/\r?\n/);

const startMark = lines.findIndex((l) => /\\Rq\s*<1>/.test(l));
const endMark = lines.findIndex((l, i) => i > startMark && /^<1>\s*$/.test(l.trim()));
if (startMark < 0 || endMark < 0) {
  console.error('Could not find <1> block', { startMark, endMark });
  process.exit(1);
}
console.log('block lines', startMark + 1, '..', endMark + 1);

const out: string[] = [];
let removed = 0;
for (let i = 0; i < lines.length; i++) {
  const line = lines[i]!;
  const trimmed = line.trim();
  if (i === startMark) {
    // Drop `\Rq <1>` — previous step already holds the Bb seed.
    removed++;
    continue;
  }
  if (i === endMark) {
    // Drop closing `<1>` marker.
    removed++;
    continue;
  }
  if (i > startMark && i < endMark && /^%branch\b/.test(trimmed)) {
    removed++;
    continue;
  }
  if (/<\d+>/.test(line)) {
    console.warn('unexpected placeholder still on line', i + 1, trimmed.slice(0, 80));
  }
  out.push(line);
}

fs.writeFileSync(texPath, out.join(nl) + (raw.endsWith('\n') ? nl : ''));
console.log('wrote', texPath, 'removed', removed, 'marker lines');

if (/<\d+>/.test(out.join('\n'))) {
  const leftover = [...out.join('\n').matchAll(/<\d+>/g)].map((m) => m[0]);
  console.log('WARNING leftover:', [...new Set(leftover)]);
} else {
  console.log('no leftover <n> placeholders');
}

execSync('node scripts/extract-induction.js', { stdio: 'inherit' });
execSync('node scripts/extract-proof-steps.js', { stdio: 'inherit' });
console.log('re-extracted induction + proof steps');
