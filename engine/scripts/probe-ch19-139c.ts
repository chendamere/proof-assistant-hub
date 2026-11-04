import { just, stepsFor, checkPath } from './ch19-lab';

for (const thm of [138, 139]) {
  const s = stepsFor(thm, 'flat');
  const f = checkPath(thm, s, null, false);
  console.log(thm, 'n=' + s.length, f < 0 ? 'PASS' : 'FAIL@' + f);
  if (f >= 0) {
    console.log(' L', s[f]);
    console.log(' R', s[f + 1]);
    console.log(' just', just(thm, s[f]!, s[f + 1]!));
  }
}
