import { dumpFails, stepsFor, fingerprint, just } from './ch26-lab';

console.log('=== thm 35 ===');
dumpFails(35);
const s35 = stepsFor(35);
console.log('n35', s35.length);
for (let i = 0; i < s35.length; i++) {
  const j = i < s35.length - 1 ? just(35, s35[i]!, s35[i + 1]!) : 'end';
  if (!j || j === 'end') console.log(i, j ?? 'FAIL', fingerprint(s35[i]!).slice(0, 100));
}

console.log('\n=== thm 38 ===');
dumpFails(38);
