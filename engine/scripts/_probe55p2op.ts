import { stepsFor, fingerprint } from './ch27-lab.ts';

const t = stepsFor(55, 'then', 2);
console.log('n', t.length);
for (let i = 0; i < t.length; i++) {
  const f = fingerprint(t[i]!);
  if (f.includes('\\Op') || f.includes('\\sim')) console.log(i, f);
}
console.log('p3 Op/~?');
const t3 = stepsFor(55, 'then', 3);
console.log('n', t3.length);
for (let i = 0; i < t3.length; i++) {
  const f = fingerprint(t3[i]!);
  if (f.includes('\\Op') || f.includes('\\sim')) console.log(i, f);
}
