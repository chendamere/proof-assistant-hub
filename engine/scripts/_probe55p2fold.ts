import { just, hypFor, fingerprint, stepsFor } from './ch27-lab.ts';

const hyp = hypFor(55, 2);
const p2 = stepsFor(55, 'then', 2);
console.log('n', p2.length);
for (let i = 0; i < p2.length - 1; i++) {
  const j = just(55, p2[i]!, p2[i + 1]!, hyp);
  const L = fingerprint(p2[i]!);
  const R = fingerprint(p2[i + 1]!);
  if (L.includes('\\sim') || R.includes('\\sim') || (L.includes('Cpo') && !R.includes('Cpo(r)'))) {
    console.log(i, j);
    console.log(' L', L);
    console.log(' R', R);
  }
}
