import { just, hypFor, fingerprint, stepsFor } from './ch27-lab.ts';
const t = stepsFor(27, 'then', 0);
const h = hypFor(27, 0);
for (let i = 0; i < t.length - 1; i++) {
  console.log(i + '->' + (i + 1), just(27, t[i]!, t[i + 1]!, h));
  console.log(' L', fingerprint(t[i]!));
  console.log(' R', fingerprint(t[i + 1]!));
}
