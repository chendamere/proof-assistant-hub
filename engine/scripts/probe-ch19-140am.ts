import { just, stepsFor } from './ch19-lab';

const s = stepsFor(140, 'flat');
const fails = [];
for (let i = 0; i < s.length - 1; i++) {
  if (!just(140, s[i]!, s[i + 1]!)) fails.push(i);
}
console.log('fails', fails);
for (const f of fails) {
  console.log('\nFAIL@' + f);
  console.log(' L', s[f]);
  console.log(' R', s[f + 1]);
}
