import { dumpFails, stepsFor, fingerprint, just, hypFor } from './ch26-lab';

dumpFails(35, 'base');
console.log('');
dumpFails(35, 'then');

const hyp = hypFor(35);
console.log('\nhyp', hyp);

const base = stepsFor(35, 'base');
console.log('\nbase steps');
for (let i = 0; i < base.length; i++) console.log(i, fingerprint(base[i]!));

const then = stepsFor(35, 'then');
console.log('\nthen fails detail');
for (let i = 0; i < then.length - 1; i++) {
  const j = just(35, then[i]!, then[i + 1]!, hyp);
  if (!j) {
    console.log('FAIL', i);
    console.log(' L', fingerprint(then[i]!));
    console.log(' R', fingerprint(then[i + 1]!));
  }
}
