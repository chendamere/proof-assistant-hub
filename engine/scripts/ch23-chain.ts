/** npx tsx engine/scripts/ch23-chain.ts <thm> <file>  — each non-empty line is an expression; checks consecutive pairs. */
import fs from 'fs';
import { just } from './ch23-lab';

const thm = Number(process.argv[2]);
const lines = fs
  .readFileSync(process.argv[3]!, 'utf8')
  .split(/\r?\n/)
  .map((l) => l.replace(/\\\\+\s*$/, '').replace(/^\s*\\Rq\s*/, '').trim())
  .filter(Boolean);
let bad = 0;
for (let i = 0; i + 1 < lines.length; i++) {
  const j = just(thm, lines[i]!, lines[i + 1]!);
  if (!j) bad++;
  console.log(`${i}->${i + 1} ${j ?? 'FAIL'}${j ? '' : `\n    L ${lines[i]}\n    R ${lines[i + 1]}`}`);
}
console.log(bad === 0 ? 'CHAIN OK' : `CHAIN FAILS: ${bad}`);
