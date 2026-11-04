import { dumpFails, stepsFor, just, hypFor, fingerprint as fp } from './ch27-lab';

console.log('=== 34 then ===');
dumpFails(34, 'then');
const s = stepsFor(34, 'then');
const hyp = hypFor(34);
console.log('hyp', hyp);
for (let i = 0; i < s.length - 1; i++) {
  const j = just(34, s[i]!, s[i + 1]!, hyp);
  if (j === 'hyp' || !j) console.log(i, j, fp(s[i]!).slice(0, 70));
}
