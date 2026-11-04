/**
 * Second pass on remaining fails after clear2 — uses fixed nsiin + drop-nPc.
 * Reuses clear2 by re-executing only failing parts.
 */
import { spawnSync } from 'child_process';
import fs from 'fs';

// Patch jobs in clear2 temporarily via a thin runner that imports its clearPart.
// Since clear2 isn't modular, duplicate the job list with only remaining parts and
// require the file's logic by rewriting jobs via env.

const src = fs.readFileSync('engine/scripts/ch27-80-83-clear2.ts', 'utf8');
const patched = src
  .replace(
    /const jobs: Array<\{ thm: number; part: 'base' \| 'then' \| 'flat'; idx: number \}> = \[[\s\S]*?\];/,
    `const jobs: Array<{ thm: number; part: 'base' | 'then' | 'flat'; idx: number }> = [
  { thm: 81, part: 'then', idx: 0 },
  { thm: 81, part: 'then', idx: 1 },
  { thm: 82, part: 'then', idx: 0 },
  { thm: 83, part: 'flat', idx: 0 },
  { thm: 84, part: 'base', idx: 0 },
  { thm: 84, part: 'then', idx: 0 },
];`
  )
  .replace(
    '// Post 27/34 re-extract: former 80–83 statements are now 81–84',
    '// finish2: remaining parts only'
  );

fs.writeFileSync('engine/scripts/ch27-80-83-finish2-run.ts', patched);
const r = spawnSync('npx', ['tsx', 'engine/scripts/ch27-80-83-finish2-run.ts'], {
  cwd: process.cwd(),
  encoding: 'utf8',
  shell: true,
  maxBuffer: 50 * 1024 * 1024,
});
process.stdout.write(r.stdout || '');
process.stderr.write(r.stderr || '');
process.exit(r.status ?? 1);
