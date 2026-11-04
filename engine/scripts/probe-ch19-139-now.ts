import { just, stepsFor } from './ch19-lab';

const s = stepsFor(139, 'flat');
console.log('n', s.length);
for (let i = 0; i < s.length - 1; i++) {
  const j = just(139, s[i]!, s[i + 1]!);
  if (!j) {
    console.log('\nFAIL@' + i);
    console.log('L', s[i]);
    console.log('R', s[i + 1]);
  }
}
