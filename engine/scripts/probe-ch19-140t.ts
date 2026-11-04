import { just, stepsFor } from './ch19-lab';

const s = stepsFor(140, 'flat');
for (let i = 13; i < s.length - 1; i++) {
  const j = just(140, s[i]!, s[i + 1]!);
  console.log('\n' + (j ? 'ok' : 'FAIL') + '@' + i, j ?? '');
  if (!j) {
    console.log(' L', s[i]);
    console.log(' R', s[i + 1]);
  }
}
