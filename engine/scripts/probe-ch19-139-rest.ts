import { just, stepsFor, ensure } from './ch19-lab';

const s = stepsFor(139, 'flat');
for (const f of [17, 21, 22, 23, 28]) {
  console.log('\nFAIL@' + f);
  console.log(' L', s[f]);
  console.log(' R', s[f + 1]);
  console.log(' direct', just(139, s[f]!, s[f + 1]!));
}
