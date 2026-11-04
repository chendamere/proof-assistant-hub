import { just, stepsFor, fingerprint } from './ch19-lab';

for (const thm of [5, 7, 14, 17, 149, 151, 25, 139]) {
  const s = stepsFor(thm, 'flat');
  console.log('\n====', thm, 'n=' + s.length, '====');
  for (let i = 0; i < s.length - 1; i++) {
    const j = just(thm, s[i]!, s[i + 1]!);
    if (!j) {
      console.log('FAIL@' + i);
      console.log(' L', s[i]);
      console.log(' R', s[i + 1]);
    }
  }
}
