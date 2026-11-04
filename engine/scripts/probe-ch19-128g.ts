import { stepsFor, checkPath, just } from './ch19-lab';

const s = stepsFor(128, 'flat');
console.log('n', s.length);
const f = checkPath(128, s, null, true);
console.log(f < 0 ? 'PASS' : 'FAIL@' + f);
if (f >= 0) {
  console.log('L', s[f]);
  console.log('R', s[f + 1]);
  console.log('just', just(128, s[f]!, s[f + 1]!));
}
