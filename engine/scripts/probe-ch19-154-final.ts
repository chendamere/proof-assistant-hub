import fs from 'fs';
import { just, stepsFor } from './ch19-lab';

const s = stepsFor(154, 'flat');
console.log('n', s.length);
const fails: number[] = [];
for (let i = 0; i < s.length - 1; i++) {
  const t0 = Date.now();
  const j = just(154, s[i]!, s[i + 1]!);
  if (!j) {
    fails.push(i);
    console.log('FAIL', i, Date.now() - t0);
  } else if (i % 10 === 0) {
    console.log('ok', i, j);
  }
}
console.log('fails', fails.join(',') || 'NONE', 'steps', s.length);
fs.writeFileSync('engine/scripts/out/ch19-154-final.txt', `n ${s.length}\nfails ${fails.join(',') || 'NONE'}\n`);
