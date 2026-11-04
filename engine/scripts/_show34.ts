import { just, hypFor, fingerprint, stepsFor, dumpFails } from './ch27-lab.ts';
const t = stepsFor(34, 'then', 0);
const h = hypFor(34, 0);
console.log('n=', t.length);
for (let i = 0; i < t.length - 1; i++) {
  console.log(i + '->' + (i + 1), just(34, t[i]!, t[i + 1]!, h));
  console.log(' L', fingerprint(t[i]!));
  console.log(' R', fingerprint(t[i + 1]!));
}
dumpFails(55, 'then', 1);
dumpFails(55, 'then', 2);
dumpFails(55, 'then', 3);
