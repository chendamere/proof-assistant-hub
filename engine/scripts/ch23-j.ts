/** npx tsx engine/scripts/ch23-j.ts <thm> "A" "B" ["A2" "B2" ...]  — or a file of lines "A ||| B" via --file=path */
import fs from 'fs';
import { just } from './ch23-lab';

const args = process.argv.slice(2);
const thm = Number(args[0]);
const fileArg = args.find((a) => a.startsWith('--file='));
const pairs: Array<[string, string]> = [];
if (fileArg) {
  for (const line of fs.readFileSync(fileArg.slice(7), 'utf8').split(/\r?\n/)) {
    if (!line.trim()) continue;
    const [a, b] = line.split('|||');
    pairs.push([a!, b!]);
  }
} else {
  const rest = args.slice(1);
  for (let i = 0; i + 1 < rest.length; i += 2) pairs.push([rest[i]!, rest[i + 1]!]);
}
for (const [a, b] of pairs) {
  console.log(`${just(thm, a, b) ?? 'FAIL'}  :: ${a.trim()}  ==>  ${b.trim()}`);
}
