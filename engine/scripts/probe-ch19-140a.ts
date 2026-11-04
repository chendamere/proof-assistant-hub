import { just, stepsFor } from './ch19-lab';

const s = stepsFor(140, 'flat');
console.log('n', s.length);
for (let i = 0; i < s.length; i++) console.log(i, s[i]);
console.log('\n--- fails ---');
for (let i = 0; i < s.length - 1; i++) {
  const j = just(140, s[i]!, s[i + 1]!);
  if (!j) {
    console.log('FAIL@' + i);
    console.log(' L', s[i]);
    console.log(' R', s[i + 1]);
  } else {
    console.log('ok@' + i, j);
  }
}
