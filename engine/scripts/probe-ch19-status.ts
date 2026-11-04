import { just, stepsFor } from './ch19-lab';
import fs from 'fs';

const CH = 'Rules_of_Number_Equal_Relationship';

function failsFor(thm: number, part = 'flat'): number[] {
  const s = stepsFor(thm, part);
  const fails: number[] = [];
  for (let i = 0; i < s.length - 1; i++) {
    if (!just(thm, s[i]!, s[i + 1]!)) fails.push(i);
  }
  return fails;
}

const table = JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8')) as Record<string, string[]>;
const keys = Object.keys(table).filter((k) => k.startsWith(CH + '::'));
const late = keys
  .map((k) => ({ k, n: parseInt(k.split('::')[1]!, 10) }))
  .filter((x) => x.n >= 128)
  .sort((a, b) => a.n - b.n);
console.log(
  'late keys',
  late.map((x) => x.n + ':' + x.k.split('::')[2]?.slice(0, 40))
);

for (const { n: thm } of late) {
  try {
    const f = failsFor(thm);
    if (f.length) console.log('FAIL', thm, 'n=' + stepsFor(thm, 'flat').length, f);
    else console.log('PASS', thm, 'n=' + stepsFor(thm, 'flat').length);
  } catch (e) {
    console.log('ERR', thm, (e as Error).message);
  }
}
