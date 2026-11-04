import { stepsFor, just } from './ch19-lab';

const s = stepsFor(141, 'flat');
const fails: number[] = [];
for (let i = 0; i < s.length - 1; i++) {
  if (!just(141, s[i]!, s[i + 1]!)) fails.push(i);
}
console.log(fails.length ? `FAIL 141 n=${s.length}` : `PASS 141 n=${s.length}`, fails.slice(0, 30).join(','));
